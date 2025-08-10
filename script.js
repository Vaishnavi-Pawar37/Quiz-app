const questions = [
  {
    question: "How do you insert JavaScript into an HTML file?",
    options: ["<script>", "<js>", "<javascript>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which of the following is a JavaScript data type?",
    options: ["Float", "String", "Character", "Decimal"],
    answer: "String"
  },
  {
    question: "What is the correct syntax for referring to an external CSS file?",
    options: [
      '<style src="style.css">',
      '<stylesheet>style.css</stylesheet>',
      '<link rel="stylesheet" href="style.css">',
      '<css link="style.css">'
    ],
    answer: '<link rel="stylesheet" href="style.css">'
  },
  {
    question: "What does DOM stand for in JavaScript?",
    options: [
      "Document Object Model",
      "Data Object Method",
      "Digital Object Markup",
      "Document Oriented Module"
    ],
    answer: "Document Object Model"
  },
  {
    question: "Which CSS property controls the font size?",
    options: ["font-style", "font-size", "text-size", "size"],
    answer: "font-size"
  },
  {
    question: "Which of these is NOT a valid JavaScript loop?",
    options: ["for", "while", "repeat", "do...while"],
    answer: "repeat"
  }
];

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 60;
let timerInterval;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-button");
const resultElement = document.getElementById("result");
const timerElement = document.getElementById("timer");
const startButton = document.getElementById("start-button");
const startScreen = document.getElementById("start-screen");
const quizContainer = document.getElementById("quiz-container");

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showResult();
    }
  }, 1000);
}

function showQuestion() {
  selectedAnswer = null;
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  const solved = currentQuestionIndex;
  const total = questions.length;
  const remaining = total - solved;
  document.getElementById("question-tracker").textContent =
    `Question ${currentQuestionIndex + 1} of ${total} | Solved: ${solved} | Remaining: ${remaining - 1}`;

  optionsElement.innerHTML = "";
  currentQuestion.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "btn btn-outline-primary m-1";
    button.onclick = () => {
      selectedAnswer = option;
      Array.from(optionsElement.children).forEach(btn =>
        btn.classList.remove("active")
      );
      button.classList.add("active");
    };
    optionsElement.appendChild(button);
  });
}

function checkAnswer(selectedOption) {
  const correctAnswer = questions[currentQuestionIndex].answer;
  if (selectedOption === correctAnswer) {
    score++;
  }

  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    clearInterval(timerInterval);
    showResult();
  }
}

function showResult() {
  quizContainer.classList.add("d-none");
  resultElement.classList.remove("d-none");

  let message = `<h4>Your score: ${score} / ${questions.length}</h4>`;

  if (score === questions.length) {
    message += `
      <div class="alert alert-success mt-3">
        🎉 <strong>Congratulations!</strong> You scored full marks!
      </div>
    `;
  }

  message += `
    <button class="btn btn-primary mt-3" onclick="location.reload()">Restart Quiz</button>
  `;

  resultElement.innerHTML = message;
}

nextButton.addEventListener("click", () => {
  if (!selectedAnswer) {
    alert("Please select an option before proceeding.");
    return;
  }
  checkAnswer(selectedAnswer);
});

startButton.addEventListener("click", () => {
  startScreen.classList.add("d-none");
  quizContainer.classList.remove("d-none");
  shuffleArray(questions);
  timerElement.textContent = `Time Left: ${timeLeft}s`;
  startTimer();
  showQuestion();
});
