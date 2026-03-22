const questions = [
  {
    q: "What is 2 + 2?",
    options: ["3", "4", "5"],
    answer: "4"
  },
  {
    q: "Capital of India?",
    options: ["Mumbai", "Delhi", "Pune"],
    answer: "Delhi"
  }
];

let current = 0;
let score = 0;

function loadQuestion() {
  const q = questions[current];
  document.getElementById("question").innerText = q.q;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;

    btn.onclick = () => {
      if (option === q.answer) {
        score++;
      }

      current++;
      if (current < questions.length) {
        loadQuestion();
      } else {
        document.getElementById("question").innerText = "Quiz Finished!";
        answersDiv.innerHTML = "";
      }

      document.getElementById("score").innerText = "Score: " + score;
    };

    answersDiv.appendChild(btn);
  });
}

loadQuestion();