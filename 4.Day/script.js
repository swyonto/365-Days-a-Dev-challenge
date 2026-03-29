const questions = [
  { question: "What does DOM stand for?", options: ["Document Object Model","Data Object Management","Document Oriented Markup","Dynamic Object Model"], correct: 0 },
  { question: "Which keyword declares a constant in JS?", options: ["var","let","const","define"], correct: 2 },
  { question: "Which method adds an element to the end of an array?", options: ["push()","pop()","shift()","splice()"], correct: 0 },
  { question: "What does === check?", options: ["Only value","Only type","Value and type","Neither"], correct: 2 },
  { question: "Which is NOT a JS data type?", options: ["String","Boolean","Float","Undefined"], correct: 2 },
  { question: "What does `typeof null` return?", options: ["null","undefined","object","boolean"], correct: 2 },
  { question: "Which method removes the last element of an array?", options: ["shift()","unshift()","pop()","splice()"], correct: 2 },
  { question: "What is a closure?", options: ["A loop","A function with access to its outer scope","A CSS property","An HTML tag"], correct: 1 },
  { question: "Which keyword is block-scoped?", options: ["var","function","let","all of the above"], correct: 2 },
  { question: "What does JSON stand for?", options: ["JavaScript Object Notation","Java Syntax Object Node","JavaScript Online Network","None of these"], correct: 0 },
];

let questionNoDiv = document.querySelector(".questionNo");
let timerDiv = document.querySelector(".timer");
let questionDiv = document.querySelector(".question");
let optionsDiv = document.querySelector(".options");

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;
let answered = false;

function displayQuestion() {
    answered = false;
    timeLeft = 10;
    clearInterval(timer);

    const questionObject = questions[currentQuestion];
    questionNoDiv.innerText = `Question : ${currentQuestion + 1}`;
    questionDiv.innerText = questionObject.question;
    timerDiv.innerText = `Time Left : ${timeLeft}s`;
    optionsDiv.innerHTML = "";

    questionObject.options.forEach((option, index) => {
        optionsDiv.innerHTML += `<label class="option" for="${index}">
            <input type="radio" name="option" id="${index}"/> ${option}
        </label>`;
    });

    timer = setInterval(() => {
        timeLeft--;
        timerDiv.innerText = `Time Left : ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            answered = true;
            document.getElementById(questionObject.correct).classList.add("correct");
            setTimeout(() => displayNextQuestion(), 2000);
        }
    }, 1000);
    
}

function displayNextQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    if (currentQuestion === questions.length - 1) {
        displayResult();
    } else {
        currentQuestion++;
        displayQuestion();
    }
}

function displayResult() {
    clearInterval(timer);
    document.querySelector(".scoreBoard").style.display = "flex";
    document.querySelector(".scoreText").innerText = `Score : ${score} / ${questions.length}`;
}

// declared ONCE globally


// declared ONCE globally
document.querySelector(".resetbtn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    document.querySelector(".scoreBoard").style.display = "none";
    displayQuestion();
});

displayQuestion();