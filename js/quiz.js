/**
 * quiz.js
 * Quản lý Trắc nghiệm theo chương & Sổ tay câu sai (localStorage: wrong_mcqs)
 */
window.QuizModule = (function () {
  const WRONG_KEY = "wrong_mcqs";
  const LETTERS = ["A", "B", "C", "D"];

  let currentChapterId = 1;
  let userAnswers = {}; // { mcqId: optionIndex }
  let isSubmitted = false;

  function getWrongIds() {
    try {
      const raw = localStorage.getItem(WRONG_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveWrongIds(ids) {
    const unique = Array.from(new Set(ids));
    localStorage.setItem(WRONG_KEY, JSON.stringify(unique));
    updateWrongBadge(unique.length);
  }

  function addWrongId(id) {
    const ids = getWrongIds();
    if (!ids.includes(id)) {
      ids.push(id);
      saveWrongIds(ids);
    }
  }

  function removeWrongId(id) {
    const ids = getWrongIds().filter(item => item !== id);
    saveWrongIds(ids);
  }

  function clearAllWrong() {
    saveWrongIds([]);
    renderWrongBook();
    window.AppUtils?.showToast("Đã xóa toàn bộ sổ tay câu sai.");
  }

  function updateWrongBadge(count) {
    const badge = document.getElementById("wrongBadge");
    if (badge) {
      const c = typeof count === "number" ? count : getWrongIds().length;
      badge.textContent = String(c);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadChapter(chapterId) {
    currentChapterId = Number(chapterId) || 1;
    userAnswers = {};
    isSubmitted = false;
    renderQuiz();
  }

  function renderQuiz() {
    const ch = window.AppUtils.getChapter(currentChapterId);
    const listEl = document.getElementById("quizList");
    const scoreBar = document.getElementById("quizScoreBar");
    const submitBtn = document.getElementById("quizSubmitBtn");
    if (!ch || !listEl) return;

    scoreBar.classList.add("hidden");
    submitBtn.disabled = false;

    const instantMode = document.getElementById("quizInstantMode")?.checked;

    listEl.innerHTML = ch.mcqs.map((q, idx) => {
      const chosen = userAnswers[q.id];
      const reveal = isSubmitted || (instantMode && chosen !== undefined);

      const optionsHtml = q.options.map((opt, optIdx) => {
        let cls = "option-btn";
        if (reveal) {
          if (optIdx === q.correctIndex) cls += " correct";
          else if (chosen === optIdx && optIdx !== q.correctIndex) cls += " wrong";
        } else if (chosen === optIdx) {
          cls += " selected";
        }
        return `
          <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${optIdx}" ${reveal ? "disabled" : ""}>
            <span class="opt-letter">${LETTERS[optIdx]}.</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      }).join("");

      const expHtml = reveal
        ? `<div class="explanation-box">
             <strong>${chosen === q.correctIndex ? "✅ Chính xác!" : (chosen === undefined ? "ℹ️ Chưa trả lời." : "❌ Chưa chính xác (Đã lưu vào Sổ tay câu sai).")}</strong>
             Đáp án đúng: <strong>${LETTERS[q.correctIndex]}</strong>.<br/>
             ${escapeHtml(q.explanation)}
           </div>`
        : "";

      return `
        <div class="card" id="quiz-card-${q.id}">
          <div class="q-header">
            <p class="q-title">Câu ${idx + 1}: ${escapeHtml(q.question)}</p>
            <span class="badge badge-chapter">Chương ${q.chapter}</span>
          </div>
          <div class="options-grid">${optionsHtml}</div>
          ${expHtml}
        </div>
      `;
    }).join("");

    // Bind option click events
    listEl.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-qid");
        const optIdx = Number(btn.getAttribute("data-opt"));
        handleSelectOption(qid, optIdx);
      });
    });

    if (isSubmitted) {
      showScoreSummary(ch.mcqs);
    }
  }

  function handleSelectOption(qid, optIdx) {
    const ch = window.AppUtils.getChapter(currentChapterId);
    const q = ch?.mcqs.find(item => item.id === qid);
    if (!q) return;

    userAnswers[qid] = optIdx;
    const instantMode = document.getElementById("quizInstantMode")?.checked;

    if (instantMode && optIdx !== q.correctIndex) {
      addWrongId(q.id);
    }
    renderQuiz();
  }

  function submitQuiz() {
    const ch = window.AppUtils.getChapter(currentChapterId);
    if (!ch) return;

    isSubmitted = true;
    ch.mcqs.forEach(q => {
      const chosen = userAnswers[q.id];
      if (chosen !== undefined && chosen !== q.correctIndex) {
        addWrongId(q.id);
      }
    });

    renderQuiz();
    const scoreBar = document.getElementById("quizScoreBar");
    scoreBar?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function showScoreSummary(mcqs) {
    const scoreBar = document.getElementById("quizScoreBar");
    if (!scoreBar) return;

    let correct = 0;
    let answered = 0;
    mcqs.forEach(q => {
      if (userAnswers[q.id] !== undefined) {
        answered++;
        if (userAnswers[q.id] === q.correctIndex) correct++;
      }
    });
    const score10 = ((correct / mcqs.length) * 10).toFixed(2);
    scoreBar.innerHTML = `
      <div>
        <strong>Kết quả Chương ${currentChapterId}:</strong>
        Đúng <strong style="color:var(--success)">${correct}/${mcqs.length}</strong> câu
        (Đã làm ${answered}/${mcqs.length} câu) — Quy đổi thang 10: <strong>${score10}/10</strong>
      </div>
      <button type="button" class="btn btn-outline btn-sm" id="scoreResetBtn">🔄 Làm lại chương này</button>
    `;
    scoreBar.classList.remove("hidden");
    document.getElementById("scoreResetBtn")?.addEventListener("click", () => loadChapter(currentChapterId));
  }

  // ==================== SỔ TAY CÂU SAI ====================
  function renderWrongBook() {
    const listEl = document.getElementById("wrongList");
    if (!listEl) return;

    const wrongIds = getWrongIds();
    updateWrongBadge(wrongIds.length);

    if (wrongIds.length === 0) {
      listEl.innerHTML = `
        <div class="empty-card">
          <div class="empty-icon">🎉</div>
          <h3>Sổ tay câu sai đang trống!</h3>
          <p class="muted">Tuyệt vời! Bạn chưa có câu trắc nghiệm nào làm sai, hoặc bạn đã ôn luyện đúng hết các câu trước đó.</p>
        </div>
      `;
      return;
    }

    const allMcqs = window.AppUtils.getAllMcqs();
    const wrongQuestions = wrongIds
      .map(id => allMcqs.find(q => q.id === id))
      .filter(Boolean);

    listEl.innerHTML = wrongQuestions.map((q, idx) => {
      const optionsHtml = q.options.map((opt, optIdx) => `
        <button type="button" class="option-btn wrong-opt-btn" data-qid="${q.id}" data-opt="${optIdx}">
          <span class="opt-letter">${LETTERS[optIdx]}.</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `).join("");

      return `
        <div class="card" id="wrong-card-${q.id}">
          <div class="q-header">
            <p class="q-title">Câu sai #${idx + 1}: ${escapeHtml(q.question)}</p>
            <div style="display:flex;gap:6px;align-items:center;">
              <span class="badge badge-chapter">Chương ${q.chapter}</span>
              <button type="button" class="btn btn-outline btn-sm remove-wrong-btn" data-qid="${q.id}" title="Xóa câu này khỏi sổ tay">✕ Xóa</button>
            </div>
          </div>
          <div class="options-grid">${optionsHtml}</div>
          <div class="wrong-feedback hidden" id="wrong-fb-${q.id}"></div>
        </div>
      `;
    }).join("");

    // Bind retry clicks
    listEl.querySelectorAll(".wrong-opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-qid");
        const optIdx = Number(btn.getAttribute("data-opt"));
        const q = wrongQuestions.find(item => item.id === qid);
        if (!q) return;

        const card = document.getElementById(`wrong-card-${qid}`);
        const btns = card.querySelectorAll(".wrong-opt-btn");
        btns.forEach(b => {
          b.disabled = true;
          const idxVal = Number(b.getAttribute("data-opt"));
          if (idxVal === q.correctIndex) b.classList.add("correct");
          else if (idxVal === optIdx && optIdx !== q.correctIndex) b.classList.add("wrong");
        });

        const fb = document.getElementById(`wrong-fb-${qid}`);
        const isRight = optIdx === q.correctIndex;
        fb.className = "explanation-box";
        fb.innerHTML = `
          <strong>${isRight ? "✅ Chính xác! Bạn đã nắm vững câu này." : "❌ Vẫn chưa đúng, hãy đọc kỹ giải thích nhé!"}</strong>
          Đáp án đúng: <strong>${LETTERS[q.correctIndex]}</strong>.<br/>
          ${escapeHtml(q.explanation)}
          ${isRight ? `<div style="margin-top:8px;"><button type="button" class="btn btn-success btn-sm confirm-remove-btn" data-qid="${qid}">✓ Xóa khỏi Sổ tay câu sai</button></div>` : ""}
        `;

        fb.querySelector(".confirm-remove-btn")?.addEventListener("click", () => {
          removeWrongId(qid);
          renderWrongBook();
          window.AppUtils?.showToast("Đã xóa câu hỏi khỏi Sổ tay câu sai!");
        });
      });
    });

    listEl.querySelectorAll(".remove-wrong-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-qid");
        removeWrongId(qid);
        renderWrongBook();
      });
    });
  }

  function init() {
    document.getElementById("quizChapterSelect")?.addEventListener("change", e => {
      loadChapter(e.target.value);
    });
    document.getElementById("quizInstantMode")?.addEventListener("change", () => {
      renderQuiz();
    });
    document.getElementById("quizResetBtn")?.addEventListener("click", () => {
      loadChapter(currentChapterId);
    });
    document.getElementById("quizSubmitBtn")?.addEventListener("click", submitQuiz);
    document.getElementById("clearAllWrongBtn")?.addEventListener("click", () => {
      if (getWrongIds().length === 0) return;
      if (confirm("Bạn có chắc muốn xóa toàn bộ danh sách câu trắc nghiệm đã làm sai?")) {
        clearAllWrong();
      }
    });

    updateWrongBadge();
    loadChapter(1);
  }

  return {
    init,
    loadChapter,
    addWrongId,
    removeWrongId,
    getWrongIds,
    renderWrongBook,
    updateWrongBadge
  };
})();
