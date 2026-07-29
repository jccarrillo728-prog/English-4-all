let state = {
  level: null,
  xp: 0,
  completed: {},
  placementIndex: 0,
  placementScore: 0,
  practiceQueue: [],
  practiceIndex: 0,
  practiceCorrect: 0
};

const screens = {};
document.querySelectorAll('.screen').forEach(s => screens[s.id] = s);
function showScreen(id){
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[id].classList.add('active');
}

function initProgress(){
  const saved = loadProgress();
  if (saved){
    state.level = saved.level || null;
    state.xp = saved.xp || 0;
    state.completed = saved.completed || {};
  }
  renderTopbar();
  renderHome();
}

function persist(){
  saveProgress({ level: state.level, xp: state.xp, completed: state.completed });
}

function renderTopbar(){
  const bar = document.getElementById('statsBar');
  if (state.level){
    bar.style.display = 'flex';
    document.getElementById('xpPill').textContent = state.xp + ' XP';
    document.getElementById('levelStamp').textContent = state.level;
  } else {
    bar.style.display = 'none';
  }
}

function renderHome(){
  const card = document.getElementById('continueCard');
  if (state.level){
    card.style.display = 'block';
    document.getElementById('continueText').textContent =
      `Tu nivel actual es ${state.level} (${LEVEL_NAMES[state.level]}). Sigue practicando para ganar más XP.`;
  } else {
    card.style.display = 'none';
  }
}

document.getElementById('startPlacementBtn').addEventListener('click', () => {
  state.placementIndex = 0;
  state.placementScore = 0;
  showScreen('screen-placement');
  renderPlacementQuestion();
});

document.getElementById('chooseLevelBtn').addEventListener('click', () => {
  renderLevelGrid();
  showScreen('screen-choose');
});
document.getElementById('backFromChooseBtn').addEventListener('click', () => showScreen('screen-home'));

function renderLevelGrid(){
  const grid = document.getElementById('levelGrid');
  grid.innerHTML = '';
  LEVELS.forEach(lvl => {
    const div = document.createElement('div');
    div.className = 'level-card' + (state.completed[lvl] ? ' done' : '');
    div.innerHTML = `<div class="letter">${lvl}</div><div class="name">${LEVEL_NAMES[lvl]}</div>`;
    div.addEventListener('click', () => {
      state.level = lvl;
      persist();
      renderTopbar();
      startPractice(lvl);
    });
    grid.appendChild(div);
  });
}

function renderPlacementQuestion(){
  const i = state.placementIndex;
  const item = PLACEMENT[i];
  document.getElementById('placementCounter').textContent = `Pregunta ${i+1} de ${PLACEMENT.length}`;
  document.getElementById('placementProgress').style.width = (i / PLACEMENT.length * 100) + '%';
  document.getElementById('placementQuestion').textContent = item.q;
  const optsDiv = document.getElementById('placementOptions');
  optsDiv.innerHTML = '';
  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      if (idx === item.correct) state.placementScore++;
      state.placementIndex++;
      if (state.placementIndex < PLACEMENT.length){
        renderPlacementQuestion();
      } else {
        finishPlacement();
      }
    });
    optsDiv.appendChild(btn);
  });
}

function finishPlacement(){
  document.getElementById('placementProgress').style.width = '100%';
  const score = state.placementScore;
  let level;
  if (score <= 3) level = 'A1';
  else if (score <= 6) level = 'A2';
  else if (score <= 9) level = 'B1';
  else if (score <= 12) level = 'B2';
  else if (score <= 15) level = 'C1';
  else level = 'C2';

  state.level = level;
  persist();
  renderTopbar();

  document.getElementById('resultLetter').textContent = level;
  document.getElementById('resultTitle').textContent = `Tu nivel es ${level} — ${LEVEL_NAMES[level]}`;
  document.getElementById('resultDesc').textContent = `Acertaste ${score} de ${PLACEMENT.length} preguntas. ${LEVEL_DESC[level]}`;
  showScreen('screen-placement-result');
}

document.getElementById('startPracticeFromResultBtn').addEventListener('click', () => startPractice(state.level));
document.getElementById('retakeBtn').addEventListener('click', () => {
  state.placementIndex = 0; state.placementScore = 0;
  showScreen('screen-placement');
  renderPlacementQuestion();
});
document.getElementById('continueBtn').addEventListener('click', () => startPractice(state.level));

