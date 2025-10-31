;(function () {
  const U_KEY = 'rps_userScore',
    C_KEY = 'rps_cpuScore',
    WIN_AT = 15;

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  // Screens
  const stageSelect = $('#stage-select'),
    stageResult = $('#stage-result'),
    hurray = $('#hurray-page');

  // Score elements
  const userScoreEl = $('#userScore'),
    cpuScoreEl = $('#cpuScore');

  // Buttons
  const playAgainBtn = $('#playAgain'),
    nextBtn = $('#nextBtn'),
    hurrayPlayBtn = $('#hurray-play');

  // Scores
  let userScore = +localStorage.getItem(U_KEY) || 0;
  let cpuScore = +localStorage.getItem(C_KEY) || 0;
  updateScores();

  /** EVENT LISTENERS **/
  $$('.chip[data-choice]').forEach(btn =>
    btn.addEventListener('click', () => playRound(btn.dataset.choice))
  );

  playAgainBtn.addEventListener('click', goToSelect);
  nextBtn.addEventListener('click', showHurray);
  hurrayPlayBtn.addEventListener('click', () => {
    resetScores();
    hurray.classList.add('hidden');
    goToSelect();
  });

  $('#rulesBtn').addEventListener('click', () =>
    $('#rulesCard').classList.toggle('hidden')
  );
  $('#closeRules').addEventListener('click', () =>
    $('#rulesCard').classList.add('hidden')
  );

  /** NAVIGATION **/
  function goToSelect() {
    stageResult.classList.add('hidden');
    stageSelect.classList.remove('hidden');
  }

  function goToResult() {
    stageSelect.classList.add('hidden');
    stageResult.classList.remove('hidden');
  }

  function showHurray() {
    stageSelect.classList.add('hidden');
    stageResult.classList.add('hidden');
    hurray.classList.remove('hidden');
  }

  /** GAME LOGIC **/
  function playRound(userChoice) {
    const compChoice = randomChoice();
    const result = decide(userChoice, compChoice);

    renderResult(userChoice, compChoice, result);

    if (result === 'win') userScore++;
    else if (result === 'lose') cpuScore++;

    persistScores();
    updateScores();

    // ✅ Check if either score reached 15
    if (userScore >= WIN_AT || cpuScore >= WIN_AT) {
      showHurray();
      return;
    }
  }

  function renderResult(user, comp, result) {
    const youPick = $('#youPick');
    const pcPick = $('#pcPick');

    youPick.className = 'chip';
    pcPick.className = 'chip';

    youPick.innerHTML = iconFor(user);
    pcPick.innerHTML = iconFor(comp);

    youPick.classList.add(user);
    pcPick.classList.add(comp);

    nextBtn.classList.add('hidden');

    youPick.querySelectorAll('.ring').forEach(r => r.remove());
    pcPick.querySelectorAll('.ring').forEach(r => r.remove());

    if (result === 'win') {
      youPick.classList.add('winner');
      $('#resultText').innerHTML = 'YOU WIN<br><span>AGAINST PC</span>';
      nextBtn.classList.remove('hidden');
      addGlowRings(youPick);
    } else if (result === 'lose') {
      pcPick.classList.add('winner');
      $('#resultText').innerHTML = 'YOU LOST<br><span>AGAINST PC</span>';
      addGlowRings(pcPick);
    } else {
      $('#resultText').textContent = 'TIE UP';
    }

    goToResult();
  }

  /** Adds 4 animated glow rings behind winner */
  function addGlowRings(element) {
    for (let i = 1; i <= 4; i++) {
      const ring = document.createElement('span');
      ring.className = `ring ring${i}`;
      element.appendChild(ring);
    }
  }

  function iconFor(choice) {
    const map = {
      rock: '<img src="./assets/rock.png.png" alt="rock">',
      paper: '<img src="./assets/paper.png.png" alt="paper">',
      scissors: '<img src="./assets/scissor.png.png" alt="scissors">'
    };
    return map[choice] || '';
  }

  function randomChoice() {
    return ['rock', 'paper', 'scissors'][Math.floor(Math.random() * 3)];
  }

  function decide(a, b) {
    if (a === b) return 'tie';
    if (
      (a === 'rock' && b === 'scissors') ||
      (a === 'paper' && b === 'rock') ||
      (a === 'scissors' && b === 'paper')
    )
      return 'win';
    return 'lose';
  }

  /** SCORE MGMT **/
  function updateScores() {
    userScoreEl.textContent = userScore;
    cpuScoreEl.textContent = cpuScore;
  }

  function persistScores() {
    localStorage.setItem(U_KEY, userScore);
    localStorage.setItem(C_KEY, cpuScore);
  }

  function resetScores() {
    userScore = 0;
    cpuScore = 0;
    persistScores();
    updateScores();
  }
})();
