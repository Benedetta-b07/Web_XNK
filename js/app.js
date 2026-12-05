/**
 * app.js
 * Điều phối chung: dữ liệu 9 chương, Router/Tabs, Light/Dark mode,
 * Tổng hợp kiến thức, AI Modal và tiện ích dùng chung.
 */
window.AppUtils = (function () {
  const THEME_KEY = "xnk_theme";

  function getAllChapters() {
    const data = window.XNK_DATA || {};
    const list = [];
    for (let i = 1; i <= 9; i++) {
      if (data[`chuong${i}`]) list.push(data[`chuong${i}`]);
    }
    return list;
  }

  function getChapter(id) {
    const data = window.XNK_DATA || {};
    return data[`chuong${id}`] || null;
  }

  function getAllMcqs() {
    return getAllChapters().flatMap(ch => ch.mcqs || []);
  }

  function getAllEssays() {
    return getAllChapters().flatMap(ch => ch.essays || []);
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  // ==================== THEME (LIGHT / DARK) ====================
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // ==================== TABS & NAVIGATION ====================
  function switchTab(tabName) {
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });

    if (tabName === "wrong") {
      window.QuizModule.renderWrongBook();
    }

    // Close mobile sidebar if open
    document.getElementById("sidebar")?.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== SUMMARY TAB ====================
  function renderSummary(chapterId) {
    const ch = getChapter(chapterId);
    const container = document.getElementById("summaryContent");
    if (!ch || !container) return;

    const notesHtml = (ch.summary.keyNotes || [])
      .map(note => `<li>${note}</li>`)
      .join("");

    container.innerHTML = `
      <div class="key-notes-box">
        <h3>⚠️ Kiến thức cần lưu ý — ${ch.title}</h3>
        <ul>${notesHtml}</ul>
      </div>

      <div class="card summary-body">
        ${ch.summary.overview}
        <div class="summary-quick-actions">
          <button type="button" class="btn btn-primary btn-sm" id="goQuizFromSummary">✅ Làm ${ch.mcqs.length} câu Trắc nghiệm Chương ${ch.id}</button>
          <button type="button" class="btn btn-outline btn-sm" id="goEssayFromSummary">✍️ Luyện ${ch.essays.length} câu Tự luận Chương ${ch.id}</button>
        </div>
      </div>
    `;

    document.getElementById("goQuizFromSummary")?.addEventListener("click", () => {
      const sel = document.getElementById("quizChapterSelect");
      if (sel) sel.value = String(ch.id);
      window.QuizModule.loadChapter(ch.id);
      switchTab("quiz");
    });

    document.getElementById("goEssayFromSummary")?.addEventListener("click", () => {
      const sel = document.getElementById("essayChapterSelect");
      if (sel) sel.value = String(ch.id);
      window.EssayModule.renderChapterEssays();
      switchTab("essay");
    });
  }

  function populateChapterSelects() {
    const chapters = getAllChapters();
    const optionsHtml = chapters.map(ch => `<option value="${ch.id}">${ch.title}</option>`).join("");
    ["summaryChapterSelect", "quizChapterSelect", "essayChapterSelect"].forEach(id => {
      const sel = document.getElementById(id);
      if (sel) sel.innerHTML = optionsHtml;
    });

    // Update sidebar stats & topbar subtitle dynamically
    const totalChapters = chapters.length;
    const totalMcqs = getAllMcqs().length;
    const totalEssays = getAllEssays().length;
    document.getElementById("statChapters").textContent = String(totalChapters);
    document.getElementById("statMcqs").textContent = String(totalMcqs);
    document.getElementById("statEssays").textContent = String(totalEssays);
    const brandSub = document.getElementById("brandSubText");
    if (brandSub) {
      brandSub.textContent = `${totalChapters} Chương · ${totalMcqs} Trắc nghiệm · ${totalEssays} Tự luận · Đề thi chuẩn PTIT`;
    }
  }

  // ==================== AI SETTINGS MODAL ====================
  function updateAiStatusDot() {
    const dot = document.getElementById("aiStatusDot");
    if (dot) {
      dot.classList.toggle("connected", window.AIGrader.hasKey());
    }
  }

  function populateModelOptions(provider, selectedModel) {
    const modelSel = document.getElementById("aiModelSelect");
    if (!modelSel) return;
    const models = window.AIGrader.MODELS[provider] || window.AIGrader.MODELS.gemini;
    modelSel.innerHTML = models
      .map(m => `<option value="${m.value}">${m.label}</option>`)
      .join("");
    if (selectedModel && models.some(m => m.value === selectedModel)) {
      modelSel.value = selectedModel;
    }
  }

  function openAiModal() {
    const modal = document.getElementById("aiModal");
    const cfg = window.AIGrader.getConfig();
    const provSel = document.getElementById("aiProviderSelect");
    const keyInput = document.getElementById("aiApiKeyInput");
    const msgEl = document.getElementById("aiModalMsg");

    if (provSel) provSel.value = cfg.provider;
    populateModelOptions(cfg.provider, cfg.model);
    if (keyInput) {
      keyInput.value = cfg.apiKey;
      keyInput.type = "password";
    }
    if (msgEl) msgEl.classList.add("hidden");
    modal?.classList.remove("hidden");
  }

  function closeAiModal() {
    document.getElementById("aiModal")?.classList.add("hidden");
  }

  function initAiModal() {
    updateAiStatusDot();

    document.getElementById("openAiModalBtn")?.addEventListener("click", openAiModal);
    document.getElementById("closeAiModalBtn")?.addEventListener("click", closeAiModal);
    document.getElementById("cancelAiModalBtn")?.addEventListener("click", closeAiModal);

    document.getElementById("aiModal")?.addEventListener("click", e => {
      if (e.target.id === "aiModal") closeAiModal();
    });

    document.getElementById("aiProviderSelect")?.addEventListener("change", e => {
      populateModelOptions(e.target.value);
    });

    document.getElementById("toggleKeyVisBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("aiApiKeyInput");
      if (inp) inp.type = inp.type === "password" ? "text" : "password";
    });

    document.getElementById("saveAiKeyBtn")?.addEventListener("click", () => {
      const provider = document.getElementById("aiProviderSelect").value;
      const model = document.getElementById("aiModelSelect").value;
      const apiKey = document.getElementById("aiApiKeyInput").value.trim();
      const msgEl = document.getElementById("aiModalMsg");

      window.AIGrader.saveConfig({ provider, model, apiKey });
      updateAiStatusDot();

      if (msgEl) {
        msgEl.className = "modal-msg ok";
        msgEl.textContent = apiKey
          ? "✅ Đã lưu cấu hình AI vào trình duyệt!"
          : "ℹ️ Đã lưu nhà cung cấp (chưa có API Key).";
      }
      showToast("Đã lưu cài đặt AI!");
      setTimeout(closeAiModal, 650);
    });

    document.getElementById("clearAiKeyBtn")?.addEventListener("click", () => {
      window.AIGrader.clearKey();
      const inp = document.getElementById("aiApiKeyInput");
      if (inp) inp.value = "";
      updateAiStatusDot();
      showToast("Đã xóa API Key khỏi trình duyệt.");
    });
  }

  // ==================== BOOTSTRAP ====================
  function bootstrap() {
    initTheme();
    populateChapterSelects();

    // Sidebar nav clicks
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    // Mobile drawer toggle
    document.getElementById("menuToggleBtn")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("open");
    });

    // Summary chapter select
    document.getElementById("summaryChapterSelect")?.addEventListener("change", e => {
      renderSummary(Number(e.target.value));
    });
    renderSummary(1);

    // Init sub-modules
    initAiModal();
    window.QuizModule.init();
    window.EssayModule.init();
    window.ExamModule.init();
  }

  document.addEventListener("DOMContentLoaded", bootstrap);

  return {
    getAllChapters,
    getChapter,
    getAllMcqs,
    getAllEssays,
    showToast,
    switchTab,
    openAiModal
  };
})();
