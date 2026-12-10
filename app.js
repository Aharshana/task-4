// The supplied three-question array is the single source of quiz content.
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;
let completed = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreElement = document.getElementById('score');
const counterElement = document.getElementById('counter');
const progressElement = document.getElementById('progress');

function renderQuestion() {
  const current = questions[index];
  questionElement.textContent = current.text;
  counterElement.textContent = `QUESTION ${index + 1} OF ${questions.length}`;
  progressElement.style.width = `${((index + 1) / questions.length) * 100}%`;
  feedbackElement.textContent = '';
  feedbackElement.className = 'feedback';
  scoreElement.textContent = '';
  answersElement.replaceChildren();
  answered = false;
  completed = false;
  nextButton.disabled = true;
  nextButton.textContent = index === questions.length - 1 ? 'See final score' : 'Next question →';

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = choice;
    button.addEventListener('click', () => selectAnswer(choiceIndex));
    answersElement.appendChild(button);
  });
}

function selectAnswer(choiceIndex) {
  // Ignore repeated clicks so one question can only affect the score once.
  if (answered) return;
  answered = true;

  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;
  if (isCorrect) score += 1;

  const answerButtons = answersElement.querySelectorAll('button');
  answerButtons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === current.answer) button.classList.add('correct');
    if (buttonIndex === choiceIndex && !isCorrect) button.classList.add('incorrect');
  });

  feedbackElement.textContent = isCorrect
    ? 'Correct! Well done.'
    : `Incorrect. The correct answer is ${current.choices[current.answer]}.`;
  feedbackElement.classList.add(isCorrect ? 'good' : 'bad');
  nextButton.disabled = false;
}

function showFinalScore() {
  questionElement.textContent = 'Quiz completed!';
  answersElement.replaceChildren();
  feedbackElement.textContent = 'You have answered all three questions.';
  feedbackElement.className = 'feedback good';
  counterElement.textContent = 'COMPLETED';
  progressElement.style.width = '100%';
  nextButton.textContent = 'Restart quiz ↻';
  nextButton.disabled = false;
  scoreElement.textContent = `Your final score: ${score} out of ${questions.length}`;
}

function restartQuiz() {
  index = 0;
  score = 0;
  answered = false;
  renderQuestion();
}

nextButton.addEventListener('click', () => {
  if (completed) {
    restartQuiz();
    return;
  }
  // The next question cannot be opened until the current one is answered.
  if (!answered) return;

  if (index < questions.length - 1) {
    index += 1;
    renderQuestion();
  } else {
    completed = true;
    showFinalScore();
  }
});

renderQuestion();
