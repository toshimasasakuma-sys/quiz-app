const questions = [
  {
    question: "日本の国鳥はどれですか？",
    choices: ["タカ", "トキ", "ヤマドリ", "キジ"],
    correct: 3,
    explanation: "日本の国鳥はキジ（雉）です。1947年に日本鳥学会によって選定されました。オスは緑色の美しい羽を持ち、一万円札の図案にも使われています。"
  },
  {
    question: "世界で最も長い川はどれですか？",
    choices: ["アマゾン川", "ナイル川", "ミシシッピ川", "揚子江（長江）"],
    correct: 1,
    explanation: "世界で最も長い川はナイル川で、全長は約6,650kmです。エチオピアからエジプトを経て地中海に注いでいます。"
  },
  {
    question: "元素記号「Au」は何の元素ですか？",
    choices: ["銀", "金", "銅", "鉄"],
    correct: 1,
    explanation: "「Au」は金（Gold）の元素記号です。ラテン語の「Aurum（アウルム）」に由来しています。原子番号は79です。"
  },
  {
    question: "太陽系で最も大きい惑星はどれですか？",
    choices: ["土星", "天王星", "木星", "海王星"],
    correct: 2,
    explanation: "太陽系最大の惑星は木星です。直径は地球の約11倍、質量は地球の約318倍にもなります。主に水素とヘリウムで構成されたガス惑星です。"
  },
  {
    question: "日本で最も長い川はどれですか？",
    choices: ["利根川", "信濃川", "北上川", "石狩川"],
    correct: 1,
    explanation: "日本で最も長い川は信濃川で、全長は約367kmです。長野県から新潟県を流れ、日本海に注ぎます。流域面積では利根川が最大です。"
  },
  {
    question: "日本の都道府県の数はいくつですか？",
    choices: ["43", "45", "47", "49"],
    correct: 2,
    explanation: "日本の都道府県は47です。1都（東京都）・1道（北海道）・2府（大阪府・京都府）・43県で構成されています。"
  },
  {
    question: "光の速さは約何km/秒ですか？",
    choices: ["約3万km/秒", "約30万km/秒", "約300万km/秒", "約3,000km/秒"],
    correct: 1,
    explanation: "光の速さは真空中で約30万km/秒（秒速299,792,458m）です。地球を1秒間に約7.5周できる速さです。"
  },
  {
    question: "「モナ・リザ」を描いたのは誰ですか？",
    choices: ["ミケランジェロ", "ラファエロ", "ボッティチェリ", "レオナルド・ダ・ヴィンチ"],
    correct: 3,
    explanation: "「モナ・リザ」はレオナルド・ダ・ヴィンチが1503年頃から描いた作品です。現在はフランスのルーヴル美術館に所蔵されています。"
  },
  {
    question: "人体の内臓の中で最も大きい臓器はどれですか？",
    choices: ["胃", "心臓", "肝臓", "腎臓"],
    correct: 2,
    explanation: "人体の内臓の中で最も大きい臓器は肝臓です。重さは成人で約1,200〜1,500gあり、解毒・栄養素の貯蔵・胆汁の生成など500以上の機能を持ちます。"
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionNumberEl = document.getElementById("question-number");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const choicesDiv = document.getElementById("choices");
const feedbackDiv = document.getElementById("feedback");
const feedbackIcon = document.getElementById("feedback-icon");
const feedbackText = document.getElementById("feedback-text");
const explanationText = document.getElementById("explanation-text");
const nextBtn = document.getElementById("next-btn");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const scoreTextEl = document.getElementById("score-text");
const resultMessage = document.getElementById("result-message");
const retryBtn = document.getElementById("retry-btn");

function loadQuestion() {
  answered = false;
  const q = questions[currentIndex];
  const progress = (currentIndex / questions.length) * 100;

  questionNumberEl.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${progress}%`;
  questionText.textContent = q.question;

  feedbackDiv.className = "feedback hidden";
  nextBtn.classList.add("hidden");
  nextBtn.textContent = currentIndex === questions.length - 1 ? "結果を見る" : "次の問題へ";

  choicesDiv.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => selectAnswer(i));
    choicesDiv.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = choicesDiv.querySelectorAll(".choice-btn");

  buttons.forEach(btn => btn.disabled = true);

  if (selectedIndex === q.correct) {
    score++;
    buttons[selectedIndex].classList.add("correct");
    feedbackDiv.className = "feedback correct-feedback";
    feedbackIcon.textContent = "⭕";
    feedbackText.textContent = "正解！";
  } else {
    buttons[selectedIndex].classList.add("incorrect");
    buttons[q.correct].classList.add("correct");
    feedbackDiv.className = "feedback incorrect-feedback";
    feedbackIcon.textContent = "❌";
    feedbackText.textContent = `不正解　正解は「${q.choices[q.correct]}」です`;
  }

  explanationText.textContent = q.explanation;
  nextBtn.classList.remove("hidden");
}

function showResult() {
  progressFill.style.width = "100%";
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreTextEl.textContent = `${questions.length}問中 ${score}問正解`;

  if (score === questions.length) {
    resultMessage.textContent = "パーフェクト！すべて正解です！";
  } else if (score >= 8) {
    resultMessage.textContent = "素晴らしい！あと一息でパーフェクトです！";
  } else if (score >= 6) {
    resultMessage.textContent = "よくできました！半分以上正解です。";
  } else if (score >= 1) {
    resultMessage.textContent = "惜しい！もう一度挑戦してみましょう。";
  } else {
    resultMessage.textContent = "全問不正解でした。もう一度挑戦してみましょう！";
  }
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResult();
  } else {
    loadQuestion();
  }
});

retryBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();