function startPractice(level){
  state.level = level;
  state.practiceQueue = [...PRACTICE[level]];
  state.practiceIndex = 0;
  state.practiceCorrect = 0;
  showScreen('screen-practice');
  renderPracticeExercise();
}

function renderPracticeExercise(){
  const i = state.practiceIndex;
  const total = state.practiceQueue.length;
  const item = state.practiceQueue[i];
  document.getElementById('practiceCounter').textContent = `Ejercicio ${i+1} de ${total} · Nivel ${state.level}`;
  document.getElementById('practiceProgress').style.width = (i / total * 100) + '%';
  document.getElementById('practiceQuestion').textContent = item.q;

  const optsDiv = document.getElementById('practiceOptions');
  const fillInput = document.getElementById('practiceFillInput');
  const checkBtn = document.getElementById('checkFillBtn');
  const feedback = document.getElementById('practiceFeedback');
  const navRow = document.getElementById('practiceNavRow');

  optsDiv.innerHTML = '';
  optsDiv.style.display = 'none';
  fillInput.style.display = 'none';
  fillInput.value = '';
  fillInput.className = 'fill-input';
  fillInput.disabled = false;
  checkBtn.style.display = 'none';
  checkBtn.disabled = false;
  feedback.className = 'feedback';
  feedback.textContent = '';
  navRow.style.display = 'none';

  function handleResult(isCorrect){
    if (isCorrect){
      state.practiceCorrect++;
      state.xp += 10;
      feedback.textContent = '¡Correcto!';
      feedback.className = 'feedback show ok';
    } else {
      let correctText = '';
      if (item.type === 'mcq') correctText = item.options[item.correct];
      if (item.type === 'fill') correctText = item.answer;
      if (item.type === 'tf') correctText = item.correct ? 'Verdadero' : 'Falso';
      feedback.textContent = `Incorrecto. Respuesta correcta: ${correctText}`;
      feedback.className = 'feedback show bad';
    }
    renderTopbar();
    persist();
    navRow.style.display = 'flex';
  }

  if (item.type === 'mcq'){
    optsDiv.style.display = 'flex';
    item.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        [...optsDiv.children].forEach(c => c.disabled = true);
        btn.classList.add(idx === item.correct ? 'correct' : 'wrong');
        if (idx !== item.correct){
          [...optsDiv.children][item.correct].classList.add('correct');
        }
        handleResult(idx === item.correct);
      });
      optsDiv.appendChild(btn);
    });
  } else if (item.type === 'tf'){
    optsDiv.style.display = 'flex';
    ['Verdadero','Falso'].forEach((label, idx) => {
      const val = idx === 0;
      const btn = document.createElement('button');
      btn.className = 'option';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        [...optsDiv.children].forEach(c => c.disabled = true);
        const isCorrect = val === item.correct;
        btn.classList.add(isCorrect ? 'correct' : 'wrong');
        if (!isCorrect){
          [...optsDiv.children][item.correct ? 0 : 1].classList.add('correct');
        }
        handleResult(isCorrect);
      });
      optsDiv.appendChild(btn);
    });
  } else if (item.type === 'fill'){
    fillInput.style.display = 'block';
    checkBtn.style.display = 'block';
    checkBtn.onclick = () => {
      const val = fillInput.value.trim().toLowerCase();
      const isCorrect = val === item.answer.toLowerCase();
      fillInput.classList.add(isCorrect ? 'correct' : 'wrong');
      fillInput.disabled = true;
      checkBtn.style.display = 'none';
      handleResult(isCorrect);
    };
    fillInput.onkeydown = (e) => {
      if (e.key === 'Enter') checkBtn.onclick();
    };
    fillInput.focus();
  }
}

document.getElementById('nextExerciseBtn').addEventListener('click', () => {
  state.practiceIndex++;
  if (state.practiceIndex < state.practiceQueue.length){
    renderPracticeExercise();
  } else {
    finishPractice();
  }
});

function finishPractice(){
  document.getElementById('practiceProgress').style.width = '100%';
  state.completed[state.level] = true;
  persist();
  const total = state.practiceQueue.length;
  document.getElementById('practiceDoneText').textContent =
    `Respondiste bien ${state.practiceCorrect} de ${total} ejercicios del nivel ${state.level}. Ganaste ${state.practiceCorrect * 10} XP.`;
  showScreen('screen-practice-done');
}

document.getElementById('repeatLevelBtn').addEventListener('click', () => startPractice(state.level));
document.getElementById('chooseAnotherBtn').addEventListener('click', () => {
  renderLevelGrid();
  showScreen('screen-choose');
});

initProgress();
