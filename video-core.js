/* video-core.js — logic thuần (không đụng DOM) cho bài tập video tương tác.
   Dùng được trong trình duyệt (window.VideoCore) và Node (để test). */
(function (root) {
  'use strict';

  // Ngưỡng qua mốc: mốc <= fullMarkMax câu phải đúng hết; mốc nhiều hơn thì cần >= passRatio.
  function passThreshold(n, scoring) {
    var s = scoring || {};
    var fullMax = s.fullMarkMax != null ? s.fullMarkMax : 5;
    var ratio = s.passRatio != null ? s.passRatio : 0.8;
    if (n <= fullMax) return n;
    return Math.ceil(n * ratio - 1e-9);
  }

  function norm(s) {
    return String(s == null ? '' : s)
      .trim().toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/\s+/g, ' ');
  }

  function optionsOf(q) {
    if (q.options && q.options.length) return q.options;
    if (q.type === 'tf') return ['True', 'False'];
    if (q.type === 'tfng') return ['True', 'False', 'Not Given'];
    return [];
  }

  // Đáp án đúng của mcq/tf/tfng: có thể ghi bằng chỉ số (0,1,..) hoặc đúng chữ của lựa chọn.
  function correctIndex(q) {
    if (typeof q.answer === 'number') return q.answer;
    var opts = optionsOf(q), a = norm(q.answer);
    for (var i = 0; i < opts.length; i++) if (norm(opts[i]) === a) return i;
    return -1;
  }

  function isCorrect(q, value) {
    if (value == null || String(value).trim() === '') return false;
    if (q.type === 'fill') {
      var list = Array.isArray(q.answer) ? q.answer : [q.answer];
      var v = norm(value);
      return list.some(function (x) { return norm(x) === v; });
    }
    return Number(value) === correctIndex(q);
  }

  function answerText(q) {
    if (q.type === 'fill') return (Array.isArray(q.answer) ? q.answer : [q.answer]).join(' / ');
    var i = correctIndex(q);
    var o = optionsOf(q);
    return i >= 0 && o[i] != null ? String.fromCharCode(65 + i) + '. ' + o[i] : '';
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function nextUnpassed(cps, passed) {
    for (var i = 0; i < cps.length; i++) if (!passed[i]) return i;
    return -1;
  }

  var api = {
    passThreshold: passThreshold,
    isCorrect: isCorrect,
    optionsOf: optionsOf,
    correctIndex: correctIndex,
    answerText: answerText,
    fmtTime: fmtTime,
    nextUnpassed: nextUnpassed
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.VideoCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
