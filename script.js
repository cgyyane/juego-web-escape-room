// Alfabeto español completo
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const cipher = "BCDEFGHIJKLMNOPQRSTUVWXYZA"

// Generar el mapeo de cifrado
const cipherMap = {}
const decipherMap = {}
for (let i = 0; i < alphabet.length; i++) {
  cipherMap[alphabet[i]] = cipher[i]
  decipherMap[cipher[i]] = alphabet[i]
}

// Variables del juego
let currentChallenge = 1
let startTime
let timerInterval
let timeRemaining = 3600 // 60 minutos en segundos

const answers = {
  1: "BUSCA EN CASA", // El usuario debe descifrar "ATRBZ DM BZRZ"
  2: "ECLIPSE", // Pista oculta en el documento
  3: 47, // Secuencia matemática: 2, 5, 11, 23, 47 (cada número es anterior × 2 + 1)
  4: "correct", // Problema de los interruptores
  5: "VICTORIA", // El usuario debe descifrar "WJDUPSJB"
}

// Iniciar misión
function startMission() {
  showScreen("cipher-screen")
  displayCipherTable()
}

// Mostrar tabla de cifrado
function displayCipherTable() {
  const table = document.getElementById("cipher-table")
  table.innerHTML = ""

  for (let i = 0; i < alphabet.length; i++) {
    const pair = document.createElement("div")
    pair.className = "cipher-pair"
    pair.innerHTML = `
            <span class="cipher-original">${alphabet[i]}</span>
            <span class="cipher-replacement">↓</span>
            <span class="cipher-replacement">${cipher[i]}</span>
        `
    table.appendChild(pair)
  }
}

// Iniciar desafíos
function startChallenges() {
  showScreen("challenge-screen")
  startTimer()
  updateProgress()
}

// Temporizador
function startTimer() {
  startTime = Date.now()
  timerInterval = setInterval(() => {
    timeRemaining--

    if (timeRemaining <= 0) {
      clearInterval(timerInterval)
      gameOver()
      return
    }

    const minutes = Math.floor(timeRemaining / 60)
    const seconds = timeRemaining % 60
    const timerElement = document.getElementById("timer")
    timerElement.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`

    // Advertencia cuando quedan 5 minutos
    if (timeRemaining <= 300) {
      timerElement.classList.add("warning")
    }
  }, 1000)
}

// Actualizar barra de progreso
function updateProgress() {
  const progress = ((currentChallenge - 1) / 5) * 100
  document.getElementById("progress").style.width = progress + "%"
}

// Verificar respuesta
function checkAnswer(challengeNum) {
  const input = document.getElementById(`answer-${challengeNum}`)
  const feedback = document.getElementById(`feedback-${challengeNum}`)
  let userAnswer

  if (challengeNum === 3) {
    userAnswer = Number.parseInt(input.value)
  } else if (challengeNum === 4) {
    userAnswer = input.value
  } else {
    userAnswer = input.value.toUpperCase().trim()
  }

  feedback.classList.remove("correct", "incorrect")

  if (userAnswer === answers[challengeNum]) {
    feedback.textContent = "✓ ¡CORRECTO! Avanzando al siguiente desafío..."
    feedback.classList.add("correct", "show")

    setTimeout(() => {
      if (challengeNum < 5) {
        nextChallenge()
      } else {
        victory()
      }
    }, 2000)
  } else {
    feedback.textContent = "✗ INCORRECTO. Intenta nuevamente."
    feedback.classList.add("incorrect", "show")

    setTimeout(() => {
      feedback.classList.remove("show")
    }, 3000)
  }
}

// Siguiente desafío
function nextChallenge() {
  document.getElementById(`challenge-${currentChallenge}`).classList.remove("active")
  currentChallenge++
  document.getElementById(`challenge-${currentChallenge}`).classList.add("active")
  updateProgress()
}

// Victoria
function victory() {
  clearInterval(timerInterval)
  const timeElapsed = 3600 - timeRemaining
  const minutes = Math.floor(timeElapsed / 60)
  const seconds = timeElapsed % 60

  document.getElementById("final-time").textContent =
    `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`

  // Determinar rango
  let rank
  if (timeElapsed < 1200) {
    // Menos de 20 minutos
    rank = "⭐⭐⭐ AGENTE LEGENDARIO"
  } else if (timeElapsed < 2400) {
    // Menos de 40 minutos
    rank = "⭐⭐ AGENTE EXPERTO"
  } else {
    rank = "⭐ AGENTE COMPETENTE"
  }

  document.getElementById("rank").textContent = rank
  showScreen("victory-screen")
}

// Derrota
function gameOver() {
  showScreen("defeat-screen")
}

// Cambiar pantalla
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active")
  })
  document.getElementById(screenId).classList.add("active")
}

// Funciones de cifrado (para referencia y debugging)
function encrypt(text) {
  return text
    .toUpperCase()
    .split("")
    .map((char) => cipherMap[char] || char)
    .join("")
}

function decrypt(text) {
  return text
    .toUpperCase()
    .split("")
    .map((char) => decipherMap[char] || char)
    .join("")
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Escape Room cargado correctamente")
  console.log("[v0] Alfabeto:", alphabet)
  console.log("[v0] Cifrado:", cipher)
  console.log("[v0] Mensaje 1 original: BUSCA EN CASA")
  console.log("[v0] Mensaje 1 cifrado:", encrypt("BUSCA EN CASA"))
  console.log("[v0] Mensaje 5 original: VICTORIA")
  console.log("[v0] Mensaje 5 cifrado:", encrypt("VICTORIA"))
})
