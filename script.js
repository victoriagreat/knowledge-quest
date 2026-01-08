// Knowledge Quest - Quiz Adventure Game
const levels = [
  {
    name: "Mysterious Forest",
    background: "images/forest.jpg",
    story: "You awaken in an ancient forest. Answer wisely to find your way out!",
    questions: [
      { question: "What is HTML short for?", options: ["Hyper Text Markup Language", "Hot Mail", "How To Make Lasagna", "Hyperlink Text"], correct: 0 },
      { question: "Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], correct: 3 },
      { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], correct: 1 },
      { question: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<h1>", "<head>", "<heading>"], correct: 1 },
      { question: "How many lives do you start with?", options: ["1", "2", "3", "5"], correct: 2 }
    ]
  },
  {
    name: "Dark Cave",
    background: "images/cave.jpg",
    story: "You enter a dark cave. Light your path with knowledge!",
    questions: [
      { question: "What is the correct way to comment in JavaScript?", options: ["<!-- comment -->", "// comment", "/* comment */", "# comment"], correct: 1 },
      { question: "Which company developed JavaScript?", options: ["Microsoft", "Netscape", "Google", "Apple"], correct: 1 },
      { question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Document Orientation Model", "Digital Object Management"], correct: 0 },
      { question: "Which symbol is used for strict equality in JavaScript?", options: ["==", "===", "=", "!=="], correct: 1 },
      { question: "How do you create a function in JavaScript?", options: ["function:myFunction()", "function myFunction()", "create function myFunction()", "def myFunction()"], correct: 1 }
    ]
  },
  // Add more levels if you want (up to 5)
];

let currentLevel = 0;
let currentQuestion = 0;
let lives = 3;
let score = 0;
let timer = 30;
let timerInterval;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function startGame() {
  document.getElementById('start-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'block';
  currentLevel = 0;
  currentQuestion = 0;
  lives = 3;
  score = 0;
  loadLevel();
}

function loadLevel() {
  const level = levels[currentLevel];
  document.getElementById('level-info').textContent = level.name;
  
  // Draw background
  const bg = new Image();
  bg.src = level.background || 'https://via.placeholder.com/1920x1080/333/fff?text=' + level.name;
  bg.onload = () => {
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
    drawAvatar();
  };

  document.getElementById('question').textContent = level.story;
  setTimeout(showQuestion, 3000); // Show first question after story
}

function drawAvatar() {
  const avatar = new Image();
  avatar.src = 'images/avatar.png' || 'https://via.placeholder.com/100?text=🧙';
  avatar.onload = () => {
    ctx.drawImage(avatar, canvas.width / 2 - 50, canvas.height - 200, 100, 100);
  };
}

function showQuestion() {
  const q = levels[currentLevel].questions[currentQuestion];
  document.getElementById('question').textContent = q.question;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i);
    optionsDiv.appendChild(btn);
  });

  timer = 30;
  document.getElementById('timer').textContent = `Time: ${timer}s`;
  timerInterval = setInterval(() => {
    timer--;
    document.getElementById('timer').textContent = `Time: ${timer}s`;
    if (timer <= 0) {
      wrongAnswer();
    }
  }, 1000);

  document.getElementById('lives').textContent = `Lives: ❤️`.repeat(lives);
  document.getElementById('score').textContent = `Score: ${score}`;
}

function checkAnswer(selectedIndex) {
  clearInterval(timerInterval);
  const correct = levels[currentLevel].questions[currentQuestion].correct;
  if (selectedIndex === correct) {
    score += 100;
    playSound('success-sound');
    currentQuestion++;
    if (currentQuestion >= levels[currentLevel].questions.length) {
      nextLevel();
    } else {
      showQuestion();
    }
  } else {
    wrongAnswer();
  }
}

function wrongAnswer() {
  playSound('failure-sound');
  lives--;
  document.getElementById('lives').textContent = `Lives: ❤️`.repeat(lives);
  if (lives <= 0) {
    showGameOver();
  } else {
    showQuestion(); // Retry same question
  }
}

function nextLevel() {
  currentLevel++;
  if (currentLevel >= levels.length) {
    showVictory();
  } else {
    loadLevel();
  }
}

function showGameOver() {
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('game-over').style.display = 'block';
  document.getElementById('final-score').textContent = score;
  saveHighScore(score);
}

function showVictory() {
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('victory').style.display = 'block';
  document.getElementById('victory-score').textContent = score;
  saveHighScore(score);
}

function restartGame() {
  document.getElementById('game-over').style.display = 'none';
  document.getElementById('victory').style.display = 'none';
  startGame();
}

function playSound(id) {
  const sound = document.getElementById(id);
  sound.currentTime = 0;
  sound.play().catch(() => {}); // Ignore if no sound file
}

function saveHighScore(score) {
  const highScores = JSON.parse(localStorage.getItem('quizHighScores') || '[]');
  highScores.push(score);
  highScores.sort((a, b) => b - a);
  highScores.splice(5); // Keep top 5
  localStorage.setItem('quizHighScores', JSON.stringify(highScores));
}

// Start the game when page loads (optional)
window.onload = () => {
  // You can auto-show start screen or startGame()
};