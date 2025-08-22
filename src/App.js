import React, { useState } from "react";
import "./index.css";

const questions = [
  {
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Twitter"],
    answer: "Facebook",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "What is the default port for React dev server?",
    options: ["3000", "5000", "8080", "4200"],
    answer: "3000",
  },
  {
    question: "Which hook is used to handle state in React?",
    options: ["useFetch", "useState", "useEffect", "useReducer"],
    answer: "useState",
  },
  {
    question: "Which HTML tag is used to include JavaScript?",
    options: ["<script>", "<js>", "<javascript>", "<code>"],
    answer: "<script>",
  },
  {
    question: "In JavaScript, which keyword is used to declare a constant?",
    options: ["let", "var", "constant", "const"],
    answer: "const",
  },
  {
    question: "Which of these is a backend framework?",
    options: ["React", "Django", "Angular", "Vue"],
    answer: "Django",
  },
  {
    question: "Which method is used to render React content to the DOM?",
    options: ["renderDOM()", "ReactDOM.render()", "mount()", "createRoot()"],
    answer: "ReactDOM.render()",
  },
  {
    question: "Which command creates a new React app?",
    options: [
      "npm create react-app",
      "npx create-react-app",
      "npm install react",
      "npx start react-app",
    ],
    answer: "npx create-react-app",
  },
   {
    question: "Which attribute is used to provide an alternate text for an image in HTML?",
    options: ["title", "alt", "src", "caption"],
    answer: "alt",
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    answer: "font-size",
  },
  {
    question: "Which HTTP method is used to fetch data from a server?",
    options: ["POST", "GET", "PUT", "DELETE"],
    answer: "GET",
  },
  {
    question: "Which database is commonly used with the MERN stack?",
    options: ["MySQL", "MongoDB", "PostgreSQL", "Oracle"],
    answer: "MongoDB",
  },
  {
    question: "What does the 'flex' property in CSS stand for?",
    options: [
      "Flexible Box Layout",
      "Floating Extra Layout",
      "Flexibility Style",
      "Fast Layout System",
    ],
    answer: "Flexible Box Layout",
  },
  {
    question: "Which lifecycle method is replaced by useEffect in React?",
    options: [
      "componentWillMount",
      "componentDidMount",
      "shouldComponentUpdate",
      "componentWillUnmount",
    ],
    answer: "componentDidMount",
  },
  {
    question: "Which of the following is NOT a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Laravel"],
    answer: "Laravel",
  },
  {
    question: "What does REST stand for in web development?",
    options: [
      "Representational State Transfer",
      "Remote Execution Service Tool",
      "Random Event Stream Transfer",
      "Rapid Execution Standard Technique",
    ],
    answer: "Representational State Transfer",
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: "<a>",
  },
  {
    question: "Which CSS property makes text bold?",
    options: ["font-weight", "font-style", "text-bold", "weight"],
    answer: "font-weight",
  },
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  // Progress bar calculation
  const progressPercent = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <h1>📝Quiz App</h1>
      {!showResult ? (
        <>
          <h2>
            Question {currentQuestion + 1} / {questions.length}
          </h2>
          <p>{questions[currentQuestion].question}</p>

          {/* Progress Bar */}
          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className="option-btn"
              onClick={() => handleAnswer(option)}
            >
              {option}
            </button>
          ))}
        </>
      ) : (
        <div className="result-box">
          <h2>Quiz Completed 🎉</h2>
          <p>
            Your Score: {score} / {questions.length}
          </p>
          <p>
            {score >= questions.length / 2
              ? "Great job! Keep learning 💡"
              : "Don't worry, keep practicing 🚀"}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
