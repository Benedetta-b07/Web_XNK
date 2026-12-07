/**
 * exam.js
 * Tạo Đề Thi Thử Chuẩn Cấu Trúc (Thang điểm 10):
 * - Phần 1: 12 câu Trắc nghiệm (3.0 điểm = 0.25đ/câu), đảm bảo >= 1 câu ở mỗi chương (đủ 9 chương) + 3 câu ngẫu nhiên
 * - Phần 2: 3 câu Tự luận (7.0 điểm):
 *    + Câu 1 (2.0đ): type === "theory"
 *    + Câu 2 (2.0đ): type === "analysis"
 *    + Câu 3 (3.0đ): type === "calculation"
 */
window.ExamModule = (function () {
  const LETTERS = ["A", "B", "C", "D"];

  let currentExam = null; // { mcqs: [], essays: [{data, maxScore, label}], mcqAnswers: {}, essayScores: {0: null, 1: null, 2: null}, submitted: false }
  let timerInterval = null;
  let elapsedSeconds = 0;

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function startTimer() {
    stopTimer();
    elapsedSeconds = 0;
    const timerEl = document.getElementById("examTimer");
    if (timerEl) {
      timerEl.classList.remove("hidden");
      timerEl.textContent = "⏱️ 00:00";
    }
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      const mm = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
      const ss = String(elapsedSeconds % 60).padStart(2, "0");
      if (timerEl) timerEl.textContent = `⏱️ ${mm}:${ss}`;
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function generateExam() {
    const chapters = window.AppUtils.getAllChapters();
    const chosenMcqs = [];
    const chosenIds = new Set();

    // 1. Bốc ít nhất 1 câu ở mỗi chương (đủ 9 chương = 9 câu)
    chapters.forEach(ch => {
      if (ch.mcqs && ch.mcqs.length > 0) {
        const picked = pickRandom(ch.mcqs);
        chosenMcqs.push(picked);
        chosenIds.add(picked.id);
      }
    });

    // 2. Bốc thêm 3 câu ngẫu nhiên không trùng lặp từ ngân hàng chung
    const remainingPool = window.AppUtils.getAllMcqs().filter(q => !chosenIds.has(q.id));
    const extra3 = shuffle(remainingPool).slice(0, 3);
    const finalMcqs = shuffle([...chosenMcqs, ...extra3]);

    // 3. Bốc 3 câu tự luận đúng 3 nhóm
    const allEssays = window.AppUtils.getAllEssays();
    const theoryPool = allEssays.filter(e => e.type === "theory");
    const analysisPool = allEssays.filter(e => e.type === "analysis");
    const calcPool = allEssays.filter(e => e.type === "calculation");

    const q1 = pickRandom(theoryPool);
    const q2 = pickRandom(analysisPool);
    const q3 = pickRandom(calcPool);

    currentExam = {
      mcqs: finalMcqs,
      essays: [
        { data: q1, maxScore: 2.0, label: "Câu 1 (2.0 điểm) — Lý thuyết / Khái niệm & Vai trò" },
        { data: q2, maxScore: 2.0, label: "Câu 2 (2.0 điểm) — Phân tích / Giải thích / So sánh" },
        { data: q3, maxScore: 3.0, label: "Câu 3 (3.0 điểm) — Bài tập Tính toán / Lập chứng từ" }
      ],
      mcqAnswers: {},
      essayScores: { 0: null, 1: null, 2: null }, // { score, method }
      submitted: false
    };

    document.getElementById("examEmptyState")?.classList.add("hidden");
    document.getElementById("examContainer")?.classList.remove("hidden");
    document.getElementById("examResultSummary")?.classList.add("hidden");

    renderExamPart1();
    renderExamPart2();
    startTimer();
    window.AppUtils.showToast("Đã tạo đề thi mới gồm 12 câu trắc nghiệm (đủ 9 chương) & 3 câu tự luận!");
  }

  function renderExamPart1() {
    const part1El = document.getElementById("examPart1");
    if (!part1El || !currentExam) return;

    const cardsHtml = currentExam.mcqs.map((q, idx) => {
      const chosen = currentExam.mcqAnswers[q.id];
      const reveal = currentExam.submitted;

      const optionsHtml = q.options.map((opt, optIdx) => {
        let cls = "option-btn";
        if (reveal) {
          if (optIdx === q.correctIndex) cls += " correct";
          else if (chosen === optIdx && optIdx !== q.correctIndex) cls += " wrong";
        } else if (chosen === optIdx) {
          cls += " selected";
        }
        return `
          <button type="button" class="${cls} exam-mcq-opt" data-qid="${q.id}" data-opt="${optIdx}" ${reveal ? "disabled" : ""}>
            <span class="opt-letter">${LETTERS[optIdx]}.</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      }).join("");

      const expHtml = reveal
        ? `<div class="explanation-box">
             <strong>${chosen === q.correctIndex ? "✅ Đúng (+0.25đ)" : "❌ Sai (0đ — Đã lưu vào Sổ tay câu sai)"}</strong> · Đáp án đúng: <strong>${LETTERS[q.correctIndex]}</strong>.<br/>
             ${escapeHtml(q.explanation)}
           </div>`
        : "";

      return `
        <div class="card">
          <div class="q-header">
            <p class="q-title">Câu ${idx + 1}: ${escapeHtml(q.question)}</p>
            <span class="badge badge-chapter">Chương ${q.chapter} · 0.25đ</span>
          </div>
          <div class="options-grid">${optionsHtml}</div>
          ${expHtml}
        </div>
      `;
    }).join("");

    part1El.innerHTML = `
      <div class="exam-section-title">PHẦN 1: TRẮC NGHIỆM KHÁCH QUAN (3.0 ĐIỂM — 12 CÂU · 0.25 ĐIỂM/CÂU · PHỦ ĐỦ 9 CHƯƠNG)</div>
      <div class="question-list">${cardsHtml}</div>
    `;

    if (!currentExam.submitted) {
      part1El.querySelectorAll(".exam-mcq-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          const qid = btn.getAttribute("data-qid");
          const optIdx = Number(btn.getAttribute("data-opt"));
          currentExam.mcqAnswers[qid] = optIdx;
          renderExamPart1();
        });
      });
    }
  }

  function renderExamPart2() {
    const part2El = document.getElementById("examPart2");
    if (!part2El || !currentExam) return;

    const cardsHtml = currentExam.essays.map((item, idx) => {
      const e = item.data;
      return `
        <div class="card" id="exam-essay-card-${idx}">
          <div class="q-header">
            <p class="q-title">${escapeHtml(item.label)}</p>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              ${window.EssayModule.getTypeBadge(e.type)}
              <span class="badge badge-chapter">Chương ${e.chapter}</span>
            </div>
          </div>
          <p style="margin-top:0;white-space:pre-line;">${escapeHtml(e.question)}</p>

          <textarea class="essay-textarea" id="exam-essay-input-${idx}" placeholder="Trình bày bài làm tự luận của bạn..."></textarea>

          <div class="essay-actions">
            <button type="button" class="btn btn-primary btn-sm exam-kw-btn" data-idx="${idx}">🎯 Chấm theo từ khóa</button>
            <button type="button" class="btn btn-ai btn-sm exam-ai-btn" data-idx="${idx}" title="Chấm trực tiếp bằng Gemini AI tích hợp sẵn">✨ Chấm bằng AI</button>
            <button type="button" class="btn btn-copy-ai btn-sm exam-copy-btn" data-idx="${idx}" data-target="gemini" title="Copy đề + đáp án mẫu + bài làm và mở Gemini Web">📋 Gemini Web</button>
            <button type="button" class="btn btn-copy-ai btn-sm exam-copy-btn" data-idx="${idx}" data-target="chatgpt" title="Copy đề + đáp án mẫu + bài làm và mở ChatGPT Web">📋 ChatGPT Web</button>
            <button type="button" class="btn btn-outline btn-sm exam-sample-btn" data-idx="${idx}">📖 Xem đáp án mẫu</button>
          </div>

          <div id="exam-essay-kw-${idx}"></div>
          <div id="exam-essay-ai-${idx}"></div>
          <div id="exam-essay-sample-${idx}" class="sample-answer-box hidden"><strong>📖 Đáp án mẫu (Barem):</strong>\n${escapeHtml(e.sampleAnswer)}</div>
        </div>
      `;
    }).join("");

    part2El.innerHTML = `
      <div class="exam-section-title">PHẦN 2: TỰ LUẬN (7.0 ĐIỂM — 3 CÂU: LÝ THUYẾT 2Đ · PHÂN TÍCH 2Đ · TÍNH TOÁN/CHỨNG TỪ 3Đ)</div>
      <div class="essay-list">${cardsHtml}</div>
    `;

    // Bind Keyword grade
    part2El.querySelectorAll(".exam-kw-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        gradeExamEssayByKeyword(idx, true);
      });
    });

    // Bind AI grade
    part2El.querySelectorAll(".exam-ai-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const item = currentExam.essays[idx];
        const userAns = document.getElementById(`exam-essay-input-${idx}`)?.value || "";
        if (!userAns.trim() || userAns.trim().length < 5) {
          window.AppUtils.showToast("Vui lòng nhập bài làm đầy đủ (ít nhất 5 ký tự) trước khi chấm bằng AI!");
          return;
        }

        const outEl = document.getElementById(`exam-essay-ai-${idx}`);
        btn.disabled = true;
        const oldText = btn.textContent;
        btn.textContent = "⏳ Đang chấm bài bằng AI...";
        outEl.innerHTML = `<div class="grade-result muted">⏳ Đang gửi bài làm tới Gemini AI để chấm điểm (thang ${item.maxScore.toFixed(1)}đ)...</div>`;

        try {
          const aiRes = await window.AIGrader.gradeEssay({
            question: item.data.question,
            type: item.data.type,
            maxScore: item.maxScore,
            sampleAnswer: item.data.sampleAnswer,
            keywords: item.data.keywords,
            userAnswer: userAns
          });
          outEl.innerHTML = window.EssayModule.renderAIGradeHTML(aiRes, item.maxScore);
          if (typeof aiRes.score === "number") {
            currentExam.essayScores[idx] = { score: aiRes.score, method: "Gemini AI" };
            if (currentExam.submitted) renderExamSummary();
          }
        } catch (err) {
          outEl.innerHTML = `<div class="grade-result" style="border-color:var(--danger);color:var(--danger);">❌ ${escapeHtml(err.message)}</div>`;
        } finally {
          btn.disabled = false;
          btn.textContent = oldText;
        }
      });
    });

    // Bind Copy Prompt -> Gemini / ChatGPT Web
    part2El.querySelectorAll(".exam-copy-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const target = btn.getAttribute("data-target");
        const item = currentExam.essays[idx];
        const userAns = document.getElementById(`exam-essay-input-${idx}`)?.value || "";
        if (!userAns.trim()) {
          window.AppUtils.showToast("Vui lòng nhập bài làm trước khi copy prompt!");
          return;
        }
        const res = await window.AIGrader.copyPromptAndOpen({
          question: item.data.question,
          type: item.data.type,
          maxScore: item.maxScore,
          sampleAnswer: item.data.sampleAnswer,
          keywords: item.data.keywords,
          userAnswer: userAns
        }, target);
        window.AppUtils.showToast(
          res.copied
            ? `✅ Đã copy prompt! Hãy dán (Ctrl+V) vào ${res.targetName}.`
            : `Đã mở ${res.targetName} (trình duyệt chặn tự động copy).`
        );
      });
    });

    // Bind Sample toggle
    part2El.querySelectorAll(".exam-sample-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const box = document.getElementById(`exam-essay-sample-${idx}`);
        if (!box) return;
        const hidden = box.classList.toggle("hidden");
        btn.textContent = hidden ? "📖 Xem đáp án mẫu" : "🙈 Ẩn đáp án mẫu";
      });
    });
  }

  function gradeExamEssayByKeyword(idx, notifyIfEmpty) {
    const item = currentExam.essays[idx];
    const userAns = document.getElementById(`exam-essay-input-${idx}`)?.value || "";
    if (!userAns.trim()) {
      if (notifyIfEmpty) {
        window.AppUtils.showToast("Vui lòng nhập câu trả lời trước khi chấm!");
      }
      currentExam.essayScores[idx] = { score: 0, method: "Từ khóa" };
      return 0;
    }
    const res = window.EssayModule.gradeByKeywords(userAns, item.data.keywords, item.maxScore);
    document.getElementById(`exam-essay-kw-${idx}`).innerHTML = window.EssayModule.renderKeywordGradeHTML(res);
    currentExam.essayScores[idx] = { score: res.score, method: "Từ khóa" };
    if (currentExam.submitted) renderExamSummary();
    return res.score;
  }

  function submitExam() {
    if (!currentExam) return;
    currentExam.submitted = true;
    stopTimer();

    // Lưu các câu trắc nghiệm làm sai vào Sổ tay câu sai
    currentExam.mcqs.forEach(q => {
      const chosen = currentExam.mcqAnswers[q.id];
      if (chosen !== q.correctIndex) {
        window.QuizModule.addWrongId(q.id);
      }
    });

    // Tự động chấm từ khóa cho những câu tự luận chưa được chấm (giữ nguyên điểm AI nếu đã chấm bằng AI)
    [0, 1, 2].forEach(idx => {
      if (!currentExam.essayScores[idx]) {
        gradeExamEssayByKeyword(idx, false);
      }
      // Mở sẵn đáp án mẫu sau khi nộp bài
      const box = document.getElementById(`exam-essay-sample-${idx}`);
      if (box) box.classList.remove("hidden");
    });

    renderExamPart1();
    renderExamSummary();

    document.getElementById("examResultSummary")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderExamSummary() {
    const sumEl = document.getElementById("examResultSummary");
    if (!sumEl || !currentExam) return;

    let correctMcq = 0;
    currentExam.mcqs.forEach(q => {
      if (currentExam.mcqAnswers[q.id] === q.correctIndex) correctMcq++;
    });

    const p1Score = Math.round(correctMcq * 0.25 * 100) / 100;
    const e0 = currentExam.essayScores[0] || { score: 0, method: "Từ khóa" };
    const e1 = currentExam.essayScores[1] || { score: 0, method: "Từ khóa" };
    const e2 = currentExam.essayScores[2] || { score: 0, method: "Từ khóa" };
    const totalScore = Math.round((p1Score + e0.score + e1.score + e2.score) * 100) / 100;

    let rank = "Cần cố gắng thêm";
    if (totalScore >= 8.5) rank = "Xuất sắc (A)";
    else if (totalScore >= 7.0) rank = "Khá - Giỏi (B)";
    else if (totalScore >= 5.5) rank = "Trung bình khá (C)";
    else if (totalScore >= 4.0) rank = "Đạt (D)";

    sumEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <h3 style="margin:0 0 4px 0;">🏆 KẾT QUẢ BÀI THI THỬ XNK-TTQT</h3>
          <div class="muted">Xếp loại: <strong>${rank}</strong> · Bạn vẫn có thể bấm "🤖 Chấm bằng AI" ở từng câu tự luận bên dưới để cập nhật điểm tổng!</div>
        </div>
        <div class="exam-total-score">${totalScore.toFixed(2)} / 10.00</div>
      </div>

      <div class="exam-breakdown-grid">
        <div class="breakdown-item">
          <div class="muted small-text">Phần 1: Trắc nghiệm (12 câu)</div>
          <strong>${p1Score.toFixed(2)} / 3.00 đ</strong> (${correctMcq}/12 đúng)
        </div>
        <div class="breakdown-item">
          <div class="muted small-text">Câu 1 Tự luận (Lý thuyết)</div>
          <strong>${e0.score.toFixed(2)} / 2.00 đ</strong> (${e0.method})
        </div>
        <div class="breakdown-item">
          <div class="muted small-text">Câu 2 Tự luận (Phân tích)</div>
          <strong>${e1.score.toFixed(2)} / 2.00 đ</strong> (${e1.method})
        </div>
        <div class="breakdown-item">
          <div class="muted small-text">Câu 3 Tự luận (Tính toán/CT)</div>
          <strong>${e2.score.toFixed(2)} / 3.00 đ</strong> (${e2.method})
        </div>
      </div>
    `;
    sumEl.classList.remove("hidden");
  }

  function init() {
    document.getElementById("generateExamBtn")?.addEventListener("click", generateExam);
    document.getElementById("generateExamBtnEmpty")?.addEventListener("click", generateExam);
    document.getElementById("submitExamBtn")?.addEventListener("click", submitExam);
  }

  return {
    init,
    generateExam
  };
})();
