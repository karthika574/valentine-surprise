// Scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// NO button escape
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// YES click
function sayYes() {
    scrollToSection("memory");
}

// Add memory

//helper function

// ===== MEMORY LOCAL STORAGE =====
function getStoredMemories() {
    return JSON.parse(localStorage.getItem("farewellMemories")) || [];
}

function storeMemories(memories) {
    localStorage.setItem("farewellMemories", JSON.stringify(memories));
}

//save memory

function saveMemory() {
    const input = document.getElementById("memoryInput");
    const text = input.value.trim();

    if (text === "") return;

    const memories = getStoredMemories();
    memories.push(text);
    storeMemories(memories);

    addMemoryCard(text);
    input.value = "";
}

//Add this function (card creator)
function addMemoryCard(text) {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.innerHTML = `<span>💖 Memory</span>${text}`;
    document.getElementById("memoryCards").appendChild(card);
}

// Load saved memories on refresh

clearAll.addEventListener("click", () => {
  if (!confirm("Delete all memories?")) return;

  // 1. Clear localStorage
  localStorage.removeItem("memories");

  // 2. Clear memory cards from UI
  document.getElementById("memoryCards").innerHTML = "";
});
//images section
document.querySelectorAll(".flip-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});


//game

let score = 0;
let gameInterval;
let gameDuration = 15000; // 15 seconds

const emojis = ["💖","💕","😊","🌹","🎁","🎉","💑", "😘", "💘", "❤️"];
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const gameZone = document.getElementById("gameZone");
const startScreen = document.getElementById("startScreen");
const replayScreen = document.getElementById("replayScreen");

// Load high score
let highScore = localStorage.getItem("farewellHighScore") || 0;
highScoreEl.textContent = highScore;

function startGame() {
    score = 0;
    scoreEl.textContent = score;

    gameZone.innerHTML = "";
    gameZone.classList.remove("hidden");
    startScreen.classList.add("hidden");
    replayScreen.classList.add("hidden");

    gameInterval = setInterval(createEmoji, 800);

    setTimeout(endGame, gameDuration);
}

function createEmoji() {
    const emoji = document.createElement("span");
    emoji.classList.add("falling-emoji");
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.left = Math.random() * 90 + "%";

    emoji.onclick = () => {
        score++;
        scoreEl.textContent = score;
        emoji.remove();
    };

    gameZone.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 3000);
}

function endGame() {
    clearInterval(gameInterval);
    gameZone.classList.add("hidden");
    replayScreen.classList.remove("hidden");

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("farewellHighScore", highScore);
        highScoreEl.textContent = highScore;
    }
}

// =============================
// FINAL TIME – MERGED LOGIC
// =============================

const endDate = new Date("April 5, 2026 23:59:59").getTime();
const collegeStart = new Date("August 01, 2022").getTime();
const collegeEnd = endDate;

// Quotes
const quotes = {
  long: "Plenty of time… but one day you’ll wish you had these days back.",
  mid: "The days are counting down, but the memories are already permanent.",
  short: "Every second now is a goodbye in disguise.",
  last: "These are the moments you’ll miss the most."
};

// Nostalgia lines
const nostalgiaLines = [
  "“Happy Birthday to the one who makes my world brighter every day.” 🎉❤️",
  "“Another year older, but still the same boy I fell in love with.” 💖",
  "“Your birthday is my favorite day, because it gave me you.” 🎂",
  "“Every candle on your cake reminds me how lucky I am to love you.” 🕯️",
  "“To the man who holds my heart—Happy Birthday, my love.” 💘",
  "I didn’t just fall in love with you, I chose you—every day."
];


function updateFinalTime() {
  const now = new Date().getTime();
  const diff = endDate - now;

  if (diff > 0) {
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    days.innerText = d;
    hours.innerText = h;
    minutes.innerText = m;
    seconds.innerText = s;

    let q = quotes.long;
    if (d <= 100) q = quotes.mid;
    if (d <= 30) q = quotes.short;
    if (d <= 7) q = quotes.last;
    dynamicQuote.innerText = q;
  }

  // Progress
  let progress = Math.floor(
    ((now - collegeStart) / (collegeEnd - collegeStart)) * 100
  );
  progress = Math.min(100, Math.max(0, progress));

  progressPercent.innerText = progress;
  progressFill.style.width = progress + "%";
}

// Today Day
const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
todayDay.innerText = dayNames[new Date().getDay()];

// Nostalgia text
nostalgiaText.innerText =
  nostalgiaLines[Math.floor(Math.random() * nostalgiaLines.length)];

setInterval(updateFinalTime, 1000);
updateFinalTime();


const questions = [
  "When did you first realize you was falling for me?",
  "What is your favorite place in the world?",
  "What promise do you make to me today?"
];

let currentQ = 0;

function nextQuestion() {
  currentQ++;

  if (currentQ < questions.length) {
    document.getElementById("questionText").innerText = questions[currentQ];
  } else {
    document.getElementById("questionBox").classList.add("hidden");
    document.getElementById("finalMessage").classList.remove("hidden");
    typeFinalMessage();
  }
}

function typeFinalMessage() {
  const text = "In a world full of temporary things, you are my forever.❤️";
  let i = 0;
  const speed = 60;
  const typingEl = document.getElementById("typingText");

  function type() {
    if (i < text.length) {
      typingEl.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}



// Floating hearts
setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    document.getElementById("hearts-container").appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}, 500);
