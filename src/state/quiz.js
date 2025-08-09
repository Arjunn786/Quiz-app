import { questions as originalQuestions } from "../data/questions.js";

let questions = [];
let index = 0;
let score = 0;
let userAnswers = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function init() {
    questions = [...originalQuestions];
    shuffle(questions);
    index = 0;
    score = 0;
    userAnswers = [];
}

init();

export function current() {
    return questions[index] || null;
}

export function submit(choiceIndex) {
    userAnswers.push({ question: current(), choice: choiceIndex });
    if (choiceIndex === +current().answer) {
        score++;
    }
    index++;
    return index < questions.length;
}

export function getScore() {
    return { score, total: questions.length };
}

export function reset() {
    init();
}

export function hasNext() {
    return index < questions.length;
}

export function getAnswers() {
    return userAnswers;
}
