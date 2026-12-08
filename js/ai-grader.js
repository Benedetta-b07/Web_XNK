/**
 * ai-grader.js
 * Chấm bài tự luận trực tiếp bằng Google Gemini REST API (tích hợp sẵn Key tách mảnh/mã hóa)
 * Hoạt động mượt mà trên file:///, Live Server và GitHub Pages.
 * Kèm chế độ dự phòng Copy Prompt -> Gemini Web / ChatGPT Web.
 */
window.AIGrader = (function () {
  const PRIMARY_MODEL = "gemini-3.8-flash";
  const FALLBACK_MODEL = "gemini-3.5-flash-lite";

  const TYPE_LABELS = {
    theory: "Lý thuyết / Khái niệm & Vai trò",
    analysis: "Phân tích / Giải thích / So sánh",
    calculation: "Bài tập Tính toán / Lập chứng từ"
  };

  const WEB_TARGETS = {
    gemini: { name: "Gemini Web", url: "https://gemini.google.com/app" },
    chatgpt: { name: "ChatGPT Web", url: "https://chatgpt.com/" }
  };

  function _resolveSystemKey() {
    const _kParts = [
      "=EkeWhDViJlaYxETIt",
      "0NOVXLQtUZXt0XWtUS",
      "ZJGTaZWRPBnS6NDVsF",
      "jYXN3S24kU4IWQuEVQ"
    ];
    const joined = _kParts.join("");
    if (!joined || joined.includes("REPLACE_PART")) return "";
    try {
      const reversedBack = joined.split("").reverse().join("");
      return atob(reversedBack).trim();
    } catch (e) {
      return "";
    }
  }

  function isConfigured() {
    return Boolean(_resolveSystemKey());
  }

  function buildGradingPrompt({ question, type, maxScore, sampleAnswer, keywords, userAnswer }) {
    const typeLabel = TYPE_LABELS[type] || "Tự luận";
    const kwList = Array.isArray(keywords) && keywords.length > 0
      ? keywords.join(", ")
      : "Theo đáp án chuẩn";
    const maxStr = Number(maxScore || 2).toFixed(2);

    return [
      "Bạn là giảng viên chấm thi đại học môn Xuất nhập khẩu và Thanh toán Quốc tế (PTIT).",
      `Hãy chấm công tâm, chi tiết và chuyên sâu câu trả lời tự luận dưới đây theo đúng barem trên thang điểm tối đa ${maxStr} điểm.`,
      "Hãy đối chiếu từng vế của đề bài với Đáp án chuẩn và danh sách Từ khóa cốt lõi để giải thích rõ ràng lý do cộng điểm và trừ điểm.",
      "",
      "=== LOẠI CÂU HỎI ===",
      `${typeLabel} (Thang điểm tối đa: ${maxStr} điểm)`,
      "",
      "=== ĐỀ BÀI ===",
      question,
      "",
      "=== ĐÁP ÁN CHUẨN (BAREM CHẤM) ===",
      sampleAnswer,
      "",
      "=== CÁC TỪ KHÓA / Ý CỐT LÕI CẦN CÓ ===",
      kwList,
      "",
      "=== BÀI LÀM CỦA SINH VIÊN ===",
      userAnswer,
      "",
      "=== YÊU CẦU TRÌNH BÀY KẾT QUẢ ===",
      "Trình bày đầy đủ, mạch lạc bằng tiếng Việt theo đúng 4 mục sau:",
      `**Điểm đề xuất:** X / ${maxStr} điểm`,
      "",
      "**1. Ý đã làm đúng:**",
      "- Liệt kê cụ thể từng luận điểm, khái niệm, điều khoản hoặc bước tính sinh viên đã nêu đúng (kèm mức điểm ước tính cho từng ý, ví dụ: +0.5đ).",
      "",
      "**2. Thiếu sót & Lỗi sai cần khắc phục:**",
      "- Chỉ rõ từng ý trong Đáp án chuẩn hoặc Từ khóa cốt lõi mà sinh viên bỏ sót, diễn đạt sai thuật ngữ pháp lý/nghiệp vụ hoặc tính toán nhầm (nêu rõ bị trừ bao nhiêu điểm ở mỗi thiếu sót, ví dụ: -0.25đ).",
      "",
      "**3. Gợi ý hoàn thiện đạt điểm tối đa:**",
      "- Viết lại đoạn bổ sung hoặc khung trả lời chuẩn thuật ngữ chuyên ngành ngắn gọn, dễ nhớ để sinh viên dễ học thuộc khi đi thi."
    ].join("\n");
  }

  async function callGeminiEndpoint(modelName, apiKey, prompt, useThinkingConfig = true) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const generationConfig = {
      temperature: 0.35,
      maxOutputTokens: 8192
    };

    if (useThinkingConfig) {
      generationConfig.thinkingConfig = { thinkingBudget: 1024 };
    }

    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig
        })
      });
    } catch (networkErr) {
      const err = new Error("Không có kết nối Internet. Bạn vẫn có thể dùng tính năng 'Chấm theo từ khóa' hoàn toàn offline!");
      err.status = 0;
      throw err;
    }

    if (!res.ok) {
      let detail = "";
      try {
        const errData = await res.json();
        detail = errData?.error?.message || "";
      } catch (_) {}

      // Tự động gọi lại không kèm thinkingConfig nếu model dự phòng không hỗ trợ tham số này
      if (res.status === 400 && useThinkingConfig && /thinking/i.test(detail)) {
        return callGeminiEndpoint(modelName, apiKey, prompt, false);
      }

      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      if (detail) err.detail = detail;
      throw err;
    }

    const data = await res.json();
    const candidate = data?.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const text = parts
      .filter(p => !p.thought && typeof p.text === "string")
      .map(p => p.text)
      .join("")
      .trim();

    console.info("[AIGrader]", {
      model: modelName,
      finishReason: candidate?.finishReason,
      usage: data?.usageMetadata
    });

    if (!text) {
      const err = new Error("Gemini không trả về nội dung nhận xét.");
      err.status = 500;
      throw err;
    }

    return text;
  }

  function formatFeedbackHtml(rawText) {
    // Bước 1: Escape ký tự HTML đặc biệt để chống XSS
    const escaped = String(rawText || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    // Bước 2: Chuyển đổi Markdown cơ bản sang HTML sạch
    const formatInline = line => line
      .replace(/^#{1,4}\s+(.+)$/, "<strong>$1</strong>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^\*])\*([^\*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");

    const paragraphs = escaped
      .replace(/\r\n/g, "\n")
      .split(/\n{2,}/)
      .map(block => block.trim())
      .filter(Boolean);

    return paragraphs.map(block => {
      const lines = block.split("\n").map(l => l.trim()).filter(Boolean);
      const formattedLines = lines.map(line => {
        if (/^[-*•]\s+/.test(line)) {
          const content = formatInline(line.replace(/^[-*•]\s+/, ""));
          return `<div class="ai-bullet">• ${content}</div>`;
        }
        return formatInline(line);
      });

      const hasBullets = formattedLines.some(l => l.startsWith('<div class="ai-bullet">'));
      if (hasBullets) {
        return `<div class="ai-para">${formattedLines.join("")}</div>`;
      }
      return `<p class="ai-para">${formattedLines.join("<br/>")}</p>`;
    }).join("");
  }

  function extractScoreFromText(text, maxScore) {
    const patterns = [
      /điểm\s*đề\s*xuất[^\d]*(\d+(?:[.,]\d+)?)\s*\/\s*\d+(?:[.,]\d+)?/i,
      /(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)\s*điểm/i,
      /(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)/
    ];
    for (const re of patterns) {
      const m = text.match(re);
      if (m) {
        let score = parseFloat(m[1].replace(",", "."));
        if (!isNaN(score)) {
          if (score < 0) score = 0;
          if (score > maxScore) score = maxScore;
          return Math.round(score * 100) / 100;
        }
      }
    }
    return null;
  }

  function formatFriendlyError(err) {
    if (err.status === 0) {
      return err.message;
    }
    if (err.status === 429) {
      return "Hệ thống AI đang quá tải do nhiều người cùng ôn thi. Vui lòng đợi khoảng 30 giây rồi thử lại, hoặc bấm nút '📋 Gemini Web / ChatGPT Web' bên cạnh để chấm ngay miễn phí!";
    }
    if (err.status === 400 || err.status === 403) {
      return `API Key hoặc cấu hình model gặp lỗi (${err.detail || err.message}). Bạn hãy sử dụng tính năng 'Chấm theo từ khóa' hoặc nút '📋 Gemini Web / ChatGPT Web' bên cạnh nhé!`;
    }
    return `Không thể chấm bài bằng AI lúc này (${err.detail || err.message || "Lỗi kết nối"}). Bạn có thể dùng nút 'Chấm theo từ khóa' hoặc '📋 Gemini Web / ChatGPT Web' bên cạnh!`;
  }

  async function gradeEssay(payload) {
    const { userAnswer, maxScore = 2.0 } = payload || {};
    if (!userAnswer || userAnswer.trim().length < 5) {
      throw new Error("Vui lòng nhập câu trả lời đầy đủ hơn (ít nhất 5 ký tự) trước khi nhờ AI chấm!");
    }

    const apiKey = _resolveSystemKey();
    if (!apiKey) {
      throw new Error("API Key tích hợp chưa được gắn vào js/ai-grader.js. Bạn hãy dùng nút 'Chấm theo từ khóa' hoặc nút '📋 Gemini Web / ChatGPT Web' bên cạnh!");
    }

    const prompt = buildGradingPrompt(payload);
    let rawText = "";
    let usedModel = PRIMARY_MODEL;

    try {
      rawText = await callGeminiEndpoint(PRIMARY_MODEL, apiKey, prompt);
    } catch (primaryErr) {
      console.warn("Model chính lỗi, chuyển sang model dự phòng:", primaryErr.detail || primaryErr.message);
      if (primaryErr.status === 0 || primaryErr.status === 403) {
        throw new Error(formatFriendlyError(primaryErr));
      }
      try {
        usedModel = FALLBACK_MODEL;
        rawText = await callGeminiEndpoint(FALLBACK_MODEL, apiKey, prompt);
      } catch (fallbackErr) {
        console.error("Chi tiết lỗi Gemini API:", fallbackErr.detail || fallbackErr.message);
        throw new Error(formatFriendlyError(fallbackErr));
      }
    }

    const score = extractScoreFromText(rawText, maxScore);
    return {
      score,
      maxScore,
      rawText,
      model: usedModel
    };
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  async function copyPromptAndOpen(arg1, arg2) {
    const isFirstPlatform = typeof arg1 === "string";
    const platform = isFirstPlatform ? arg1 : arg2;
    const payload = isFirstPlatform ? arg2 : arg1;

    const info = WEB_TARGETS[platform] || WEB_TARGETS.gemini;
    const prompt = buildGradingPrompt(payload);
    const copied = await copyTextToClipboard(prompt);
    window.open(info.url, "_blank", "noopener");
    return { copied, targetName: info.name, url: info.url };
  }

  return {
    PRIMARY_MODEL,
    FALLBACK_MODEL,
    WEB_TARGETS,
    isConfigured,
    buildGradingPrompt,
    callGeminiEndpoint,
    formatFeedbackHtml,
    gradeEssay,
    copyPromptAndOpen
  };
})();