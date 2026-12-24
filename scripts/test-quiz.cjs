// Quiz 引擎自動測試（node scripts/test-quiz.cjs）
const Quiz = require("../js/quiz.js");
let pass = 0;

function assert(cond, label) {
  if (!cond) {
    console.error("FAIL: " + label);
    process.exit(1);
  }
  pass++;
  console.log("PASS: " + label);
}

// 1) 題庫結構
{
  assert(Quiz.DEFAULT.length > 0, "default question bank is not empty");
  Quiz.DEFAULT.forEach(function (q, i) {
    assert(q.options.length === 4, "Q" + i + " has 4 options");
    assert(q.answer >= 0 && q.answer < 4, "Q" + i + " has a valid answer index");
  });
}

// 2) 作答與計分
{
  const g = new Quiz();
  assert(g.total() === 10, "each game has 10 questions");
  assert(g.current() !== null, "has a current question");
  const q = g.current();
  const res = g.answer(q.answer);
  assert(res && res.correct === true, "correct answer scores");
  assert(g.score === 1, "score increments to 1");
  assert(g.answer(0) === null, "cannot answer twice in a row");
}

// 3) 答錯不計分但記錄正確答案
{
  const g = new Quiz();
  const q = g.current();
  const wrong = (q.answer + 1) % q.options.length;
  const res = g.answer(wrong);
  assert(res.correct === false, "wrong answer marked incorrect");
  assert(res.correctIndex === q.answer, "reports the correct index");
  assert(g.score === 0, "score stays 0");
}

// 4) 完成整份測驗
{
  const g = new Quiz();
  while (!g.finished) {
    const cur = g.current();
    g.answer(cur.answer);
    g.next();
  }
  assert(g.finished === true, "quiz finishes after the last question");
  assert(g.current() === null, "no current question when finished");
  assert(g.score === g.total(), "all-correct run scores full marks");
}

// 5) 自訂題庫
{
  const g = new Quiz([{ q: "2+2?", options: ["3", "4"], answer: 1 }]);
  assert(g.total() === 1, "custom bank length respected");
  const res = g.answer(g.current().options.indexOf("4"));
  assert(res.correct === true, "custom question answerable");
}

// 6) 隨機抽題：不重複、答案跟著選項走、題庫不被改動
{
  const capitals = require("../js/quiz-capitals.js");
  const math = require("../js/quiz-math.js");
  const before = JSON.stringify(Quiz.DEFAULT);
  const right = {};
  Quiz.DEFAULT.concat(capitals).forEach(function (q) { right[q.q] = q.options[q.answer]; });
  assert(Object.keys(right).length === Quiz.DEFAULT.length + capitals.length, "no question appears twice in the banks");

  const wellFormed = function (q) {
    return q.options.length === 4 && new Set(q.options).size === 4 && q.answer >= 0 && q.answer < 4;
  };
  let ok = true, seen = new Set();
  for (let n = 0; n < 300; n++) {
    [undefined, capitals].forEach(function (bank) {
      const g = new Quiz(bank);
      ok = ok && g.total() === 10 && new Set(g.questions.map(function (q) { return q.q; })).size === 10;
      g.questions.forEach(function (q) { seen.add(q.q); ok = ok && wellFormed(q) && q.options[q.answer] === right[q.q]; });
    });
  }
  assert(ok, "drawn questions are unique and keep the right answer");
  assert(seen.size === Object.keys(right).length, "every question can come up");
  assert(JSON.stringify(Quiz.DEFAULT) === before, "the bank itself is not modified");

  // 數學題：把題目重新算一遍核對答案
  const solve = function (q) {
    const n = q.match(/\d+/g).map(Number);
    if (/squared/.test(q)) return n[0] * n[0];
    if (/Half/.test(q)) return n[0] / 2;
    if (/\+.*×/.test(q)) return n[0] + n[1] * n[2];
    if (/\+/.test(q)) return n[0] + n[1];
    if (/−/.test(q)) return n[0] - n[1];
    if (/×/.test(q)) return n[0] * n[1];
    return n[0] / n[1];
  };
  let good = true;
  for (let n = 0; n < 500; n++) {
    const g = new Quiz(math);
    good = good && g.total() === 10;
    g.questions.forEach(function (q) { good = good && wellFormed(q) && Number(q.options[q.answer]) === solve(q.q); });
  }
  assert(good, "generated math questions have correct answers");
}

console.log("\nALL QUIZ TESTS PASSED (" + pass + ")");
