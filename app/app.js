// === Study Platform App ===

(function () {
  'use strict';

  // ---- Data ----
  const PHASES = [
    {
      id: 'fase1',
      title: 'Fase 1 — Matematicas visuales',
      weeks: 'Semana 1',
      topics: [
        { id: 'overview', title: 'Vision general' },
        { id: 'dia1', title: 'Dia 1 — Algebra lineal (parte 1)' },
        { id: 'algebra', title: 'Algebra lineal (serie completa)' },
        { id: 'calculo', title: 'Calculo' },
        { id: 'probabilidad', title: 'Probabilidad basica' },
      ]
    },
    {
      id: 'fase2',
      title: 'Fase 2 — Redes neuronales con Karpathy',
      weeks: 'Semanas 2-5',
      topics: [
        { id: 'sem2', title: 'Semana 2: Backprop y micrograd' },
        { id: 'sem3', title: 'Semana 3: Makemore parte 1-2' },
        { id: 'sem4', title: 'Semana 4: Makemore parte 3-5' },
        { id: 'sem5', title: 'Semana 5: El Transformer' },
      ]
    },
    {
      id: 'fase3',
      title: 'Fase 3 — Refuerzo teorico',
      weeks: 'Semana 6',
      topics: [
        { id: 'teoria', title: 'Lecturas y papers' },
      ]
    },
    {
      id: 'fase4',
      title: 'Fase 4 — PyTorch y experimentacion',
      weeks: 'Semanas 7-8',
      topics: [
        { id: 'pytorch', title: 'PyTorch y experimentos' },
      ]
    },
    {
      id: 'fase5',
      title: 'Fase 5 — Proyecto propio',
      weeks: 'Semanas 9-10',
      topics: [
        { id: 'proyecto', title: 'Tu proyecto' },
      ]
    },
  ];

  // ---- State ----
  const STORAGE_KEY = 'miai_study_state';
  let state = loadState();

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return s && s.checks ? s : { checks: {}, activeSection: 'overview', expandedPhases: ['fase1'] };
    } catch { return { checks: {}, activeSection: 'overview', expandedPhases: ['fase1'] }; }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // ---- Init ----
  document.addEventListener('DOMContentLoaded', () => {
    buildSidebar();
    bindCheckboxes();
    bindQuizButtons();
    bindCopyButtons();
    navigateTo(state.activeSection);
    updateAllProgress();
    bindMobileToggle();
  });

  // ---- Sidebar ----
  function buildSidebar() {
    const nav = document.getElementById('sidebar-nav');
    PHASES.forEach(phase => {
      const group = document.createElement('div');
      group.className = 'phase-group';

      const btn = document.createElement('button');
      btn.className = 'phase-btn' + (state.expandedPhases.includes(phase.id) ? ' expanded' : '');
      btn.innerHTML = `<span class="chevron">▶</span> ${phase.title} <span class="phase-progress" data-phase="${phase.id}"></span>`;
      btn.addEventListener('click', () => togglePhase(phase.id, btn, items));
      group.appendChild(btn);

      const items = document.createElement('div');
      items.className = 'phase-items' + (state.expandedPhases.includes(phase.id) ? ' open' : '');

      phase.topics.forEach(topic => {
        const tb = document.createElement('button');
        tb.className = 'topic-btn' + (state.activeSection === topic.id ? ' active' : '');
        tb.dataset.section = topic.id;
        tb.innerHTML = `<span class="dot"></span> ${topic.title}`;
        tb.addEventListener('click', () => navigateTo(topic.id));
        items.appendChild(tb);
      });

      group.appendChild(items);
      nav.appendChild(group);
    });
  }

  function togglePhase(id, btn, items) {
    const isOpen = items.classList.contains('open');
    if (isOpen) {
      items.classList.remove('open');
      btn.classList.remove('expanded');
      state.expandedPhases = state.expandedPhases.filter(p => p !== id);
    } else {
      items.classList.add('open');
      btn.classList.add('expanded');
      if (!state.expandedPhases.includes(id)) state.expandedPhases.push(id);
    }
    saveState();
  }

  function navigateTo(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('section-' + sectionId);
    if (target) target.classList.add('active');

    // Update sidebar highlight
    document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.topic-btn[data-section="${sectionId}"]`);
    if (btn) btn.classList.add('active');

    state.activeSection = sectionId;
    saveState();

    // Close mobile sidebar
    document.querySelector('.sidebar')?.classList.remove('open');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Make navigateTo available globally for overview cards
  window.navigateTo = navigateTo;

  // ---- Checkboxes ----
  function bindCheckboxes() {
    document.querySelectorAll('.checklist input[type="checkbox"]').forEach(cb => {
      const key = cb.dataset.key;
      if (state.checks[key]) {
        cb.checked = true;
        cb.closest('li')?.classList.add('done');
      }
      cb.addEventListener('change', () => {
        state.checks[key] = cb.checked;
        if (cb.checked) {
          cb.closest('li')?.classList.add('done');
        } else {
          cb.closest('li')?.classList.remove('done');
        }
        saveState();
        updateAllProgress();
      });
    });
  }

  // ---- Progress ----
  function updateAllProgress() {
    const allBoxes = document.querySelectorAll('.checklist input[type="checkbox"]');
    const total = allBoxes.length;
    const checked = Object.values(state.checks).filter(Boolean).length;
    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;

    // Global bar
    const fill = document.getElementById('progress-fill');
    if (fill) fill.style.width = pct + '%';
    const label = document.getElementById('progress-pct');
    if (label) label.textContent = pct + '%';
    const detail = document.getElementById('progress-detail');
    if (detail) detail.textContent = `${checked} de ${total} tareas completadas`;

    // Per-phase
    PHASES.forEach(phase => {
      const phaseBoxes = [];
      phase.topics.forEach(t => {
        document.querySelectorAll(`#section-${t.id} .checklist input[type="checkbox"]`).forEach(cb => phaseBoxes.push(cb.dataset.key));
      });
      const phaseTotal = phaseBoxes.length;
      const phaseChecked = phaseBoxes.filter(k => state.checks[k]).length;
      const phasePct = phaseTotal > 0 ? Math.round((phaseChecked / phaseTotal) * 100) : 0;

      const badge = document.querySelector(`.phase-progress[data-phase="${phase.id}"]`);
      if (badge) badge.textContent = phasePct + '%';

      // Overview cards
      const bar = document.querySelector(`.phase-bar-fill[data-phase="${phase.id}"]`);
      if (bar) bar.style.width = phasePct + '%';
      const cardPct = document.querySelector(`.overview-pct[data-phase="${phase.id}"]`);
      if (cardPct) cardPct.textContent = phasePct + '%';
    });

    // Update topic dots
    PHASES.forEach(phase => {
      phase.topics.forEach(t => {
        const boxes = document.querySelectorAll(`#section-${t.id} .checklist input[type="checkbox"]`);
        if (boxes.length === 0) return;
        const allDone = Array.from(boxes).every(cb => state.checks[cb.dataset.key]);
        const topicBtn = document.querySelector(`.topic-btn[data-section="${t.id}"]`);
        if (topicBtn && allDone) topicBtn.classList.add('completed');
        else if (topicBtn) topicBtn.classList.remove('completed');
      });
    });
  }

  // ---- Quiz ----
  function bindQuizButtons() {
    document.querySelectorAll('.reveal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const answer = btn.nextElementSibling;
        if (answer && answer.classList.contains('quiz-answer')) {
          answer.classList.toggle('visible');
          btn.textContent = answer.classList.contains('visible') ? 'Ocultar respuesta' : 'Ver respuesta';
        }
      });
    });
  }

  // ---- Copy buttons ----
  function bindCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const wrapper = btn.closest('.code-block-wrapper');
        const code = wrapper?.querySelector('.code-block')?.textContent;
        if (code) {
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = 'Copiado!';
            btn.classList.add('copied');
            setTimeout(() => { btn.textContent = 'Copiar'; btn.classList.remove('copied'); }, 2000);
          });
        }
      });
    });
  }

  // ---- Mobile ----
  function bindMobileToggle() {
    const toggle = document.getElementById('mobile-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
  }

})();
