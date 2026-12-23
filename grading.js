'use strict';
(function (G) {
const computeGrade = (score, total = 12) => ({
  percent: total ? (score / total * 100).toFixed(1) : '0.0',
  note20: total ? (score / total * 20).toFixed(1) : '0.0'
});
const scoreSession = items => items.filter(item => item.st && item.st.done && item.st.ok).length;
const createSessionTimer = (enabled, minutes, now = Date.now()) => {
  const duration = Number(minutes);
  if (!enabled || !Number.isFinite(duration) || duration <= 0) return { enabled: false };
  const seconds = Math.max(1, Math.round(duration * 60));
  return { enabled: true, duration: seconds, endsAt: now + seconds * 1000 };
};
const timerRemaining = (timer, now = Date.now()) => {
  if (!timer || !timer.enabled || !Number.isFinite(timer.endsAt)) return 0;
  return Math.max(0, Math.ceil((timer.endsAt - now) / 1000));
};
const formatTimer = seconds => {
  const total = Math.max(0, Math.ceil(Number(seconds) || 0));
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};
G.Grading = { computeGrade, scoreSession, createSessionTimer, timerRemaining, formatTimer };
})(typeof window !== 'undefined' ? window : globalThis);
