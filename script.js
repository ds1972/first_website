// ── Scroll fade-in ──────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── Quiz data ────────────────────────────────────────────────
const questions = [
  {
    q: "Which of the following is a strong acid used in car batteries?",
    opts: ["Acetic acid", "Sulphuric acid (H₂SO₄)", "Citric acid", "Tartaric acid"],
    ans: 1,
    exp: "Sulphuric acid (H₂SO₄) is a strong acid used in lead-acid car batteries. It is also known as oil of vitriol."
  },
  {
    q: "What colour does red litmus turn in a basic solution?",
    opts: ["Remains red", "Yellow", "Blue", "Green"],
    ans: 2,
    exp: "Bases turn red litmus paper BLUE. Remember: Bases = Blue change."
  },
  {
    q: "The pH of a neutral solution at 25°C is:",
    opts: ["0", "7", "14", "10"],
    ans: 1,
    exp: "pH = 7 represents a neutral solution. pH < 7 is acidic and pH > 7 is basic."
  },
  {
    q: "Which gas is produced when dilute HCl reacts with zinc metal?",
    opts: ["Oxygen", "Carbon dioxide", "Hydrogen", "Chlorine"],
    ans: 2,
    exp: "Zn + 2HCl → ZnCl₂ + H₂↑. Hydrogen gas is evolved, which burns with a pop sound."
  },
  {
    q: "Sodium hydroxide (NaOH) solution turns phenolphthalein indicator:",
    opts: ["Colourless", "Red", "Pink/Magenta", "Yellow"],
    ans: 2,
    exp: "Phenolphthalein turns pink/magenta in basic solutions. It remains colourless in acidic and neutral solutions."
  },
  {
    q: "The process of dissolving an acid or base in water is:",
    opts: ["Exothermic", "Endothermic", "Neutral process", "Photosynthesis"],
    ans: 0,
    exp: "Dilution of acids and bases is an exothermic process — heat is released. Always add acid to water, never water to acid!"
  },
  {
    q: "Common salt (NaCl) is formed by the reaction of:",
    opts: ["HCl + KOH", "HCl + NaOH", "H₂SO₄ + NaOH", "HNO₃ + NaOH"],
    ans: 1,
    exp: "HCl + NaOH → NaCl + H₂O. This neutralisation reaction produces common salt (NaCl)."
  },
  {
    q: "Baking soda is chemically known as:",
    opts: ["Sodium carbonate", "Sodium hydroxide", "Sodium hydrogen carbonate", "Calcium carbonate"],
    ans: 2,
    exp: "Baking soda = Sodium hydrogen carbonate (NaHCO₃). Washing soda is Na₂CO₃·10H₂O."
  },
  {
    q: "Which of the following is used as an antacid?",
    opts: ["HCl", "Mg(OH)₂", "H₂SO₄", "NaCl"],
    ans: 1,
    exp: "Milk of magnesia [Mg(OH)₂] is a base used as an antacid to neutralise excess acid in the stomach."
  },
  {
    q: "Plaster of Paris is obtained by heating:",
    opts: ["CaCO₃", "Ca(OH)₂", "CaSO₄·2H₂O", "CaCl₂"],
    ans: 2,
    exp: "Plaster of Paris (CaSO₄·½H₂O) is made by heating gypsum (CaSO₄·2H₂O) at 100°C."
  }
];

let current = 0, score = 0, answered = false;

function renderQuestion() {
  answered = false;
  const q = questions[current];
  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-progress').textContent = `Question ${current + 1} of ${questions.length}`;
  const optsDiv = document.getElementById('quiz-options');
  optsDiv.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i);
    optsDiv.appendChild(btn);
  });
  const fb = document.getElementById('quiz-feedback');
  fb.className = 'quiz-feedback';
  fb.textContent = '';
  document.getElementById('btn-next').style.display = current < questions.length - 1 ? 'block' : 'none';
  document.getElementById('btn-finish').style.display = current === questions.length - 1 ? 'block' : 'none';
}

function checkAnswer(i) {
  if (answered) return;
  answered = true;
  const q = questions[current];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach((btn, idx) => {
    if (idx === q.ans) btn.classList.add('correct');
    else if (idx === i) btn.classList.add('wrong');
    btn.style.pointerEvents = 'none';
  });
  const fb = document.getElementById('quiz-feedback');
  if (i === q.ans) {
    score++;
    fb.className = 'quiz-feedback correct show';
    fb.innerHTML = `✅ Correct! ${q.exp}`;
  } else {
    fb.className = 'quiz-feedback wrong show';
    fb.innerHTML = `❌ Incorrect. ${q.exp}`;
  }
}

function nextQuestion() {
  if (current < questions.length - 1) { current++; renderQuestion(); }
}

function finishQuiz() {
  document.getElementById('quiz-main').style.display = 'none';
  const sc = document.getElementById('quiz-score');
  sc.classList.add('show');
  const pct = Math.round((score / questions.length) * 100);
  let emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚';
  let msg = pct >= 80 ? 'Excellent! You have mastered this chapter!' : pct >= 60 ? 'Good job! Review the topics you missed.' : 'Keep studying! You can do it!';
  sc.innerHTML = `
    <div style="font-size:3rem">${emoji}</div>
    <div class="score-num" style="color:${pct>=80?'var(--accent-base)':pct>=60?'var(--accent-salt)':'var(--accent-acid)'}">${score}/${questions.length}</div>
    <p style="font-size:1.1rem;font-weight:700;margin-bottom:0.5rem">${pct}% Score</p>
    <p style="color:var(--text-secondary);margin-bottom:1.5rem">${msg}</p>
    <button class="btn btn-primary" onclick="restartQuiz()">Try Again</button>
  `;
}

function restartQuiz() {
  current = 0; score = 0;
  document.getElementById('quiz-main').style.display = 'block';
  const sc = document.getElementById('quiz-score');
  sc.classList.remove('show'); sc.innerHTML = '';
  renderQuestion();
}

// Init quiz on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  renderQuestion();
  document.getElementById('btn-next').addEventListener('click', nextQuestion);
  document.getElementById('btn-finish').addEventListener('click', finishQuiz);
});
