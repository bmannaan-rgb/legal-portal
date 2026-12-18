/**
 * quiz.js - Awareness Quiz engine (client-side).
 * - Renders one question at a time
 * - Progress bar, countdown timer, next/previous
 * - Saves results to sessionStorage and redirects to /quiz-result
 *
 * Data is injected by quiz.html as window.__QUIZ_DATA__.
 * No external APIs. Questions are general awareness basics.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'lap_quiz_result';

  // -------------------- Utilities --------------------
  function $(id) { return document.getElementById(id); }
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // -------------------- Quiz page --------------------
  function initQuizPage() {
    const root = $('quizApp');
    if (!root) return; // not on quiz page

    const data = window.__QUIZ_DATA__ || {};
    const allQuestions = Array.isArray(data.questions) ? data.questions : [];
    const categories = Array.isArray(data.categories) ? data.categories : [];
    let selectedCategory = data.selectedCategory || 'All';

    // Elements
    const setupPanel = $('quizSetup');
    const quizPanel = $('quizPanel');
    const categoryGrid = $('quizCategoryGrid');
    const startBtn = $('startQuizBtn');
    const questionCountEl = $('quizQuestionCount');
    const selectedCatLabel = $('selectedCategoryLabel');

    const qText = $('questionText');
    const qCategory = $('questionCategory');
    const qDifficulty = $('questionDifficulty');
    const optionsWrap = $('optionsWrap');
    const progressFill = $('progressFill');
    const progressText = $('progressText');
    const timerEl = $('timerValue');
    const timerBox = $('timerBox');
    const prevBtn = $('prevBtn');
    const nextBtn = $('nextBtn');
    const submitBtn = $('submitBtn');
    const qCounter = $('questionCounter');

    let questions = [];
    let current = 0;
    let answers = []; // selected option index per question, or null
    let timer = null;
    let timeLeft = 30;
    const TIME_PER_QUESTION = 30;

    function getQuestionsForCategory(cat) {
      if (!cat || cat === 'All') return allQuestions.slice();
      return allQuestions.filter(q => q.category === cat);
    }

    function updateSetupUI() {
      questions = getQuestionsForCategory(selectedCategory);
      if (questionCountEl) questionCountEl.textContent = String(questions.length);
      if (selectedCatLabel) selectedCatLabel.textContent = selectedCategory === 'All' ? 'All categories' : selectedCategory;

      // highlight selected category card
      if (categoryGrid) {
        categoryGrid.querySelectorAll('[data-category]').forEach(card => {
          card.classList.toggle('selected', card.getAttribute('data-category') === selectedCategory);
        });
      }

      if (startBtn) startBtn.disabled = questions.length === 0;
    }

    function renderCategoryCards() {
      if (!categoryGrid) return;
      // Cards are server-rendered; just wire clicks
      categoryGrid.querySelectorAll('[data-category]').forEach(card => {
        card.addEventListener('click', function () {
          selectedCategory = card.getAttribute('data-category') || 'All';
          updateSetupUI();
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
        });
      });
    }

    function stopTimer() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function startTimer() {
      stopTimer();
      timeLeft = TIME_PER_QUESTION;
      renderTimer();
      timer = setInterval(function () {
        timeLeft -= 1;
        renderTimer();
        if (timeLeft <= 0) {
          stopTimer();
          // Auto-advance (or auto-submit on last)
          if (current < questions.length - 1) {
            current += 1;
            renderQuestion();
          } else {
            finishQuiz();
          }
        }
      }, 1000);
    }

    function renderTimer() {
      if (timerEl) timerEl.textContent = String(Math.max(0, timeLeft));
      if (timerBox) {
        timerBox.classList.toggle('warning', timeLeft <= 10 && timeLeft > 5);
        timerBox.classList.toggle('danger', timeLeft <= 5);
      }
    }

    function renderProgress() {
      const total = questions.length;
      const num = current + 1;
      const pct = total === 0 ? 0 : (num / total) * 100;
      if (progressFill) progressFill.style.width = pct + '%';
      if (progressText) progressText.textContent = 'Question ' + num + ' of ' + total;
      if (qCounter) qCounter.textContent = num + ' / ' + total;
    }

    function renderQuestion() {
      const q = questions[current];
      if (!q) return;
      if (qText) qText.textContent = q.question;
      if (qCategory) qCategory.textContent = q.category;
      if (qDifficulty) qDifficulty.textContent = q.difficulty || 'Beginner';

      // Options
      if (optionsWrap) {
        optionsWrap.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];
        (q.options || []).forEach(function (opt, idx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'quiz-option' + (answers[current] === idx ? ' selected' : '');
          btn.setAttribute('data-index', String(idx));
          btn.innerHTML =
            '<span class="quiz-option-letter">' + letters[idx] + '</span>' +
            '<span class="quiz-option-text">' + escapeHtml(opt) + '</span>';
          btn.addEventListener('click', function () {
            answers[current] = idx;
            optionsWrap.querySelectorAll('.quiz-option').forEach((el, i) => {
              el.classList.toggle('selected', i === idx);
            });
          });
          optionsWrap.appendChild(btn);
        });
      }

      // Nav buttons
      if (prevBtn) prevBtn.disabled = current === 0;
      const isLast = current === questions.length - 1;
      if (nextBtn) nextBtn.style.display = isLast ? 'none' : 'inline-flex';
      if (submitBtn) submitBtn.style.display = isLast ? 'inline-flex' : 'none';

      renderProgress();
      startTimer();
    }

    function startQuiz() {
      questions = getQuestionsForCategory(selectedCategory);
      if (!questions.length) {
        if (window.showToast) window.showToast('No questions available for this category.', 'warn');
        return;
      }
      // Shuffle lightly? No - keep deterministic for clarity; could shuffle.
      answers = new Array(questions.length).fill(null);
      current = 0;

      if (setupPanel) setupPanel.style.display = 'none';
      if (quizPanel) quizPanel.style.display = 'block';
      renderQuestion();
      // Scroll to quiz panel
      const top = quizPanel.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }

    function finishQuiz() {
      stopTimer();
      // Confirm if unanswered
      const unanswered = answers.filter(a => a === null).length;
      if (unanswered > 0) {
        const ok = window.confirm('You have ' + unanswered + ' unanswered question(s). Submit anyway?');
        if (!ok) { startTimer(); return; }
      }

      let score = 0;
      const review = questions.map(function (q, i) {
        const selected = answers[i];
        const correct = q.correctIndex;
        const isCorrect = selected === correct;
        if (isCorrect) score += 1;
        return {
          question: q.question,
          options: q.options,
          selected: selected,
          correctIndex: correct,
          isCorrect: isCorrect,
          explanation: q.explanation,
          category: q.category,
          difficulty: q.difficulty
        };
      });

      const total = questions.length;
      const percent = total === 0 ? 0 : Math.round((score / total) * 100);
      let badge = 'Beginner';
      if (percent >= 80) badge = 'Legal Expert';
      else if (percent >= 50) badge = 'Aware';

      const result = {
        score: score,
        total: total,
        percent: percent,
        badge: badge,
        category: selectedCategory,
        completedAt: new Date().toISOString(),
        review: review
      };

      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result));
      } catch (e) {
        // ignore storage errors
      }

      window.location.href = '/quiz-result';
    }

    // Wire controls
    renderCategoryCards();
    updateSetupUI();

    if (startBtn) startBtn.addEventListener('click', startQuiz);

    if (prevBtn) prevBtn.addEventListener('click', function () {
      if (current > 0) { current -= 1; renderQuestion(); }
    });

    if (nextBtn) nextBtn.addEventListener('click', function () {
      if (answers[current] === null) {
        // allow skipping but give a nudge
        const ok = window.confirm('You have not selected an answer. Skip this question?');
        if (!ok) return;
      }
      if (current < questions.length - 1) { current += 1; renderQuestion(); }
    });

    if (submitBtn) submitBtn.addEventListener('click', function () {
      finishQuiz();
    });

    // Allow restart from "change category"
    const changeCatBtn = $('changeCategoryBtn');
    if (changeCatBtn) changeCatBtn.addEventListener('click', function () {
      stopTimer();
      if (quizPanel) quizPanel.style.display = 'none';
      if (setupPanel) setupPanel.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // -------------------- Result page --------------------
  function initResultPage() {
    const root = $('quizResultApp');
    if (!root) return;

    let result = null;
    try {
      result = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null');
    } catch (e) { result = null; }

    const noResult = $('noResultState');
    const resultContent = $('resultContent');
    if (!result || !Array.isArray(result.review)) {
      if (noResult) noResult.style.display = 'block';
      if (resultContent) resultContent.style.display = 'none';
      return;
    }
    if (noResult) noResult.style.display = 'none';
    if (resultContent) resultContent.style.display = 'block';

    const scoreValue = $('scoreValue');
    const scoreLabel = $('scoreLabel');
    const scoreRing = $('scoreRing');
    const badgeEl = $('resultBadge');
    const messageEl = $('resultMessage');
    const correctEl = $('statCorrect');
    const wrongEl = $('statWrong');
    const totalEl = $('statTotal');
    const reviewList = $('reviewList');
    const categoryLabel = $('resultCategoryLabel');

    const total = result.total || 0;
    const score = result.score || 0;
    const percent = result.percent || 0;
    const wrong = total - score;

    if (scoreValue) scoreValue.textContent = percent + '%';
    if (scoreLabel) scoreLabel.textContent = score + ' / ' + total + ' correct';
    if (correctEl) correctEl.textContent = String(score);
    if (wrongEl) wrongEl.textContent = String(wrong);
    if (totalEl) totalEl.textContent = String(total);
    if (categoryLabel) categoryLabel.textContent = result.category && result.category !== 'All' ? result.category : 'All categories';

    // Ring
    if (scoreRing) {
      const deg = Math.round((percent / 100) * 360);
      scoreRing.style.background = 'conic-gradient(#C9A227 ' + deg + 'deg, #e6edf5 ' + deg + 'deg)';
    }

    // Badge and message
    const badge = result.badge || 'Beginner';
    if (badgeEl) {
      const icon = badge === 'Legal Expert' ? 'fa-award' : (badge === 'Aware' ? 'fa-star' : 'fa-seedling');
      badgeEl.innerHTML = '<i class="fa-solid ' + icon + '" aria-hidden="true"></i> ' + escapeHtml(badge);
    }
    if (messageEl) {
      let msg = '';
      if (percent >= 80) msg = 'Excellent work! You have a strong understanding of basic legal awareness topics. Keep learning and share reliable information with others.';
      else if (percent >= 50) msg = 'Good job! You know some important basics. Review the explanations below and explore the rights pages to strengthen your understanding.';
      else msg = 'A good start. Legal awareness grows step by step. Review the explanations below and read the related topics on this portal to learn more.';
      messageEl.textContent = msg;
    }

    // Review
    if (reviewList) {
      reviewList.innerHTML = '';
      result.review.forEach(function (item, idx) {
        const userAnswer = (item.selected !== null && item.selected !== undefined) ? item.options[item.selected] : 'Not answered';
        const correctAnswer = item.options[item.correctIndex];
        const div = document.createElement('div');
        div.className = 'review-item ' + (item.isCorrect ? 'correct' : 'wrong');

        let optionsHtml = '';
        (item.options || []).forEach(function (opt, i) {
          const isCorrect = i === item.correctIndex;
          const isUser = i === item.selected;
          let cls = 'option-review';
          if (isCorrect) cls += ' is-correct';
          if (isUser && !isCorrect) cls += ' is-wrong';
          if (isUser) cls += ' is-user';
          const marker = isCorrect ? '<i class="fa-solid fa-check" aria-hidden="true" style="color:#2f9e6a;"></i> ' : (isUser ? '<i class="fa-solid fa-xmark" aria-hidden="true" style="color:#c75b52;"></i> ' : '<i class="fa-regular fa-circle" aria-hidden="true" style="color:#9aa8b8;"></i> ');
          optionsHtml += '<div class="' + cls + '">' + marker + escapeHtml(opt) + (isUser ? ' <span style="color:#6b7c91; font-weight:500;">(your answer)</span>' : '') + (isCorrect ? ' <span style="color:#2f7a56; font-weight:600;">(correct)</span>' : '') + '</div>';
        });

        div.innerHTML =
          '<div class="review-q">' + (idx + 1) + '. ' + escapeHtml(item.question) + '</div>' +
          '<div class="review-a"><strong>Category:</strong> ' + escapeHtml(item.category || '') + ' &nbsp;|&nbsp; <strong>Difficulty:</strong> ' + escapeHtml(item.difficulty || '') + '</div>' +
          '<div style="margin-top:10px;">' + optionsHtml + '</div>' +
          '<div class="review-explanation"><strong>Explanation:</strong> ' + escapeHtml(item.explanation || '') + '</div>';
        reviewList.appendChild(div);
      });
    }

    // Retake button
    const retake = $('retakeBtn');
    if (retake) {
      retake.addEventListener('click', function () {
        const cat = result.category && result.category !== 'All' ? encodeURIComponent(result.category) : 'All';
        window.location.href = '/quiz?category=' + cat;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initQuizPage();
    initResultPage();
  });
})();
