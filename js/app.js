/* ─── localStorage Wrapper ─── */

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    return false;
  }
}

function loadFromStorage(key, fallback) {
  try {
    var d = localStorage.getItem(key);
    return d ? JSON.parse(d) : fallback;
  } catch (e) {
    return fallback;
  }
}

/* ─── Helpers ─── */

function getTotalQuestions(assessment) {
  var total = 0;
  for (var ci = 0; ci < assessment.categories.length; ci++) {
    total += assessment.categories[ci].questions.length;
  }
  return total;
}

function getAnsweredCount(ratings) {
  var count = 0;
  for (var key in ratings) {
    if (ratings.hasOwnProperty(key) && ratings[key] > 0) {
      count++;
    }
  }
  return count;
}

function getCategoryScore(assessment, categoryId, ratings) {
  var cat = null;
  for (var ci = 0; ci < assessment.categories.length; ci++) {
    if (assessment.categories[ci].id === categoryId) {
      cat = assessment.categories[ci];
      break;
    }
  }
  if (!cat) return { sum: 0, count: 0, max: 0 };

  var sum = 0;
  var count = 0;
  for (var qi = 0; qi < cat.questions.length; qi++) {
    var q = cat.questions[qi];
    if (ratings[q.id]) {
      sum += ratings[q.id];
      count++;
    }
  }
  var max = cat.questions.length * assessment.maxPerQuestion;
  return { sum: sum, count: count, max: max };
}

function calculateTotal(assessment, ratings) {
  var total = 0;
  var catScores = [];
  for (var ci = 0; ci < assessment.categories.length; ci++) {
    var cat = assessment.categories[ci];
    var score = getCategoryScore(assessment, cat.id, ratings);
    var pct = score.max > 0 ? (score.sum / score.max) * 100 : 0;
    total += pct * cat.weight;
    catScores.push({ id: cat.id, pct: pct, sum: score.sum, max: score.max });
  }
  return { total: total, catScores: catScores };
}

function getGrade(assessment, total) {
  var sorted = assessment.gradeBands.slice().sort(function (a, b) {
    return b.min - a.min;
  });
  for (var gi = 0; gi < sorted.length; gi++) {
    if (total >= sorted[gi].min) {
      return sorted[gi];
    }
  }
  return sorted[sorted.length - 1];
}

/* ─── Catalog Mode ─── */

function renderCatalog() {
  var grid = document.getElementById('cardsGrid');
  if (!grid) return;

  var keys = Object.keys(ASSESSMENTS);

  function renderCards(filter) {
    grid.innerHTML = '';
    var hasResults = false;

    for (var ki = 0; ki < keys.length; ki++) {
      var assessment = ASSESSMENTS[keys[ki]];
      if (filter) {
        var match = assessment.title.toLowerCase().indexOf(filter.toLowerCase()) !== -1;
        if (!match) continue;
      }
      hasResults = true;

      var totalQ = getTotalQuestions(assessment);
      var catCount = assessment.categories.length;

      var card = document.createElement('div');
      card.className = 'catalog-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      var iconEl = document.createElement('div');
      iconEl.className = 'card-icon';
      iconEl.textContent = assessment.icon;
      card.appendChild(iconEl);

      var titleEl = document.createElement('div');
      titleEl.className = 'card-title';
      titleEl.textContent = assessment.title;
      card.appendChild(titleEl);

      var subEl = document.createElement('div');
      subEl.className = 'card-subtitle';
      subEl.textContent = assessment.subtitle;
      card.appendChild(subEl);

      var metaEl = document.createElement('div');
      metaEl.className = 'card-meta';
      metaEl.textContent = totalQ + ' questions · ' + catCount + ' categories';
      card.appendChild(metaEl);

      var btn = document.createElement('button');
      btn.className = 'card-btn';
      btn.textContent = 'Take Test →';
      card.appendChild(btn);

      card.addEventListener('click', function (id) {
        return function () {
          var target = ASSESSMENTS[id].standalone || 'assessment.html?id=' + id;
          window.location.href = target;
        };
      }(keys[ki]));

      grid.appendChild(card);
    }

    if (!hasResults) {
      var empty = document.createElement('div');
      empty.className = 'empty-search';
      empty.textContent = '🔍 No tests found';
      grid.appendChild(empty);
    }
  }

  renderCards('');

  var searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderCards(searchInput.value.trim());
    });
  }
}

