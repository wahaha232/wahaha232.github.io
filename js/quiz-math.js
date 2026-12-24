// ═══════════════════════════════════════════════════════════════
// Math Quiz — 每局即時產生 10 題（供 Quiz 當作函式題庫使用）
// ═══════════════════════════════════════════════════════════════

(function (global) {
  "use strict";

  function rnd(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  // near：常見錯誤的答案，優先當作誘答選項
  function make(q, right, near) {
    var options = [right];
    near.concat([right + 1, right - 1, right + 2, right + 10, right + 3]).forEach(function (v) {
      if (options.length < 4 && v >= 0 && options.indexOf(v) === -1) options.push(v);
    });
    return { q: q, options: options.map(String), answer: 0 };
  }

  function add() {
    var a = rnd(12, 79), b = rnd(12, 79);
    return make(a + " + " + b + " = ?", a + b, [a + b - 10, a + b + 10]);
  }
  function subtract() {
    var b = rnd(6, 49), r = rnd(4, 49);
    return make(b + r + " − " + b + " = ?", r, [r + 10, r + 1]);
  }
  function times() {
    var a = rnd(3, 9), b = rnd(4, 12);
    return make(a + " × " + b + " = ?", a * b, [a * (b + 1), a * (b - 1)]);
  }
  function divide() {
    var a = rnd(3, 9), r = rnd(3, 12);
    return make(a * r + " ÷ " + a + " = ?", r, [r + 1, r - 1]);
  }
  function square() {
    var a = rnd(3, 12);
    return make("What is " + a + " squared (" + a + "²)?", a * a, [a * 2, a * (a + 1)]);
  }
  function order() {
    var a = rnd(2, 12), b = rnd(2, 9), c = rnd(2, 9);
    return make(a + " + " + b + " × " + c + " = ?", a + b * c, [(a + b) * c, a * b + c]);
  }
  function half() {
    var r = rnd(13, 60);
    return make("Half of " + r * 2 + " = ?", r, [r + 5, r - 5]);
  }

  function mathQuestions() {
    var kinds = [add, add, subtract, subtract, times, times, divide, square, order, half];
    var seen = {};
    return kinds.map(function (kind) {
      var q;
      do q = kind();
      while (seen[q.q]);
      seen[q.q] = true;
      return q;
    });
  }

  if (typeof module !== "undefined" && module.exports) module.exports = mathQuestions;
  global.QUIZ_BANK = mathQuestions;
})(typeof window !== "undefined" ? window : globalThis);
