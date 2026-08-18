/**
 * AGC Syllabus - Simple Direct Syllabus Viewer Script
 * Amritsar Group of Colleges (IKGPTU)
 */

document.addEventListener('DOMContentLoaded', () => {

  // State Management
  let state = {
    currentCourseId: SYLLABUS_DATA.courses[0].id,
    currentSem: 1,
    theme: localStorage.getItem('agc_theme') || 'dark',
    searchQuery: ''
  };

  // DOM Elements
  const themeToggleBtn = document.getElementById('theme-toggle');
  const courseSelect = document.getElementById('course-select');
  const semTabsContainer = document.getElementById('sem-tabs');
  const syllabusContainer = document.getElementById('syllabus-container');
  const semBannerTitle = document.getElementById('sem-banner-title');
  const semBannerSub = document.getElementById('sem-banner-sub');
  const searchInput = document.getElementById('syllabus-search');

  // Initialize
  function initApp() {
    applyTheme(state.theme);
    populateCourseSelect();
    renderSemTabs();
    renderSyllabusList();
    setupEventListeners();
  }

  // Theme Management
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggleBtn.innerHTML = theme === 'dark' ? '<i class="ri-sun-fill"></i>' : '<i class="ri-moon-fill"></i>';
    state.theme = theme;
    localStorage.setItem('agc_theme', theme);
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  // Populate Course Dropdown
  function populateCourseSelect() {
    courseSelect.innerHTML = SYLLABUS_DATA.courses.map(course => `
      <option value="${course.id}">${course.name} (${course.batch})</option>
    `).join('');
    courseSelect.value = state.currentCourseId;
  }

  // Get Current Course & Semester Objects
  function getCurrentCourse() {
    return SYLLABUS_DATA.courses.find(c => c.id === state.currentCourseId);
  }

  function getCurrentSemObj() {
    const course = getCurrentCourse();
    return course ? course.semesters.find(s => s.sem === state.currentSem) : null;
  }

  // Render Semester Tabs
  function renderSemTabs() {
    const course = getCurrentCourse();
    if (!course) return;

    semTabsContainer.innerHTML = course.semesters.map(sem => `
      <button class="sem-tab ${sem.sem === state.currentSem ? 'active' : ''}" data-sem="${sem.sem}">
        Sem ${sem.sem} (${sem.subjects.length} Subj)
      </button>
    `).join('');
  }

  // Render Main Syllabus List directly on page
  function renderSyllabusList() {
    const semObj = getCurrentSemObj();
    if (!semObj) return;

    // Header Banner
    semBannerTitle.textContent = `${semObj.title} - ${getCurrentCourse().shortName}`;
    semBannerSub.textContent = `Total Subjects: ${semObj.subjects.length} • Total Credits: ${semObj.totalCredits} • Max Marks: ${semObj.totalMarks}`;

    // Filter subjects by search query if any
    const query = state.searchQuery.toLowerCase();
    const filteredSubjects = semObj.subjects.filter(subj => {
      if (!query) return true;
      const matchName = subj.name.toLowerCase().includes(query);
      const matchCode = subj.code.toLowerCase().includes(query);
      let matchTopic = false;
      if (subj.units) {
        subj.units.forEach(u => {
          u.topics.forEach(t => {
            if (t.toLowerCase().includes(query)) matchTopic = true;
          });
        });
      }
      return matchName || matchCode || matchTopic;
    });

    if (filteredSubjects.length === 0) {
      syllabusContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 10px;">
          <i class="ri-search-2-line" style="font-size: 2.5rem; display: block; margin-bottom: 10px;"></i>
          No matching subjects or topics found for "${state.searchQuery}".
        </div>
      `;
      return;
    }

    // Render Cards
    syllabusContainer.innerHTML = filteredSubjects.map(subj => {
      const bridgeClass = subj.isBridge ? 'bridge-card' : '';

      let unitsHtml = '';
      if (subj.units && subj.units.length > 0) {
        unitsHtml = subj.units.map(unit => `
          <div class="unit-block">
            <div class="unit-title-bar">
              <div class="unit-name-wrap">
                <span class="unit-tag">${unit.unitNumber}</span>
                <span class="unit-name">${unit.title}</span>
              </div>
              <i class="ri-arrow-down-s-line" style="color: var(--text-muted);"></i>
            </div>
            <div class="topics-list-box">
              ${unit.topics.map(t => `<div class="topic-bullet">${t}</div>`).join('')}
            </div>
          </div>
        `).join('');
      }

      let labHtml = '';
      if (subj.labExperiments && subj.labExperiments.length > 0) {
        labHtml = `
          <div style="margin-top: 10px; font-weight: 700; font-size: 0.85rem; margin-bottom: 6px; color: var(--accent);">
            🔬 Practical Lab Experiments (${subj.labExperiments.length})
          </div>
          <div class="lab-list-box">
            ${subj.labExperiments.map(exp => `<div class="lab-item">${exp}</div>`).join('')}
          </div>
        `;
      }

      let booksHtml = '';
      if (subj.textbooks && subj.textbooks.length > 0) {
        booksHtml = `
          <div class="books-box">
            <strong>📖 Recommended Textbooks:</strong>
            ${subj.textbooks.map(b => `<div style="margin-bottom: 3px;">• ${b}</div>`).join('')}
          </div>
        `;
      }

      return `
        <div class="subject-card ${bridgeClass}">
          <div class="subj-top-bar">
            <span class="subj-code-pill">${subj.code}</span>
            <span class="subj-category-pill">${subj.type}</span>
          </div>

          <h3 class="subj-title-name">${subj.name}</h3>

          <div class="subj-meta-row">
            <span><i class="ri-award-line"></i> ${subj.credits} Credits</span>
            <span><i class="ri-time-line"></i> ${subj.hours || 40} Contact Hrs</span>
            <span><i class="ri-bar-chart-box-line"></i> Marks: ${subj.internalMarks} Int + ${subj.externalMarks} Ext = ${subj.totalMarks}</span>
          </div>

          <!-- Units Breakdown -->
          ${unitsHtml}

          <!-- Practical Experiments (if Lab) -->
          ${labHtml}

          <!-- Textbooks -->
          ${booksHtml}
        </div>
      `;
    }).join('');
  }

  // Event Listeners
  function setupEventListeners() {
    // Theme Toggle
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Course Selection
    courseSelect.addEventListener('change', (e) => {
      state.currentCourseId = e.target.value;
      state.currentSem = 1;
      renderSemTabs();
      renderSyllabusList();
    });

    // Semester Tabs
    semTabsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.sem-tab');
      if (btn) {
        state.currentSem = parseInt(btn.getAttribute('data-sem'), 10);
        renderSemTabs();
        renderSyllabusList();
      }
    });

    // Search Input
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      renderSyllabusList();
    });

    // Accordion Toggle for Unit Blocks
    syllabusContainer.addEventListener('click', (e) => {
      const header = e.target.closest('.unit-title-bar');
      if (header) {
        const box = header.nextElementSibling;
        if (box) {
          box.style.display = box.style.display === 'none' ? 'block' : 'none';
        }
      }
    });
  }

  // Run
  initApp();
});
