const questions = [

     {
        question: "Most dangerous part of final destination movie according to you?",
        answers: [
            {text: "1", correct: false},
            {text: "2", correct: false},
            {text: "3", correct: false},
            {text: "5", correct: true},
        ]
     },
     {
        question: "most oscars winner movie is?",
        answers: [
            {text: "breaking bad", correct: false},
            {text: "game of thrones", correct: false},
            {text: "king of persia", correct: false},
            {text: "Lords of the rings", correct: true},
        ]
     },
     {
        question: "which character is most valuable in breaking bad according to you ?",
        answers: [
            {text: "walter white", correct: true},
            {text: "jassi", correct: false},
            {text: "mike", correct: false},
            {text: "gus fring", correct: false},
        ]
     },
     {
        question: "why jon snow killed mother of the dragon in GOT?",
        answers: [
            {text: "because of her madness", correct: false},
            {text: "reason of destroying kings landing", correct: true},
            {text: "for iron thrones", correct: false},
            {text: "none of above", correct: false},
        ]
     },

];

const questionElement = document.querySelector(".question");
const answerButton = document.querySelector(".options");
const nextButton = document.querySelector(".next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("option-btn");
        answerButton.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;

        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
const selectedBtn = e.target;
const isCorrect = selectedBtn.dataset.correct === "true";
if(isCorrect){
    selectedBtn.classList.add("correct");
    score++;

}else{
    selectedBtn.classList.add("incorrect");
}
Array.from(answerButton.children).forEach(button => {
    if(button.dataset.correct === "true"){
        button.classList.add("correct");
    }
    button.disabled = true;
});

nextButton.style.display = "block";

}

function showScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){

    currentQuestionIndex++;

     if(currentQuestionIndex < questions.length){

        showQuestion();

     }else{
        showScore();
     }

}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();   
     }
})

startQuiz();