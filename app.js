/**
 * AGC Syllabus Hub - Core Application Script
 * Amritsar Group of Colleges (IKGPTU)
 */

document.addEventListener('DOMContentLoaded', () => {

  // State Management
  let state = {
    currentCourseId: 'mca-2021',
    currentSem: 1,
    completedTopics: JSON.parse(localStorage.getItem('agc_completed_topics') || '{}'),
    bookmarks: JSON.parse(localStorage.getItem('agc_bookmarks') || '[]'),
    theme: localStorage.getItem('agc_theme') || 'dark',
    quiz: {
      subjectCode: null,
      currentQ: 0,
      score: 0,
      answered: false
    }
  };

  // DOM Elements
  const themeToggleBtn = document.getElementById('theme-toggle');
  const courseSelect = document.getElementById('course-select');
  const semTabsContainer = document.getElementById('sem-tabs');
  const subjectsContainer = document.getElementById('subjects-container');
  const semTitleEl = document.getElementById('sem-title');
  const semSubEl = document.getElementById('sem-sub');
  const statSubjCountEl = document.getElementById('stat-subj-count');
  const statProgressPctEl = document.getElementById('stat-progress-pct');
  const navItems = document.querySelectorAll('.nav-item');
  const viewSections = document.querySelectorAll('.view-section');
  
  // Modal Elements
  const syllabusModal = document.getElementById('syllabus-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalSubjName = document.getElementById('modal-subj-name');
  const modalSubjCode = document.getElementById('modal-subj-code');
  const modalDrawerBody = document.getElementById('modal-drawer-body');

  // Search & Quiz Elements
  const globalSearchInput = document.getElementById('global-search-input');
  const searchResultsContainer = document.getElementById('search-results-container');
  const quizSubjectSelect = document.getElementById('quiz-subject-select');
  const quizCardContainer = document.getElementById('quiz-card-container');
  const bookmarksContainer = document.getElementById('bookmarks-container');
  const progressBreakdownContainer = document.getElementById('progress-breakdown-container');
  const overallProgressPctEl = document.getElementById('overall-progress-pct');

  // Initialize App
  function initApp() {
    applyTheme(state.theme);
    populateCourseSelect();
    renderSemTabs();
    renderSyllabusView();
    setupEventListeners();
    updateOverallProgress();
  }

  // Theme Toggle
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

  // Render Semester Tabs
  function renderSemTabs() {
    const course = getCurrentCourse();
    if (!course) return;

    semTabsContainer.innerHTML = course.semesters.map(sem => `
      <button class="sem-tab ${sem.sem === state.currentSem ? 'active' : ''}" data-sem="${sem.sem}">
        Sem ${sem.sem}
        <span class="badge">${sem.subjects.length} Subj</span>
      </button>
    `).join('');
  }

  // Helper getters
  function getCurrentCourse() {
    return SYLLABUS_DATA.courses.find(c => c.id === state.currentCourseId);
  }

  function getCurrentSemObj() {
    const course = getCurrentCourse();
    return course ? course.semesters.find(s => s.sem === state.currentSem) : null;
  }

  // Render Main Syllabus View
  function renderSyllabusView() {
    const semObj = getCurrentSemObj();
    if (!semObj) return;

    // Update Header Card
    semTitleEl.textContent = `${semObj.title} - ${getCurrentCourse().shortName}`;
    semSubEl.textContent = `Total Credits: ${semObj.totalCredits} • Total Marks: ${semObj.totalMarks}`;
    statSubjCountEl.textContent = semObj.subjects.length;

    // Calculate Semester Completion Pct
    const progress = calculateSemProgress(semObj);
    statProgressPctEl.textContent = `${progress}%`;

    // Render Subject Cards
    subjectsContainer.innerHTML = semObj.subjects.map(subj => {
      const isBookmarked = state.bookmarks.includes(subj.code);
      const subjProgress = calculateSubjectProgress(subj);
      const bridgeClass = subj.isBridge ? 'bridge-card' : '';

      return `
        <div class="subject-card ${bridgeClass}">
          <div class="subj-header">
            <div class="subj-code-wrap">
              <span class="subj-code">${subj.code}</span>
              <span class="subj-tag">${subj.type}</span>
            </div>
            <div class="subj-actions">
              <button class="btn-bookmark ${isBookmarked ? 'bookmarked' : ''}" data-code="${subj.code}" title="Bookmark Subject">
                <i class="${isBookmarked ? 'ri-bookmark-fill' : 'ri-bookmark-line'}"></i>
              </button>
            </div>
          </div>

          <h3 class="subj-title">${subj.name}</h3>

          <div class="subj-meta">
            <div class="meta-item"><i class="ri-award-line"></i> ${subj.credits} Credits</div>
            <div class="meta-item"><i class="ri-time-line"></i> ${subj.hours || 40} Hrs</div>
            <div class="meta-item"><i class="ri-bar-chart-box-line"></i> Max: ${subj.totalMarks}</div>
          </div>

          <div class="completion-bar-wrap">
            <div class="completion-bar" style="width: ${subjProgress}%;"></div>
          </div>

          <div class="subj-card-footer">
            <span class="progress-text">${subjProgress}% Complete</span>
            <button class="btn-view-syllabus" data-code="${subj.code}">
              View Syllabus <i class="ri-arrow-right-s-line"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // Progress Calculations
  function calculateSubjectProgress(subj) {
    if (!subj.units || subj.units.length === 0) return 0;
    let totalTopics = 0;
    let completedCount = 0;

    subj.units.forEach((unit, uIdx) => {
      unit.topics.forEach((topic, tIdx) => {
        totalTopics++;
        const topicKey = `${subj.code}_U${uIdx}_T${tIdx}`;
        if (state.completedTopics[topicKey]) {
          completedCount++;
        }
      });
    });

    return totalTopics === 0 ? 0 : Math.round((completedCount / totalTopics) * 100);
  }

  function calculateSemProgress(semObj) {
    if (!semObj.subjects || semObj.subjects.length === 0) return 0;
    let total = 0;
    semObj.subjects.forEach(subj => {
      total += calculateSubjectProgress(subj);
    });
    return Math.round(total / semObj.subjects.length);
  }

  function updateOverallProgress() {
    const course = getCurrentCourse();
    if (!course) return;

    let semProgressSum = 0;
    course.semesters.forEach(sem => {
      semProgressSum += calculateSemProgress(sem);
    });
    const overall = Math.round(semProgressSum / course.semesters.length);
    overallProgressPctEl.textContent = `${overall}%`;
  }

  // Modal Syllabus Drawer
  function openSubjectModal(subjectCode) {
    let targetSubj = null;
    SYLLABUS_DATA.courses.forEach(c => {
      c.semesters.forEach(s => {
        const found = s.subjects.find(sub => sub.code === subjectCode);
        if (found) targetSubj = found;
      });
    });

    if (!targetSubj) return;

    modalSubjName.textContent = targetSubj.name;
    modalSubjCode.textContent = `${targetSubj.code} • ${targetSubj.type}`;

    let bodyHtml = `
      <div style="margin-bottom: 20px;">
        <table class="marks-table">
          <thead>
            <tr>
              <th>Credits</th>
              <th>Contact Hrs</th>
              <th>Internal</th>
              <th>External</th>
              <th>Total Marks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${targetSubj.credits}</td>
              <td>${targetSubj.hours || '--'}</td>
              <td>${targetSubj.internalMarks}</td>
              <td>${targetSubj.externalMarks}</td>
              <td>${targetSubj.totalMarks}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    // Course Outcomes
    if (targetSubj.outcomes && targetSubj.outcomes.length > 0) {
      bodyHtml += `
        <div class="info-section-title">Course Outcomes (COs)</div>
        <ul class="outcomes-list" style="margin-bottom: 20px;">
          ${targetSubj.outcomes.map((co, i) => `
            <li><i class="ri-checkbox-circle-fill" style="color: var(--success);"></i> <strong>CO${i+1}:</strong> ${co}</li>
          `).join('')}
        </ul>
      `;
    }

    // Units Breakdown
    if (targetSubj.units && targetSubj.units.length > 0) {
      bodyHtml += `<div class="info-section-title">Syllabus Units & Topics</div>`;

      bodyHtml += targetSubj.units.map((unit, uIdx) => `
        <div class="unit-card">
          <div class="unit-header">
            <div class="unit-header-info">
              <span class="unit-num-badge">${unit.unitNumber}</span>
              <span class="unit-title">${unit.title}</span>
            </div>
            <i class="ri-arrow-down-s-line" style="color: var(--text-muted);"></i>
          </div>
          <div class="unit-topics-list">
            ${unit.topics.map((topic, tIdx) => {
              const topicKey = `${targetSubj.code}_U${uIdx}_T${tIdx}`;
              const isChecked = state.completedTopics[topicKey] ? 'checked' : '';
              return `
                <div class="topic-item">
                  <input type="checkbox" class="topic-checkbox" data-key="${topicKey}" data-code="${targetSubj.code}" ${isChecked}>
                  <span>${topic}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');
    }

    // Practical Lab Experiments (If Lab Course)
    if (targetSubj.labExperiments && targetSubj.labExperiments.length > 0) {
      bodyHtml += `
        <div class="info-section-title">Practical Lab Experiments</div>
        <div class="unit-card open" style="padding: 14px;">
          <ol style="padding-left: 20px; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">
            ${targetSubj.labExperiments.map(exp => `<li style="margin-bottom: 6px;">${exp}</li>`).join('')}
          </ol>
        </div>
      `;
    }

    // Recommended Textbooks
    if (targetSubj.textbooks && targetSubj.textbooks.length > 0) {
      bodyHtml += `
        <div class="info-section-title">Recommended Textbooks</div>
        <ul class="books-list" style="margin-bottom: 20px;">
          ${targetSubj.textbooks.map(book => `
            <li><i class="ri-book-read-line" style="color: var(--accent);"></i> ${book}</li>
          `).join('')}
        </ul>
      `;
    }

    // Launch Quiz Button (if subject has quizzes)
    if (targetSubj.quizzes && targetSubj.quizzes.length > 0) {
      bodyHtml += `
        <button class="btn-view-syllabus" id="modal-launch-quiz" data-code="${targetSubj.code}" style="width: 100%; justify-content: center; padding: 12px; margin-top: 10px;">
          <i class="ri-questionnaire-line"></i> Practice Quiz for this Subject
        </button>
      `;
    }

    modalDrawerBody.innerHTML = bodyHtml;
    syllabusModal.classList.add('active');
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
      renderSyllabusView();
      updateOverallProgress();
    });

    // Semester Tabs Switching
    semTabsContainer.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.sem-tab');
      if (tabBtn) {
        state.currentSem = parseInt(tabBtn.getAttribute('data-sem'), 10);
        renderSemTabs();
        renderSyllabusView();
      }
    });

    // View Syllabus / Bookmark Action Click Handling
    subjectsContainer.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('.btn-view-syllabus');
      if (viewBtn) {
        const code = viewBtn.getAttribute('data-code');
        openSubjectModal(code);
        return;
      }

      const bookmarkBtn = e.target.closest('.btn-bookmark');
      if (bookmarkBtn) {
        const code = bookmarkBtn.getAttribute('data-code');
        toggleBookmark(code);
        renderSyllabusView();
        return;
      }
    });

    // Modal Close
    modalCloseBtn.addEventListener('click', () => {
      syllabusModal.classList.remove('active');
    });

    syllabusModal.addEventListener('click', (e) => {
      if (e.target === syllabusModal) {
        syllabusModal.classList.remove('active');
      }
    });

    // Unit Accordion Toggle & Topic Checkboxes inside Modal Drawer
    modalDrawerBody.addEventListener('click', (e) => {
      const unitHeader = e.target.closest('.unit-header');
      if (unitHeader) {
        const unitCard = unitHeader.closest('.unit-card');
        unitCard.classList.toggle('open');
        return;
      }

      const quizBtn = e.target.closest('#modal-launch-quiz');
      if (quizBtn) {
        const code = quizBtn.getAttribute('data-code');
        syllabusModal.classList.remove('active');
        switchView('quiz-view');
        startQuiz(code);
        return;
      }
    });

    modalDrawerBody.addEventListener('change', (e) => {
      if (e.target.classList.contains('topic-checkbox')) {
        const key = e.target.getAttribute('data-key');
        const code = e.target.getAttribute('data-code');

        if (e.target.checked) {
          state.completedTopics[key] = true;
        } else {
          delete state.completedTopics[key];
        }

        localStorage.setItem('agc_completed_topics', JSON.stringify(state.completedTopics));
        renderSyllabusView();
        updateOverallProgress();
      }
    });

    // Bottom Navigation Bar Switching
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetViewId = item.getAttribute('data-target');
        switchView(targetViewId);
      });
    });

    // Global Search Input
    globalSearchInput.addEventListener('input', (e) => {
      handleGlobalSearch(e.target.value.trim());
    });

    // Quiz Subject Select
    quizSubjectSelect.addEventListener('change', (e) => {
      startQuiz(e.target.value);
    });
  }

  // View Switcher
  function switchView(targetViewId) {
    navItems.forEach(nav => nav.classList.remove('active'));
    viewSections.forEach(sec => sec.classList.remove('active'));

    const targetNav = document.querySelector(`.nav-item[data-target="${targetViewId}"]`);
    const targetSec = document.getElementById(targetViewId);

    if (targetNav) targetNav.classList.add('active');
    if (targetSec) targetSec.classList.add('active');

    // Trigger render logic based on view
    if (targetViewId === 'progress-view') {
      renderProgressView();
    } else if (targetViewId === 'bookmarks-view') {
      renderBookmarksView();
    } else if (targetViewId === 'quiz-view') {
      populateQuizSubjectsSelect();
      if (!state.quiz.subjectCode && quizSubjectSelect.value) {
        startQuiz(quizSubjectSelect.value);
      }
    }
  }

  // Bookmark Toggle
  function toggleBookmark(subjectCode) {
    const idx = state.bookmarks.indexOf(subjectCode);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
    } else {
      state.bookmarks.push(subjectCode);
    }
    localStorage.setItem('agc_bookmarks', JSON.stringify(state.bookmarks));
  }

  // Render Bookmarks View
  function renderBookmarksView() {
    if (state.bookmarks.length === 0) {
      bookmarksContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 10px;">
          <i class="ri-bookmark-3-line" style="font-size: 2.5rem; display: block; margin-bottom: 10px;"></i>
          No bookmarked subjects yet. Tap the bookmark icon on any subject card to save it here.
        </div>
      `;
      return;
    }

    const allSubjects = [];
    SYLLABUS_DATA.courses.forEach(c => {
      c.semesters.forEach(s => {
        s.subjects.forEach(sub => {
          if (state.bookmarks.includes(sub.code)) {
            allSubjects.push(sub);
          }
        });
      });
    });

    bookmarksContainer.innerHTML = allSubjects.map(subj => `
      <div class="subject-card">
        <div class="subj-header">
          <span class="subj-code">${subj.code}</span>
          <button class="btn-bookmark bookmarked" data-code="${subj.code}">
            <i class="ri-bookmark-fill"></i>
          </button>
        </div>
        <h3 class="subj-title">${subj.name}</h3>
        <div class="subj-card-footer">
          <span class="progress-text">${subj.type}</span>
          <button class="btn-view-syllabus" data-code="${subj.code}">View Syllabus</button>
        </div>
      </div>
    `).join('');
  }

  // Global Search Handler
  function handleGlobalSearch(query) {
    if (!query) {
      searchResultsContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 10px;">
          <i class="ri-search-2-line" style="font-size: 2.5rem; display: block; margin-bottom: 10px;"></i>
          Type keywords above to search across all courses and semesters.
        </div>
      `;
      return;
    }

    const lowerQ = query.toLowerCase();
    const matches = [];

    SYLLABUS_DATA.courses.forEach(c => {
      c.semesters.forEach(s => {
        s.subjects.forEach(sub => {
          const matchName = sub.name.toLowerCase().includes(lowerQ);
          const matchCode = sub.code.toLowerCase().includes(lowerQ);
          let matchTopic = false;

          if (sub.units) {
            sub.units.forEach(u => {
              u.topics.forEach(t => {
                if (t.toLowerCase().includes(lowerQ)) matchTopic = true;
              });
            });
          }

          if (matchName || matchCode || matchTopic) {
            matches.push({ subj: sub, courseName: c.shortName, sem: s.sem });
          }
        });
      });
    });

    if (matches.length === 0) {
      searchResultsContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 10px;">
          No matching subjects or topics found for "${query}".
        </div>
      `;
      return;
    }

    searchResultsContainer.innerHTML = matches.map(item => `
      <div class="subject-card">
        <div class="subj-header">
          <span class="subj-code">${item.subj.code}</span>
          <span class="subj-tag">${item.courseName} Sem ${item.sem}</span>
        </div>
        <h3 class="subj-title">${item.subj.name}</h3>
        <div class="subj-card-footer">
          <span class="progress-text">${item.subj.credits} Credits</span>
          <button class="btn-view-syllabus" data-code="${item.subj.code}">View Details</button>
        </div>
      </div>
    `).join('');
  }

  // Render Progress View
  function renderProgressView() {
    const course = getCurrentCourse();
    if (!course) return;

    progressBreakdownContainer.innerHTML = course.semesters.map(sem => {
      const semProg = calculateSemProgress(sem);
      return `
        <div class="subject-card">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <h4 style="font-weight: 800; font-size: 1rem;">${sem.title}</h4>
            <span style="font-weight: 800; color: var(--primary);">${semProg}%</span>
          </div>
          <div class="completion-bar-wrap" style="height: 8px;">
            <div class="completion-bar" style="width: ${semProg}%;"></div>
          </div>
          <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 8px;">
            ${sem.subjects.length} subjects in total
          </div>
        </div>
      `;
    }).join('');
  }

  // Quiz Engine
  function populateQuizSubjectsSelect() {
    const quizSubjs = [];
    SYLLABUS_DATA.courses.forEach(c => {
      c.semesters.forEach(s => {
        s.subjects.forEach(sub => {
          if (sub.quizzes && sub.quizzes.length > 0) {
            quizSubjs.push(sub);
          }
        });
      });
    });

    quizSubjectSelect.innerHTML = quizSubjs.map(sub => `
      <option value="${sub.code}">${sub.name} (${sub.code})</option>
    `).join('');
  }

  function startQuiz(subjectCode) {
    let targetSubj = null;
    SYLLABUS_DATA.courses.forEach(c => {
      c.semesters.forEach(s => {
        const found = s.subjects.find(sub => sub.code === subjectCode);
        if (found && found.quizzes && found.quizzes.length > 0) {
          targetSubj = found;
        }
      });
    });

    if (!targetSubj) return;

    state.quiz = {
      subjectCode: targetSubj.code,
      quizzes: targetSubj.quizzes,
      currentQ: 0,
      score: 0,
      answered: false
    };

    quizSubjectSelect.value = targetSubj.code;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const qState = state.quiz;
    if (!qState.quizzes || qState.currentQ >= qState.quizzes.length) {
      // Quiz Finished Card
      quizCardContainer.innerHTML = `
        <div class="quiz-container" style="text-align: center; padding: 30px;">
          <i class="ri-trophy-line" style="font-size: 3rem; color: var(--warning); display: block; margin-bottom: 10px;"></i>
          <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 8px;">Quiz Completed!</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 20px;">
            You scored <strong>${qState.score}</strong> out of <strong>${qState.quizzes.length}</strong>!
          </p>
          <button class="btn-view-syllabus" id="retry-quiz-btn" style="margin: 0 auto;">
            Retry Quiz
          </button>
        </div>
      `;

      document.getElementById('retry-quiz-btn').addEventListener('click', () => {
        startQuiz(qState.subjectCode);
      });
      return;
    }

    const currentQuestionObj = qState.quizzes[qState.currentQ];

    quizCardContainer.innerHTML = `
      <div class="quiz-container">
        <div class="quiz-q-num">Question ${qState.currentQ + 1} of ${qState.quizzes.length}</div>
        <div class="quiz-question">${currentQuestionObj.question}</div>
        <div class="quiz-options">
          ${currentQuestionObj.options.map((opt, idx) => `
            <button class="quiz-opt-btn" data-idx="${idx}">${opt}</button>
          `).join('')}
        </div>
      </div>
    `;

    // Attach Option Click handlers
    const optBtns = quizCardContainer.querySelectorAll('.quiz-opt-btn');
    optBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (qState.answered) return;
        qState.answered = true;
        const selectedIdx = parseInt(btn.getAttribute('data-idx'), 10);
        const correctIdx = currentQuestionObj.answer;

        if (selectedIdx === correctIdx) {
          btn.classList.add('selected-correct');
          qState.score++;
        } else {
          btn.classList.add('selected-wrong');
          optBtns[correctIdx].classList.add('selected-correct');
        }

        setTimeout(() => {
          qState.currentQ++;
          qState.answered = false;
          renderQuizQuestion();
        }, 1400);
      });
    });
  }

  // Start App
  initApp();
});