/* ─── Assessment Mode ─── */

function initAssessment() {
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');

  if (!id || !ASSESSMENTS[id]) {
    showAssessmentError();
    return;
  }

  var assessment = ASSESSMENTS[id];
  var storageKey = 'assessment_' + id;
  var totalQ = getTotalQuestions(assessment);

  document.title = assessment.title + ' — Self-Assessment';

  /* Update stat-sub text with real total */
  var answeredSub = document.querySelector('.stat-card:first-child .stat-sub');
  if (answeredSub) {
    answeredSub.textContent = '/ ' + totalQ + ' questions';
  }

  document.getElementById('progressText').textContent = '0/' + totalQ;

  renderAssessmentHeader(assessment);

  var footer = document.getElementById('assessmentFooter');
  if (footer && assessment.footer) {
    var fp = document.createElement('p');
    fp.textContent = assessment.footer;
    footer.appendChild(fp);
  }

  var ratings = loadFromStorage(storageKey, {});

  renderCategories(assessment, ratings, storageKey);
  updateUI(assessment, ratings, storageKey);

  /* Reset buttons */
  function doReset() {
    try { localStorage.removeItem(storageKey); } catch (e) {}
    var allBtns = document.querySelectorAll('.rating-btn');
    for (var bi = 0; bi < allBtns.length; bi++) {
      allBtns[bi].className = 'rating-btn';
    }
    var emptyRatings = {};
    updateUI(assessment, emptyRatings, storageKey);
  }

  var resetBtn = document.getElementById('resetBtn');
  var resetBtn2 = document.getElementById('resetBtn2');
  if (resetBtn) resetBtn.addEventListener('click', doReset);
  if (resetBtn2) resetBtn2.addEventListener('click', doReset);
}

function showAssessmentError() {
  document.title = 'Test not found — Self-Assessment';

  var container = document.querySelector('.container');
  if (!container) return;

  /* Hide normal content */
  var toHide = container.querySelectorAll('.back-link, #assessmentHeader, #statsBar, .progress-container, #categoriesContainer, #resultsSection, #actionButtons, #assessmentFooter');
  for (var hi = 0; hi < toHide.length; hi++) {
    toHide[hi].style.display = 'none';
  }

  var err = document.createElement('div');
  err.className = 'error-section';

  var icon = document.createElement('div');
  icon.className = 'error-icon';
  icon.textContent = '🔍';
  err.appendChild(icon);

  var title = document.createElement('div');
  title.className = 'error-title';
  title.textContent = 'Test not found';
  err.appendChild(title);

  var desc = document.createElement('div');
  desc.className = 'error-desc';
  desc.textContent = 'No test found with this identifier.';
  err.appendChild(desc);

  var link = document.createElement('a');
  link.className = 'error-link';
  link.href = 'index.html';
  link.textContent = '← Back to home';
  err.appendChild(link);

  container.appendChild(err);
}

function renderAssessmentHeader(assessment) {
  var header = document.getElementById('assessmentHeader');
  if (!header) return;

  var iconEl = document.createElement('div');
  iconEl.className = 'header-icon';
  iconEl.textContent = assessment.icon;
  header.appendChild(iconEl);

  var h1 = document.createElement('h1');
  h1.textContent = assessment.title;
  header.appendChild(h1);

  var sub = document.createElement('div');
  sub.className = 'header-subtitle';
  sub.textContent = assessment.description;
  header.appendChild(sub);

  if (assessment.subtitle) {
    var sub2 = document.createElement('div');
    sub2.className = 'header-footer';
    sub2.textContent = assessment.subtitle;
    header.appendChild(sub2);
  }
}

