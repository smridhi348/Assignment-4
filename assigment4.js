// 1. Array of quiz question objects (minimum 5 required; 7 included)
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    answer: "color"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 15 + 27?",
    answer: "42"
  },
  {
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "Which HTML tag is used to link an external CSS file?",
    answer: "link"
  },
  {
    question: "What JavaScript method removes whitespace from both ends of a string?",
    answer: "trim"
  }
];

// 2. Function to run the quiz
function runQuiz() {
  let score = 0; 

  alert("Welcome to Prompt Quizzer! Answer the following " + quizQuestions.length + " questions.");

  // 3. Loop through each question in the array
  for (let i = 0; i < quizQuestions.length; i++) {
    const currentQuestion = quizQuestions[i];

    // 4. Prompt user for input
    const userAnswer = prompt(`Question ${i + 1} of ${quizQuestions.length}:\n${currentQuestion.question}`);

    // Handle case where user clicks "Cancel" (prompt returns null)
    if (userAnswer === null) {
      alert(`Skipped! The correct answer was: ${currentQuestion.answer}`);
      continue;
    }

    // 5. Normalize input (lowercase + trimmed) and compare with correct answer
    const normalizedInput = userAnswer.toLowerCase().trim();
    const normalizedAnswer = currentQuestion.answer.toLowerCase().trim();

    if (normalizedInput === normalizedAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${currentQuestion.answer}`);
    }
  }

  // 6. Display final score summary
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
  console.log(`Final Score: ${score} / ${quizQuestions.length}`);
}

runQuiz();