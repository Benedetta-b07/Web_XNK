/**
 * essay.js
 * Logic Ôn tập Tự luận & Thuật toán chấm điểm theo từ khóa (Offline) + AI (Online)
 */
window.EssayModule = (function () {
  const TYPE_META = {
    theory: { label: "Lý thuyết", cls: "badge-theory" },
    analysis: { label: "Phân tích", cls: "badge-analysis" },
    calculation: { label: "Tính toán / Chứng từ", cls: "badge-calculation" }
  };

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Thuật toán chấm điểm tự luận offline theo từ khóa:
   * Điểm = (matchedCount / totalKeywords) * maxScore (làm tròn 2 chữ số thập phân)
   */
  function gradeByKeywords(userAnswer, keywords, maxScore) {
    const normAnswer = normalizeText(userAnswer);
    const total = Array.isArray(keywords) ? keywords.length : 0;
    const matched = [];
    const missing = [];

    (keywords || []).forEach(kw => {
      const normKw = normalizeText(kw);
      if (normKw && normAnswer.includes(normKw)) {
        matched.push(kw);
      } else {
        missing.push(kw);
      }
    });

    const rawScore = total > 0 ? (matched.length / total) * maxScore : 0;
    const score = Math.round(rawScore * 100) / 100;

    return {
      score,
      maxScore,
      matched,
      missing,
      total
    };
  }

  function renderKeywordGradeHTML(result) {
    const hitChips = result.matched.map(k => `<span class="kw-chip kw-hit">✓ ${escapeHtml(k)}</span>`).join("");
    const missChips = result.missing.map(k => `<span class="kw-chip kw-miss">✕ ${escapeHtml(k)}</span>`).join("");

    return `
      <div class="grade-result">
        <div class="grade-score-line">
          <span>🎯 Kết quả chấm theo từ khóa (Offline):</span>
          <span style="color:var(--primary);font-size:1.05rem;">${result.score.toFixed(2)} / ${result.maxScore.toFixed(2)} điểm (${result.matched.length}/${result.total} ý chính)</span>
        </div>
        <div class="small-text muted">Từ khóa đã khớp (xanh) &amp; Từ khóa còn thiếu (đỏ):</div>
        <div class="keyword-chips">
          ${hitChips}${missChips}
        </div>
      </div>
    `;
  }

  function renderAIGradeHTML(aiRes, maxScore) {
    const modelLabel = aiRes.model || "Gemini";
    const scoreBadge = typeof aiRes.score === "number"
      ? `<span style="color:var(--purple);font-size:1.1rem;">${aiRes.score.toFixed(2)} / ${maxScore.toFixed(2)} điểm</span>`
      : `<span style="color:var(--purple);font-size:0.95rem;">Thang ${maxScore.toFixed(2)} điểm</span>`;

    const formattedHtml = window.AIGrader && typeof window.AIGrader.formatFeedbackHtml === "function"
      ? window.AIGrader.formatFeedbackHtml(aiRes.rawText)
      : escapeHtml(aiRes.rawText || "").replace(/\n/g, "<br/>");

    return `
      <div class="ai-feedback-box">
        <div class="grade-score-line">
          <span>✨ Nhận xét &amp; Chấm điểm từ AI (${escapeHtml(modelLabel)}):</span>
          ${scoreBadge}
        </div>
        <div class="ai-feedback-content">${formattedHtml}</div>
      </div>
    `;
  }

  function getTypeBadge(type) {
    const meta = TYPE_META[type] || TYPE_META.theory;
    return `<span class="badge ${meta.cls}">${meta.label}</span>`;
  }

  function renderChapterEssays() {
    const chId = Number(document.getElementById("essayChapterSelect")?.value || 1);
    const typeFilter = document.getElementById("essayTypeFilter")?.value || "all";
    const listEl = document.getElementById("essayList");
    const ch = window.AppUtils.getChapter(chId);
    if (!ch || !listEl) return;

    const filtered = typeFilter === "all"
      ? ch.essays
      : ch.essays.filter(e => e.type === typeFilter);

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-card">
          <div class="empty-icon">📄</div>
          <h3>Không có câu tự luận thuộc nhóm này trong Chương ${chId}</h3>
          <p class="muted">Hãy chọn "Tất cả dạng câu" hoặc chuyển sang chương khác (ví dụ Chương 3, 5, 6, 7, 8, 9 có bài tập tính toán &amp; chứng từ).</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered.map((e, idx) => {
      const defaultMax = e.type === "calculation" ? 3.0 : 2.0;
      return `
        <div class="card" id="essay-card-${e.id}">
          <div class="q-header">
            <p class="q-title">Câu ${idx + 1}: ${escapeHtml(e.question)}</p>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              ${getTypeBadge(e.type)}
              <span class="badge badge-chapter">Thang ${defaultMax.toFixed(1)}đ</span>
            </div>
          </div>

          <textarea class="essay-textarea" id="essay-input-${e.id}" placeholder="Nhập câu trả lời của bạn vào đây..."></textarea>

          <div class="essay-actions">
            <button type="button" class="btn btn-primary btn-sm kw-grade-btn" data-eid="${e.id}" data-max="${defaultMax}">🎯 Chấm theo từ khóa</button>
            <button type="button" class="btn btn-ai btn-sm ai-grade-btn" data-eid="${e.id}" data-max="${defaultMax}" title="Chấm trực tiếp bằng Gemini AI tích hợp sẵn">✨ Chấm bằng AI</button>
            <button type="button" class="btn btn-copy-ai btn-sm copy-prompt-btn" data-eid="${e.id}" data-max="${defaultMax}" data-target="gemini" title="Copy đề + đáp án mẫu + bài làm và mở Gemini Web">📋 Gemini Web</button>
            <button type="button" class="btn btn-copy-ai btn-sm copy-prompt-btn" data-eid="${e.id}" data-max="${defaultMax}" data-target="chatgpt" title="Copy đề + đáp án mẫu + bài làm và mở ChatGPT Web">📋 ChatGPT Web</button>
            <button type="button" class="btn btn-outline btn-sm sample-toggle-btn" data-eid="${e.id}">📖 Xem đáp án mẫu</button>
          </div>

          <div id="essay-kw-res-${e.id}"></div>
          <div id="essay-ai-res-${e.id}"></div>
          <div id="essay-sample-${e.id}" class="sample-answer-box hidden"><strong>📖 Đáp án mẫu (Barem tham khảo):</strong>\n${escapeHtml(e.sampleAnswer)}</div>
        </div>
      `;
    }).join("");

    // Bind events
    listEl.querySelectorAll(".kw-grade-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const eid = btn.getAttribute("data-eid");
        const maxScore = parseFloat(btn.getAttribute("data-max"));
        const essay = filtered.find(item => item.id === eid);
        const userAns = document.getElementById(`essay-input-${eid}`)?.value || "";
        if (!userAns.trim()) {
          window.AppUtils.showToast("Vui lòng nhập câu trả lời trước khi chấm!");
          return;
        }
        const res = gradeByKeywords(userAns, essay.keywords, maxScore);
        document.getElementById(`essay-kw-res-${eid}`).innerHTML = renderKeywordGradeHTML(res);
      });
    });

    listEl.querySelectorAll(".ai-grade-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const eid = btn.getAttribute("data-eid");
        const maxScore = parseFloat(btn.getAttribute("data-max"));
        const essay = filtered.find(item => item.id === eid);
        const userAns = document.getElementById(`essay-input-${eid}`)?.value || "";
        if (!userAns.trim() || userAns.trim().length < 5) {
          window.AppUtils.showToast("Vui lòng nhập câu trả lời đầy đủ (ít nhất 5 ký tự) trước khi chấm bằng AI!");
          return;
        }

        const outEl = document.getElementById(`essay-ai-res-${eid}`);
        btn.disabled = true;
        const oldText = btn.textContent;
        btn.textContent = "⏳ Đang chấm bài bằng AI...";
        outEl.innerHTML = `<div class="grade-result muted">⏳ Đang gửi bài làm tới Gemini AI để phân tích và chấm điểm...</div>`;

        try {
          const aiRes = await window.AIGrader.gradeEssay({
            question: essay.question,
            type: essay.type,
            maxScore,
            sampleAnswer: essay.sampleAnswer,
            keywords: essay.keywords,
            userAnswer: userAns
          });
          outEl.innerHTML = renderAIGradeHTML(aiRes, maxScore);
        } catch (err) {
          outEl.innerHTML = `<div class="grade-result" style="border-color:var(--danger);color:var(--danger);">❌ ${escapeHtml(err.message)}</div>`;
        } finally {
          btn.disabled = false;
          btn.textContent = oldText;
        }
      });
    });

    listEl.querySelectorAll(".copy-prompt-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const eid = btn.getAttribute("data-eid");
        const maxScore = parseFloat(btn.getAttribute("data-max"));
        const target = btn.getAttribute("data-target");
        const essay = filtered.find(item => item.id === eid);
        const userAns = document.getElementById(`essay-input-${eid}`)?.value || "";
        if (!userAns.trim()) {
          window.AppUtils.showToast("Vui lòng nhập câu trả lời trước khi copy prompt!");
          return;
        }
        const res = await window.AIGrader.copyPromptAndOpen({
          question: essay.question,
          type: essay.type,
          maxScore,
          sampleAnswer: essay.sampleAnswer,
          keywords: essay.keywords,
          userAnswer: userAns
        }, target);
        window.AppUtils.showToast(
          res.copied
            ? `✅ Đã copy prompt! Hãy dán (Ctrl+V) vào ${res.targetName}.`
            : `Đã mở ${res.targetName} (trình duyệt chặn tự động copy).`
        );
      });
    });

    listEl.querySelectorAll(".sample-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const eid = btn.getAttribute("data-eid");
        const box = document.getElementById(`essay-sample-${eid}`);
        if (!box) return;
        const hidden = box.classList.toggle("hidden");
        btn.textContent = hidden ? "📖 Xem đáp án mẫu" : "🙈 Ẩn đáp án mẫu";
      });
    });
  }

  function init() {
    document.getElementById("essayChapterSelect")?.addEventListener("change", renderChapterEssays);
    document.getElementById("essayTypeFilter")?.addEventListener("change", renderChapterEssays);
    renderChapterEssays();
  }

  return {
    init,
    renderChapterEssays,
    gradeByKeywords,
    renderKeywordGradeHTML,
    renderAIGradeHTML,
    getTypeBadge
  };
})();
