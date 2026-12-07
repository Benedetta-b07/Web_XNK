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
      `Hãy chấm công tâm câu trả lời tự luận dưới đây theo đúng barem trên thang điểm tối đa ${maxStr} điểm.`,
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
      "Trả lời ngắn gọn, rõ ràng bằng tiếng Việt theo đúng 4 mục sau:",
      `**Điểm đề xuất:** X / ${maxStr} điểm`,
      "**Ý đã làm đúng:** <Các luận điểm, từ khóa hoặc bước tính chính xác>",
      "**Thiếu sót / Cần bổ sung:** <Các ý còn thiếu hoặc sai lệch về lý thuyết/tính toán>",
      "**Gợi ý hoàn thiện:** <Cách diễn đạt hoặc tính toán chuẩn để đạt điểm tối đa>"
    ].join("\n");
  }

  async function callGeminiEndpoint(modelName, apiKey, prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1024
          }
        })
      });
    } catch (networkErr) {
      const err = new Error("Không có kết nối Internet. Bạn vẫn có thể dùng tính năng 'Chấm theo từ khóa' hoàn toàn offline!");
      err.status = 0;
      throw err;
    }

    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      try {
        const errData = await res.json();
        if (errData?.error?.message) err.detail = errData.error.message;
      } catch (_) {}
      throw err;
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      const err = new Error("Gemini không trả về nội dung nhận xét.");
      err.status = 500;
      throw err;
    }
    return text.trim();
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
    gradeEssay,
    copyPromptAndOpen
  };
})();