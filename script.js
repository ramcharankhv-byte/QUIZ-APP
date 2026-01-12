document.addEventListener("DOMContentLoaded", () => {
  const quizData = [
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
      correctAnswer: 1,
      isAppear: true,
      isSubmit: false,
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Venus", "Mars", "Jupiter"],
      correctAnswer: 2,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "How many days are there in a week?",
      options: ["5", "6", "7", "8"],
      correctAnswer: 2,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "What is the largest ocean on Earth?",
      options: ["Indian", "Atlantic", "Pacific", "Arctic"],
      correctAnswer: 2,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "Which animal is called the King of the Jungle?",
      options: ["Tiger", "Lion", "Elephant", "Leopard"],
      correctAnswer: 1,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "How many continents are there in the world?",
      options: ["5", "6", "7", "8"],
      correctAnswer: 2,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "What is 9 × 8?",
      options: ["64", "72", "81", "70"],
      correctAnswer: 1,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "Which festival is known as the Festival of Lights?",
      options: ["Holi", "Diwali", "Eid", "Christmas"],
      correctAnswer: 1,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "Which gas do humans need to breathe?",
      options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
      correctAnswer: 1,
      isAppear: false,
      isSubmit: false,
    },
    {
      question: "What color is the sky on a clear day?",
      options: ["Green", "Red", "Blue", "Yellow"],
      correctAnswer: 2,
      isAppear: false,
      isSubmit: false,
    },
  ];

  let display = document.getElementById("display");
  let score = 0;

  function renderQuiz() {
    display.innerHTML = "";

    for (let i = 0; i < quizData.length; i++) {
      if (quizData[i].isAppear) {
        displayQuiz(i);
      }
    }
  }

  renderQuiz();

  function displayQuiz(i) {
    let quizBox = document.createElement("div");
    quizBox.className = "bg-neutral-700 text-white rounded-sm text-xl m-4 p-2";

    let qstn = document.createElement("p");
    qstn.className = "text-xl text-white text-center m-4";
    qstn.innerText = quizData[i].question;
    quizBox.appendChild(qstn);

    let optBox = document.createElement("div");
    optBox.className = "flex flex-col gap-2 my-3";

    let selectedIndex = null;

    quizData[i].options.forEach((option, index) => {
      const button = document.createElement("button");

      button.className =
        "option w-full bg-violet-600 p-2 rounded border border-white hover:bg-gray-100 hover:text-violet-600";
      button.dataset.index = index;
      button.innerText = option;

      button.addEventListener("click", () => {
        const allOptions = document.querySelectorAll(".option");

        if (selectedIndex === index) {
          selectedIndex = null;

          button.className =
            "option w-full bg-violet-600 p-2 rounded border border-white hover:bg-gray-100 hover:text-violet-600";
          return;
        }

        allOptions.forEach((btn) => {
          btn.className =
            "option w-full bg-violet-600 p-2 rounded border border-white hover:bg-gray-100 hover:text-violet-600";
        });

        selectedIndex = index;
        button.className =
          "option w-full bg-gray-100 p-2 rounded border border-white text-violet-600";
      });

      optBox.appendChild(button);
    });

    quizBox.appendChild(optBox);
    let sbmtBtn = document.createElement("button");
    sbmtBtn.className =
      "block bg-green-500 text-gray-200 w-22 pt-1 pb-2 rounded-md mx-auto hover:bg-gray-200 hover:text-green-500";
    sbmtBtn.innerText = "submit";

    sbmtBtn.addEventListener("click", () => {
      if (selectedIndex === null) {
        alert("Select an Option First");
        return;
      }

      evaluate(i, selectedIndex);

      quizData[i].isAppear = false;
      quizData[i].isSubmit = true;

      if (quizData[i + 1]) {
        quizData[i + 1].isAppear = true;
        renderQuiz();
      } else {
        renderQuiz();
        displayScore(score);
      }
    });

    quizBox.appendChild(sbmtBtn);
    display.appendChild(quizBox);
  }

  function evaluate(i, selectedIndex) {
    if (selectedIndex === quizData[i].correctAnswer) {
      score++;
    }
  }

  function displayScore(score) {
    let scoreBox = document.createElement("div");
    scoreBox.className =
      "bg-neutral-700 text-violet-600 rounded-sm text-xl m-4 p-2";
    scoreBox.textContent = `You scored ${score} out of 10`;

    display.appendChild(scoreBox);
  }
});
