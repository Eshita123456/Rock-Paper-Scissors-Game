;(function () {
  const U_KEY = 'rps_userScore',
    C_KEY = 'rps_cpuScore',
    WIN_AT = 15

  const $ = s => document.querySelector(s)
  const $$ = s => [...document.querySelectorAll(s)]

  // Screens
  const stageSelect = $('#stage-select'),
    stageResult = $('#stage-result'),
    hurray = $('#hurray')

  // Score elements
  const userScoreEl = $('#userScore'),
    cpuScoreEl = $('#cpuScore')

  // Buttons
  const playAgainBtn = $('#playAgain')
  const nextBtn = $('#nextBtn')

  // Scores
  let userScore = +localStorage.getItem(U_KEY) || 0
  let cpuScore = +localStorage.getItem(C_KEY) || 0
  updateScores()

  /** EVENT LISTENERS **/
  $$('.chip[data-choice]').forEach(btn =>
    btn.addEventListener('click', () => playRound(btn.dataset.choice))
  )

  // Play Again resets only round
  playAgainBtn.addEventListener('click', goToSelect)

  // Next goes to Hurray page
  nextBtn.addEventListener('click', showHurray)

  // Hurray Play Again resets entire match
  $('#hurrayPlayAgain').addEventListener('click', () => {
    resetMatch()
    goToSelect()
    hurray.classList.add('hidden')
  })

  // Rules toggle
  $('#rulesBtn').addEventListener('click', () =>
    $('#rulesCard').classList.toggle('hidden')
  )
  $('#closeRules').addEventListener('click', () =>
    $('#rulesCard').classList.add('hidden')
  )

  /** NAVIGATION **/
  function goToSelect() {
    stageResult.classList.add('hidden')
    stageSelect.classList.remove('hidden')
  }
  function goToResult() {
    stageSelect.classList.add('hidden')
    stageResult.classList.remove('hidden')
  }
  function showHurray() {
    stageResult.classList.add('hidden')
    hurray.classList.remove('hidden')
  }

  /** GAME LOGIC **/
  function playRound(userChoice) {
    const compChoice = randomChoice()
    const result = decide(userChoice, compChoice)

    renderResult(userChoice, compChoice, result)

    if (result === 'win') userScore++
    else if (result === 'lose') cpuScore++

    persistScores()
    updateScores()
    checkHurray()
  }

  function renderResult(user, comp, result) {
    const youPick = $('#youPick')
    const pcPick = $('#pcPick')

    // reset
    youPick.className = 'chip'
    pcPick.className = 'chip'

    youPick.innerHTML = iconFor(user)
    pcPick.innerHTML = iconFor(comp)

    // Add type class (rock/paper/scissors)
    youPick.classList.add(user)
    pcPick.classList.add(comp)

    // Hide Next button by default
    nextBtn.classList.add('hidden')

    if (result === 'win') {
      youPick.classList.add('winner')
      $('#resultText').innerHTML = 'YOU WIN<br><span>AGAINST PC</span>'
      nextBtn.classList.remove('hidden') // Show Next button only on WIN
    } else if (result === 'lose') {
      pcPick.classList.add('winner')
      $('#resultText').innerHTML = 'YOU LOST<br><span>AGAINST PC</span>'
    } else {
      $('#resultText').textContent = 'TIE UP'
    }

    goToResult()
  }

  function iconFor(choice) {
    const map = {
      rock: '<img src="assets/rock.svg" alt="rock">',
      paper: '<img src="assets/paper.svg" alt="paper">',
      scissors: '<img src="assets/scissors.svg" alt="scissors">'
    }
    return map[choice] || ''
  }

  function randomChoice() {
    return ['rock', 'paper', 'scissors'][Math.floor(Math.random() * 3)]
  }

  function decide(a, b) {
    if (a === b) return 'tie'
    if (
      (a === 'rock' && b === 'scissors') ||
      (a === 'paper' && b === 'rock') ||
      (a === 'scissors' && b === 'paper')
    )
      return 'win'
    return 'lose'
  }

  /** SCORE MGMT **/
  function updateScores() {
    userScoreEl.textContent = userScore
    cpuScoreEl.textContent = cpuScore
  }
  function persistScores() {
    localStorage.setItem(U_KEY, userScore)
    localStorage.setItem(C_KEY, cpuScore)
  }
  function resetMatch() {
    userScore = 0
    cpuScore = 0
    persistScores()
    updateScores()
  }

  /** WIN CHECK **/
  function checkHurray() {
    if (userScore >= WIN_AT || cpuScore >= WIN_AT) {
      if (userScore > cpuScore) {
        showHurray()
      } else {
        resetMatch()
      }
    }
  }
})()
