// ═══════════════════════════════════════════════════════════════
// Quiz — 遊戲引擎（題庫 + 作答流程，與 DOM 完全分離）
// 題目與選項皆為本站自訂內容（原創，非引用他人）。
// ═══════════════════════════════════════════════════════════════

(function (global) {
  "use strict";

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  // bank：題目陣列，或每局呼叫一次、回傳題目陣列的函式
  function Quiz(bank) {
    this.bank = bank && bank.length !== undefined && (bank.length || typeof bank === "function") ? bank : Quiz.DEFAULT;
    this.reset();
  }

  Quiz.PER_GAME = 10;

  Quiz.prototype.reset = function () {
    var bank = typeof this.bank === "function" ? this.bank() : this.bank;
    this.questions = shuffle(bank.slice())
      .slice(0, Quiz.PER_GAME)
      .map(function (q) {
        var right = q.options[q.answer];
        var options = shuffle(q.options.slice());
        return { q: q.q, options: options, answer: options.indexOf(right) };
      });
    this.index = 0;
    this.score = 0;
    this.answered = false;
    this.finished = false;
    this.lastCorrect = null;
    this.selected = -1;
  };

  Quiz.prototype.total = function () {
    return this.questions.length;
  };

  Quiz.prototype.current = function () {
    if (this.finished) return null;
    return this.questions[this.index] || null;
  };

  Quiz.prototype.answer = function (i) {
    if (this.answered || this.finished) return null;
    var q = this.current();
    if (!q || i < 0 || i >= q.options.length) return null;
    this.answered = true;
    this.selected = i;
    this.lastCorrect = i === q.answer;
    if (this.lastCorrect) this.score++;
    return { correct: this.lastCorrect, correctIndex: q.answer };
  };

  Quiz.prototype.next = function () {
    if (!this.answered) return false;
    this.index++;
    this.answered = false;
    this.selected = -1;
    if (this.index >= this.questions.length) this.finished = true;
    return !this.finished;
  };

  // 原創一般常識題目
  Quiz.DEFAULT = [
    { q: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Mercury"], answer: 0 },
    { q: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: 2 },
    { q: "What is the chemical formula for water?", options: ["WO2", "H2O", "HO2", "OH2"], answer: 1 },
    { q: "What colour do you get by mixing blue and yellow paint?", options: ["Purple", "Orange", "Green", "Brown"], answer: 2 },
    { q: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
    { q: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
    { q: "Which is the capital city of Japan?", options: ["Osaka", "Kyoto", "Tokyo", "Nagoya"], answer: 2 },
    { q: "Which gas do plants take in for photosynthesis?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], answer: 1 },
    { q: "How many players from one team are on a football (soccer) pitch?", options: ["9", "10", "11", "12"], answer: 2 },
    { q: "Which animal is famous for changing colour?", options: ["Penguin", "Chameleon", "Dolphin", "Kangaroo"], answer: 1 },
    { q: "Which planet is the largest in our solar system?", options: ["Jupiter", "Saturn", "Neptune", "Earth"], answer: 0 },
    { q: "How many bones does an adult human usually have?", options: ["106", "206", "306", "406"], answer: 1 },
    { q: "Which metal is liquid at room temperature?", options: ["Mercury", "Lead", "Tin", "Zinc"], answer: 0 },
    { q: "Who painted the Mona Lisa?", options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Rembrandt"], answer: 2 },
    { q: "How many strings does a standard violin have?", options: ["4", "5", "6", "8"], answer: 0 },
    { q: "Which is the largest animal on Earth?", options: ["African elephant", "Blue whale", "Giraffe", "Whale shark"], answer: 1 },
    { q: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], answer: 2 },
    { q: "Which country gave the Statue of Liberty to the United States?", options: ["Spain", "France", "Italy", "Germany"], answer: 1 },
    { q: "How many minutes are there in a full day?", options: ["1,240", "1,440", "1,640", "2,400"], answer: 1 },
    { q: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], answer: 2 },
    { q: "Who wrote Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: 1 },
    { q: "At what temperature does water boil at sea level?", options: ["90 °C", "100 °C", "110 °C", "120 °C"], answer: 1 },
    { q: "Which bird can fly backwards?", options: ["Hummingbird", "Eagle", "Swan", "Owl"], answer: 0 },
    { q: "How many legs does a spider have?", options: ["6", "8", "10", "12"], answer: 1 },
    { q: "Which is the highest mountain above sea level?", options: ["K2", "Kilimanjaro", "Mount Everest", "Mont Blanc"], answer: 2 },
    { q: "Which blood cells carry oxygen around the body?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma cells"], answer: 0 },
    { q: "In which sport do players use a shuttlecock?", options: ["Squash", "Tennis", "Badminton", "Table tennis"], answer: 2 },
    { q: "How many squares are on a chessboard?", options: ["49", "64", "81", "100"], answer: 1 },
    { q: "Which country has the city of Venice?", options: ["Italy", "Greece", "Portugal", "Croatia"], answer: 0 },
    { q: "What do bees collect from flowers to make honey?", options: ["Sap", "Nectar", "Dew", "Seeds"], answer: 1 },
    { q: "Which gas makes up most of the air we breathe?", options: ["Oxygen", "Carbon dioxide", "Argon", "Nitrogen"], answer: 3 },
    { q: "Who was the first person to walk on the Moon?", options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], answer: 2 },
    { q: "How many keys does a standard piano have?", options: ["66", "76", "88", "98"], answer: 2 },
    { q: "Which language has the most native speakers?", options: ["English", "Mandarin Chinese", "Spanish", "Hindi"], answer: 1 },
    { q: "What is the main ingredient of traditional hummus?", options: ["Lentils", "Chickpeas", "Aubergines", "Peas"], answer: 1 },
    { q: "Which star is closest to Earth?", options: ["Sirius", "Polaris", "The Sun", "Proxima Centauri"], answer: 2 },
    { q: "How many years are there in a century?", options: ["10", "50", "100", "1,000"], answer: 2 },
    { q: "Which organ pumps blood through the body?", options: ["Lungs", "Liver", "Kidneys", "Heart"], answer: 3 },
    { q: "In which direction does the Sun rise?", options: ["North", "East", "South", "West"], answer: 1 },
    { q: "Which of these is a mammal?", options: ["Shark", "Penguin", "Dolphin", "Crocodile"], answer: 2 }
  ];

  // 支援 Node（測試用）與瀏覽器
  if (typeof module !== "undefined" && module.exports) {
    module.exports = Quiz;
  }
  global.Quiz = Quiz;
})(typeof window !== "undefined" ? window : globalThis);