function renderCategories(assessment, ratings, storageKey) {
  var container = document.getElementById('categoriesContainer');
  if (!container) return;

  container.innerHTML = '';
  var isMobile = window.innerWidth < 640;

  for (var ci = 0; ci < assessment.categories.length; ci++) {
    var cat = assessment.categories[ci];
    var sec = document.createElement('div');
    sec.className = 'category-section';

    /* Header */
    var header = document.createElement('div');
    header.className = 'category-header';

    var iconWrap = document.createElement('div');
    iconWrap.className = 'cat-icon';
    iconWrap.textContent = cat.icon;
    header.appendChild(iconWrap);

    var info = document.createElement('div');
    info.className = 'cat-info';

    var name = document.createElement('div');
    name.className = 'cat-name';
    name.textContent = cat.name;
    info.appendChild(name);

    var weight = document.createElement('div');
    weight.className = 'cat-weight';
    weight.textContent = 'Weight: ' + (cat.weight * 100) + '%';
    info.appendChild(weight);

    header.appendChild(info);

    var scoreEl = document.createElement('div');
    scoreEl.className = 'cat-score';
    scoreEl.id = 'catScore_' + cat.id;
    scoreEl.textContent = '—';
    header.appendChild(scoreEl);

    var chevron = document.createElement('span');
    chevron.className = 'cat-chevron';
    chevron.textContent = '▼';
    header.appendChild(chevron);

    sec.appendChild(header);

    /* Body */
    var body = document.createElement('div');
    body.className = 'category-body';
    body.id = 'catBody_' + cat.id;

    var openDefault = isMobile || ci === 0;
    if (!openDefault) {
      body.style.display = 'none';
    } else {
      chevron.classList.add('open');
    }

    /* Questions */
    for (var qi = 0; qi < cat.questions.length; qi++) {
      var q = cat.questions[qi];
      var qItem = document.createElement('div');
      qItem.className = 'question-item';

      var qHeader = document.createElement('div');
      qHeader.className = 'question-header';

      var badge = document.createElement('div');
      badge.className = 'question-badge';
      badge.textContent = q.id;
      qHeader.appendChild(badge);

      var qText = document.createElement('div');
      qText.className = 'question-text';
      qText.textContent = q.text;
      qHeader.appendChild(qText);

      qItem.appendChild(qHeader);

      /* Rating buttons */
      var ratingGroup = document.createElement('div');
      ratingGroup.className = 'rating-group';

      var leftLabel = document.createElement('span');
      leftLabel.className = 'rating-label rating-label-left';
      leftLabel.textContent = '❌ (never)';
      ratingGroup.appendChild(leftLabel);

      var btnWrap = document.createElement('div');
      btnWrap.className = 'rating-buttons';

      for (var ri = 1; ri <= assessment.maxPerQuestion; ri++) {
        var btn = document.createElement('button');
        btn.className = 'rating-btn';
        btn.textContent = ri;
        btn.dataset.value = ri;

        if (ratings[q.id] === ri) {
          btn.classList.add('selected-' + ri);
        }

        btn.addEventListener('click', (function (assessId, qId, val) {
          return function () {
            setRating(assessId, qId, val);
          };
        })(storageKey, q.id, ri));

        btnWrap.appendChild(btn);
      }

      ratingGroup.appendChild(btnWrap);

      var rightLabel = document.createElement('span');
      rightLabel.className = 'rating-label rating-label-right';
      rightLabel.textContent = '✅ (always)';
      ratingGroup.appendChild(rightLabel);

      qItem.appendChild(ratingGroup);
      body.appendChild(qItem);
    }

    sec.appendChild(body);
    container.appendChild(sec);

    /* Toggle on header click */
    header.addEventListener('click', (function (bodyEl, chevEl) {
      return function () {
        if (bodyEl.style.display === 'none') {
          bodyEl.style.display = '';
          chevEl.classList.add('open');
        } else {
          bodyEl.style.display = 'none';
          chevEl.classList.remove('open');
        }
      };
    })(body, chevron));
  }
}

function setRating(storageKey, questionId, value) {
  var ratings = loadFromStorage(storageKey, {});
  ratings[questionId] = value;
  saveToStorage(storageKey, ratings);

  var freshRatings = loadFromStorage(storageKey, {});
  var qItems = document.querySelectorAll('.question-item');
  for (var qi = 0; qi < qItems.length; qi++) {
    var item = qItems[qi];
    var badgeEl = item.querySelector('.question-badge');
    if (!badgeEl) continue;
    var qId = badgeEl.textContent;
    var btnsInItem = item.querySelectorAll('.rating-btn');
    for (var bj = 0; bj < btnsInItem.length; bj++) {
      var b = btnsInItem[bj];
      var val = parseInt(b.textContent, 10);
      b.className = 'rating-btn';
      if (freshRatings[qId] === val) {
        b.classList.add('selected-' + val);
      }
    }
  }

  var assessId = storageKey.replace('assessment_', '');
  var assessment = ASSESSMENTS[assessId];
  if (assessment) {
    updateUI(assessment, freshRatings, storageKey);
  }
}

