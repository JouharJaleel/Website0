const quizData = [
  {
    question: "Who was the first President of independent India?",
    a: "Jawaharlal Nehru",
    b: "Dr. Rajendra Prasad",
    c: "Mahatma Gandhi",
    d: "Sardar Vallabhbhai Patel",
    correct: "b"
  },
  {
    question: "In which year did the Sepoy Mutiny (First War of Independence) take place?",
    a: "1857",
    b: "1847",
    c: "1869",
    d: "1836",
    correct: "a"
  },
  {
    question: "Who was the founder of the Maurya Empire?",
    a: "Ashoka",
    b: "Chandragupta Maurya",
    c: "Bindusara",
    d: "Harshavardhana",
    correct: "b"
  },
  {
    question: "Which Mughal emperor built the Taj Mahal?",
    a: "Akbar",
    b: "Jahangir",
    c: "Shah Jahan",
    d: "Aurangzeb",
    correct: "c"
  },
  {
    question: "The Non-Cooperation Movement was launched in which year?",
    a: "1915",
    b: "1920",
    c: "1930",
    d: "1942",
    correct: "b"
  },
  {
    question: "Who was the founder of the Indian National Congress?",
    a: "Subhas Chandra Bose",
    b: "Bal Gangadhar Tilak",
    c: "A.O. Hume",
    d: "Dadabhai Naoroji",
    correct: "c"
  },
  {
    question: "Which Indian freedom fighter was also known as 'Lokmanya'?",
    a: "Lala Lajpat Rai",
    b: "Bal Gangadhar Tilak",
    c: "Bipin Chandra Pal",
    d: "Bhagat Singh",
    correct: "b"
  },
  {
    question: "Who was the Viceroy of India during the Partition of Bengal (1905)?",
    a: "Lord Curzon",
    b: "Lord Ripon",
    c: "Lord Canning",
    d: "Lord Mountbatten",
    correct: "a"
  },
  {
    question: "When did India become a Republic?",
    a: "15th August 1947",
    b: "26th January 1950",
    c: "2nd October 1948",
    d: "1st April 1951",
    correct: "b"
  },
  {
    question: "Who led the Dandi March in 1930?",
    a: "Jawaharlal Nehru",
    b: "Sardar Vallabhbhai Patel",
    c: "Mahatma Gandhi",
    d: "Rajagopalachari",
    correct: "c"
  }
];


const quiz = document.getElementById('quiz');
const answerEls = document.querySelectorAll('.answer');
const questionEl = document.getElementById('question');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit');

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
  answerEls.forEach(answerEl => (answerEl.checked = false));
}

function getSelected() {
  let answer;
  answerEls.forEach(answerEl => {
    if (answerEl.checked) {
      answer = answerEl.id;
    }
  });
  return answer;
}

submitBtn.addEventListener('click', () => {
  const answer = getSelected();
  if (answer) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }
    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      quiz.innerHTML = `
        <h2>You answered ${score}/${quizData.length} questions correctly.</h2>
        <button onclick="location.reload()">Restart</button>
      `;
    }
  }
});
