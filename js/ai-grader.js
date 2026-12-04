/**
 * ai-grader.js
 * Hỗ trợ chấm điểm tự luận bằng Google Gemini API & OpenAI ChatGPT API
 * Lưu cấu hình an toàn trong localStorage.
 */
window.AIGrader = (function () {
  const STORAGE_KEY = "xnk_ai_config";

  const MODELS = {
    gemini: [
      { value: "gemini-2.5-flash", label: "gemini-2.5-flash (Nhanh & Thông minh - Mặc định)" },
      { value: "gemini-2.0-flash", label: "gemini-2.0-flash (Ổn định)" }
    ],
    openai: [
      { value: "gpt-4o-mini", label: "gpt-4o-mini (Tiết kiệm - Mặc định)" },
      { value: "gpt-4o", label: "gpt-4o (Chuyên sâu)" }
    ]
  };

  function getConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { provider: "gemini", model: "gemini-2.5-flash", apiKey: "" };
      }
      const parsed = JSON.parse(raw);
      const provider = parsed.provider === "openai" ? "openai" : "gemini";
      const validModels = MODELS[provider].map(m => m.value);
      const model = validModels.includes(parsed.model) ? parsed.model : validModels[0];
      return { provider, model, apiKey: (parsed.apiKey || "").trim() };
    } catch (e) {
      return { provider: "gemini", model: "gemini-2.5-flash", apiKey: "" };
    }
  }

  function saveConfig(config) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      provider: config.provider,
      model: config.model,
      apiKey: (config.apiKey || "").trim()
    }));
  }

  function clearKey() {
    const cfg = getConfig();
    cfg.apiKey = "";
    saveConfig(cfg);
  }

  function hasKey() {
    return Boolean(getConfig().apiKey);
  }

  function buildPrompt(question, sampleAnswer, userAnswer, maxScore) {
    return [
      "Bạn là giảng viên chấm thi đại học môn Xuất nhập khẩu và Thanh toán Quốc tế (PTIT).",
      `Hãy chấm điểm câu trả lời tự luận dưới đây trên thang điểm tối đa ${maxScore.toFixed(2)} điểm.`,
      "",
      "=== CÂU HỎI ===",
      question,
      "",
      "=== ĐÁP ÁN MẪU (BAREM CHẤM) ===",
      sampleAnswer,
      "",
      "=== BÀI LÀM CỦA SINH VIÊN ===",
      userAnswer,
      "",
      "=== YÊU CẦU TRẢ VỀ ===",
      "Hãy trả về đúng định dạng JSON thuần (KHÔNG bọc trong markdown code fence ```json) với các trường sau:",
      "{",
      `  "score": <số thực từ 0 đến ${maxScore}, làm tròn 2 chữ số thập phân>,`,
      '  "strengths": "<Điểm mạnh / Các ý sinh viên đã làm đúng>",',
      '  "missing": "<Các ý còn thiếu hoặc lỗi sai về lý thuyết / tính toán>",',
      '  "suggestions": "<Gợi ý ngắn gọn cách cải thiện để đạt điểm tối đa>"',
      "}"
    ].join("\n");
  }

  function parseAIResponse(rawText, maxScore) {
    let cleaned = (rawText || "").trim();
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

    try {
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      const obj = JSON.parse(jsonMatch ? jsonMatch[0] : cleaned);
      let score = parseFloat(obj.score);
      if (isNaN(score) || score < 0) score = 0;
      if (score > maxScore) score = maxScore;
      score = Math.round(score * 100) / 100;
      return {
        score,
        strengths: obj.strengths || "Không có nhận xét thêm.",
        missing: obj.missing || "Không có.",
        suggestions: obj.suggestions || "Tiếp tục phát huy."
      };
    } catch (e) {
      // Fallback: extract score if JSON failed
      const numMatch = cleaned.match(/(\d+(?:[.,]\d+)?)\s*\/\s*\d+/);
      let score = numMatch ? parseFloat(numMatch[1].replace(",", ".")) : 0;
      if (score > maxScore) score = maxScore;
      return {
        score: Math.round(score * 100) / 100,
        strengths: cleaned,
        missing: "",
        suggestions: ""
      };
    }
  }

  async function callGemini(cfg, prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2 }
      })
    });

    if (!res.ok) {
      let errMsg = `Lỗi Gemini API (HTTP ${res.status})`;
      try {
        const errData = await res.json();
        if (errData && errData.error && errData.error.message) {
          errMsg += `: ${errData.error.message}`;
        }
      } catch (_) {}
      throw new Error(errMsg);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Gemini không trả về nội dung phản hồi.");
    return text;
  }

  async function callOpenAI(cfg, prompt) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${cfg.apiKey}`
      },
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.2,
        messages: [
          { role: "system", content: "Bạn là giảng viên chấm thi đại học chính xác, khách quan và trả về JSON hợp lệ." },
          { role: "user", content: prompt }
        ]
      })
    });

    if (!res.ok) {
      let errMsg = `Lỗi OpenAI API (HTTP ${res.status})`;
      try {
        const errData = await res.json();
        if (errData && errData.error && errData.error.message) {
          errMsg += `: ${errData.error.message}`;
        }
      } catch (_) {}
      throw new Error(errMsg);
    }

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error("OpenAI không trả về nội dung phản hồi.");
    return text;
  }

  async function gradeEssay({ question, sampleAnswer, userAnswer, maxScore }) {
    const cfg = getConfig();
    if (!cfg.apiKey) {
      const err = new Error("MISSING_API_KEY");
      err.code = "MISSING_API_KEY";
      throw err;
    }

    const prompt = buildPrompt(question, sampleAnswer, userAnswer, maxScore);
    const rawText = cfg.provider === "openai"
      ? await callOpenAI(cfg, prompt)
      : await callGemini(cfg, prompt);

    return parseAIResponse(rawText, maxScore);
  }

  return {
    MODELS,
    getConfig,
    saveConfig,
    clearKey,
    hasKey,
    gradeEssay
  };
})();