function updateUI(assessment, ratings, storageKey) {
  var totalQ = getTotalQuestions(assessment);
  var answered = getAnsweredCount(ratings);
  var total = calculateTotal(assessment, ratings);
  var grade = getGrade(assessment, total.total);

  /* Answered count */
  var answeredEl = document.getElementById('answeredCount');
  if (answeredEl) answeredEl.textContent = answered;

  /* Total score */
  var scoreEl = document.getElementById('totalScore');
  if (scoreEl) {
    if (answered > 0) {
      scoreEl.textContent = Math.round(total.total);
    } else {
      scoreEl.textContent = '—';
    }
  }

  /* Grade */
  var gradeEl = document.getElementById('gradeDisplay');
  var gradeSub = document.getElementById('gradeSub');
  if (gradeEl) {
    if (answered === totalQ) {
      gradeEl.textContent = grade.grade;
      gradeEl.style.color = grade.color;
    } else {
      gradeEl.textContent = '—';
      gradeEl.style.color = '';
    }
  }
  if (gradeSub) {
    if (answered === totalQ) {
      gradeSub.textContent = 'Completed';
    } else {
      gradeSub.textContent = 'Complete the test';
    }
  }

  /* Probability */
  var probEl = document.getElementById('probDisplay');
  if (probEl) {
    if (answered === totalQ) {
      probEl.textContent = grade.prob;
    } else {
      probEl.textContent = '—';
    }
  }

  /* Progress bar */
  var progressText = document.getElementById('progressText');
  var progressFill = document.getElementById('progressFill');
  if (progressText) progressText.textContent = answered + '/' + totalQ;
  if (progressFill) {
    var pct = totalQ > 0 ? (answered / totalQ) * 100 : 0;
    progressFill.style.width = pct + '%';
  }

  /* Category scores */
  for (var ci = 0; ci < assessment.categories.length; ci++) {
    var cat = assessment.categories[ci];
    var score = getCategoryScore(assessment, cat.id, ratings);
    var catScoreEl = document.getElementById('catScore_' + cat.id);
    if (catScoreEl) {
      if (score.count > 0) {
        catScoreEl.textContent = score.sum + '/' + score.max;
        catScoreEl.style.color = '';
      } else {
        catScoreEl.textContent = '—';
        catScoreEl.style.color = '';
      }
    }
  }

  /* Results section */
  var resultsSection = document.getElementById('resultsSection');
  if (resultsSection) {
    if (answered === totalQ) {
      resultsSection.style.display = '';
      renderResults(assessment, ratings, grade, total);
    } else {
      resultsSection.style.display = 'none';
    }
  }

  /* Partial results */
  var partialEl = document.getElementById('partialResults');
  if (partialEl) {
    if (answered > 0 && answered < totalQ) {
      partialEl.style.display = 'flex';
      var pGrade = document.getElementById('partialGrade');
      var pScore = document.getElementById('partialScore');
      var pLabel = document.getElementById('partialLabel');
      if (pScore) pScore.textContent = Math.round(total.total);
      if (pGrade) { pGrade.textContent = grade.grade; pGrade.style.color = grade.color; }
      if (pLabel) pLabel.textContent = answered + '/' + totalQ + ' answered · estimated';
    } else {
      partialEl.style.display = 'none';
    }
  }
}

function renderResults(assessment, ratings, grade, total) {
  var finalGrade = document.getElementById('finalGrade');
  var finalLabel = document.getElementById('finalLabel');
  var finalDesc = document.getElementById('finalDesc');
  var probPercent = document.getElementById('probPercent');

  if (finalGrade) {
    finalGrade.textContent = grade.grade;
    finalGrade.style.color = grade.color;
  }
  if (finalLabel) finalLabel.textContent = grade.label;
  if (finalDesc) finalDesc.textContent = grade.desc;
  if (probPercent) probPercent.textContent = grade.prob;

  var breakdown = document.getElementById('resultsBreakdown');
  if (!breakdown) return;
  breakdown.innerHTML = '';

  for (var ci = 0; ci < assessment.categories.length; ci++) {
    var cat = assessment.categories[ci];
    var cs = total.catScores[ci];

    var item = document.createElement('div');
    item.className = 'breakdown-item';

    var header = document.createElement('div');
    header.className = 'breakdown-header';

    var name = document.createElement('span');
    name.className = 'breakdown-name';
    name.textContent = cat.icon + ' ' + cat.name;
    header.appendChild(name);

    var score = document.createElement('span');
    score.className = 'breakdown-score';
    score.textContent = cs.sum + '/' + cs.max;
    header.appendChild(score);

    item.appendChild(header);

    var bar = document.createElement('div');
    bar.className = 'breakdown-bar';

    var fill = document.createElement('div');
    fill.className = 'breakdown-bar-fill';
    fill.style.width = cs.pct + '%';
    fill.style.background = grade.color || 'var(--blue)';
    bar.appendChild(fill);

    item.appendChild(bar);
    breakdown.appendChild(item);
  }

  /* Save history & render */
  saveHistory(assessment, grade, total);
  renderHistory(assessment.id);
}

