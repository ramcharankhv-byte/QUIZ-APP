Quiz App

A dynamic multiple-choice quiz built with Vanilla JavaScript and Tailwind CSS, featuring:

Single-question display

Select/unselect options

Correct/wrong answer evaluation

Score display at the end

Clean, responsive UI

Features

Dynamic Questions: Questions and options stored in quizData array.

Option Selection: Click to select/unselect options. Only one option can be selected at a time.

Visual Feedback: Selected option highlighted with Tailwind classes.

Score Calculation: Correct answers tracked and displayed at the end.

Single Render Logic: UI re-renders after each submission to show the next question.

Technologies Used

JavaScript (Vanilla) – for logic and DOM manipulation

Tailwind CSS – for styling and responsive UI

How It Works

On page load, the first question with isAppear = true is displayed.

Users can click on an option to select it. Clicking again unselects it.

When the user clicks Submit:

Selected answer is evaluated against the correct answer.

Score is updated.

Example of quizData structure:

const quizData = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    correctAnswer: 1,
    isAppear: true,
    isSubmit: false
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correctAnswer: 1,
    isAppear: false,
    isSubmit: false
  },
  // more questions...
];

Submit and render logic:

sbmtBtn.addEventListener("click", () => {
    if (selectedIndex === null) return alert("Select an option");

    evaluate(i, selectedIndex);

    quizData[i].isAppear = false;
    quizData[i].isSubmit = true;

    if (quizData[i + 1]) quizData[i + 1].isAppear = true;

    renderQuiz(); // clears previous question and shows next
});


Future Improvements

Highlight correct/wrong answers after submission.

Add a “Restart Quiz” button.

Add timer per question.

Make it fully responsive for mobile.

Store scores in local storage to track history.

Current question is hidden and the next question is displayed.

After the last question, the total score is displayed.
