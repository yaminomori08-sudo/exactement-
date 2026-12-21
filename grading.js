'use strict';
(function (G) {
const computeGrade = (score, total = 12) => ({
  percent: total ? (score / total * 100).toFixed(1) : '0.0',
  note20: total ? (score / total * 20).toFixed(1) : '0.0'
});
G.Grading = { computeGrade };
})(typeof window !== 'undefined' ? window : globalThis);