/* ─── Theme Toggle ─── */

function initTheme() {
  var saved = 'dark';
  try { saved = localStorage.getItem('theme') || 'dark'; } catch(e) {}
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  var btn = document.getElementById('themeToggle');
  if (btn) {
    btn.textContent = saved === 'light' ? '☀️' : '🌙';
  }
}

function toggleTheme() {
  var html = document.documentElement;
  var isLight = html.getAttribute('data-theme') === 'light';
  var next = isLight ? '' : 'light';
  if (next) {
    html.setAttribute('data-theme', 'light');
  } else {
    html.removeAttribute('data-theme');
  }
  try { localStorage.setItem('theme', next || 'dark'); } catch(e) {}
  var btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = next ? '☀️' : '🌙';
}

/* ─── Share / Export ─── */

function copyResults() {
  var el = document.getElementById('finalGrade');
  var label = document.getElementById('finalLabel');
  var desc = document.getElementById('finalDesc');
  var title = document.querySelector('.assessment-header h1') || document.querySelector('.header h1');
  var t = title ? title.textContent : 'Self-Assessment';
  var text = '📋 ' + t + '\n';
  text += 'Grade: ' + (el ? el.textContent : '—') + '\n';
  text += 'Label: ' + (label ? label.textContent : '—') + '\n';
  text += (desc ? desc.textContent : '') + '\n';
  text += '— assessment-platform-iota.vercel.app';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function() {
      var btn = document.getElementById('shareBtn');
      if (btn) { btn.textContent = '✅ Copied!'; setTimeout(function(){ btn.textContent = '📋 Copy Results'; }, 2000); }
    });
  }
}

/* ─── History ─── */

function saveHistory(assessment, grade, total) {
  var historyKey = 'history_' + assessment.id;
  var history = [];
  try { history = JSON.parse(localStorage.getItem(historyKey)) || []; } catch(e) {}
  history.push({
    date: new Date().toISOString().slice(0, 10),
    score: Math.round(total.total),
    grade: grade.grade,
    label: grade.label,
    color: grade.color
  });
  if (history.length > 20) history = history.slice(-20);
  try { localStorage.setItem(historyKey, JSON.stringify(history)); } catch(e) {}
}

function loadHistory(assessmentId) {
  var historyKey = 'history_' + assessmentId;
  try { return JSON.parse(localStorage.getItem(historyKey)) || []; } catch(e) { return []; }
}

function renderHistory(assessmentId) {
  var container = document.getElementById('historyList');
  if (!container) return;
  var history = loadHistory(assessmentId);
  container.innerHTML = '';
  if (history.length === 0) {
    container.innerHTML = '<div class="history-item-empty">No previous results</div>';
    return;
  }
  for (var i = history.length - 1; i >= 0; i--) {
    var h = history[i];
    var item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = '<span>' + h.date + ' — ' + (h.label || '') + '</span><span class="history-item-grade" style="color:' + (h.color || 'var(--blue)') + '">' + h.grade + ' · ' + h.score + '</span>';
    container.appendChild(item);
  }
}

/* ─── Keyboard Shortcuts ─── */

function initShortcuts() {
  document.addEventListener('keydown', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'r' || e.key === 'R') {
      var reset = document.getElementById('resetBtn') || document.getElementById('resetBtn2');
      if (reset) reset.click();
    }
    if (e.key === 't' || e.key === 'T') {
      toggleTheme();
    }
  });
}

/* ─── Init ─── */

document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initShortcuts();

  var path = window.location.pathname;
  var isAssessment = path.indexOf('assessment.html') !== -1;

  if (isAssessment) {
    initAssessment();
  } else {
    renderCatalog();
  }
});