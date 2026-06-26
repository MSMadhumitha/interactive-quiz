const questions = [

{
    question: "Which language is primarily used for webpage structure?",
    answers: [
        { text: "CSS", correct: false },
        { text: "HTML", correct: true },
        { text: "Java", correct: false },
        { text: "Python", correct: false }
    ]
},

{
    question: "Which CSS property changes text color?",
    answers: [
        { text: "background-color", correct: false },
        { text: "font-size", correct: false },
        { text: "color", correct: true },
        { text: "border", correct: false }
    ]
},

{
    question: "Which keyword declares a variable in JavaScript?",
    answers: [
        { text: "let", correct: true },
        { text: "style", correct: false },
        { text: "html", correct: false },
        { text: "link", correct: false }
    ]
},

{
    question: "Which company developed JavaScript?",
    answers: [
        { text: "Microsoft", correct: false },
        { text: "Netscape", correct: true },
        { text: "Google", correct: false },
        { text: "Apple", correct: false }
    ]
},

{
    question: "Which HTML tag is used for hyperlinks?",
    answers: [
        { text: "<a>", correct: true },
        { text: "<img>", correct: false },
        { text: "<div>", correct: false },
        { text: "<p>", correct: false }
    ]
}

];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next Question";
    showQuestion();
}

function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerHTML =
        (currentQuestionIndex + 1) + ". " +
        currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;
        button.classList.add("btn");

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);
    });
}

function resetState() {

    nextButton.style.display = "none";

    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){

    const selectedBtn = e.target;

    const isCorrect =
        selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(button => {

        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore(){

    resetState();

    questionElement.innerHTML =
        `You scored ${score} out of ${questions.length}!`;

    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}

nextButton.addEventListener("click", () => {

    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }

});

startQuiz();