// ============================================================
// Quiz engine
// ============================================================

let QUIZ_DATA = [];
let currentFilter = 'all';
let score = { correct: 0, answered: 0 };

const CHAPTER_COLORS = {
  1: 'var(--c-web)',
  2: 'var(--c-html)',
  3: 'var(--c-css)',
  4: 'var(--c-js)',
};

async function loadQuiz() {
  const res = await fetch(getDataPath('quiz.json'));
  QUIZ_DATA = await res.json();
  renderQuiz();
  updateScore();
}

function getDataPath(file) {
  const prefix = location.pathname.includes('/pages/') ? '../data/' : 'data/';
  return prefix + file;
}

function setFilter(ch) {
  currentFilter = ch;
  document.querySelectorAll('.filter-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.filter === String(ch));
    if (c.dataset.filter === String(ch)) {
      c.style.background = ch === 'all' ? 'var(--ink)' : CHAPTER_COLORS[ch];
    } else {
      c.style.background = 'var(--bg-raised)';
    }
  });
  renderQuiz();
}

function renderQuiz() {
  const container = document.getElementById('quiz-list');
  if (!container) return;
  const filtered = currentFilter === 'all'
    ? QUIZ_DATA
    : QUIZ_DATA.filter(q => String(q.chapter) === String(currentFilter));

  container.innerHTML = filtered.map((q, idx) => {
    const tagColor = CHAPTER_COLORS[q.chapter];
    return `
    <div class="quiz-card" style="--tag-color:${tagColor}" data-qid="${q.id}">
      <div class="quiz-q-num">QUESTION ${q.id} — CHAPITRE ${q.chapter}${q.source ? ' · ' + q.source : ''}</div>
      <div class="quiz-question">${q.question}</div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <div class="quiz-option" data-idx="${i}" onclick="selectAnswer(${q.id}, ${i}, ${q.answer})">
            <span class="quiz-option-letter">${String.fromCharCode(65+i)}</span>
            <span>${opt}</span>
          </div>
        `).join('')}
      </div>
      <div class="quiz-explanation" id="exp-${q.id}">
        <strong>Explication :</strong> ${q.explanation}
      </div>
    </div>`;
  }).join('');
}

function selectAnswer(qid, chosenIdx, correctIdx) {
  const card = document.querySelector(`[data-qid="${qid}"]`);
  if (!card) return;
  if (card.dataset.answered === 'true') return; // lock after first answer
  card.dataset.answered = 'true';

  const options = card.querySelectorAll('.quiz-option');
  options.forEach((opt, i) => {
    opt.style.pointerEvents = 'none';
    if (i === correctIdx) opt.classList.add('correct');
    if (i === chosenIdx && chosenIdx !== correctIdx) opt.classList.add('incorrect');
  });

  const exp = document.getElementById(`exp-${qid}`);
  if (exp) exp.classList.add('show');

  score.answered++;
  if (chosenIdx === correctIdx) score.correct++;
  updateScore();
}

function updateScore() {
  const el = document.getElementById('quiz-score');
  if (!el) return;
  const pct = score.answered ? Math.round((score.correct / score.answered) * 100) : 0;
  el.innerHTML = `Score : <strong>${score.correct}/${score.answered}</strong> répondues (${pct}%)`;
}

function resetQuiz() {
  score = { correct: 0, answered: 0 };
  renderQuiz();
  updateScore();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('quiz-list')) {
    loadQuiz();
  }
});
