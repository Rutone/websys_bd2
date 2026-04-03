export const uid = (prefix = 'id') => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const getInitials = (name = '') => {
  const parts = name.trim().split(' ').filter(Boolean);
  if (!parts.length) return '?';
  return parts.slice(0, 2).map((item) => item[0].toUpperCase()).join('');
};

export const examScore = (exam, answers) => {
  if (!exam) return { score: 0, total: 0, percent: 0 };
  const total = exam.questions.length;
  let score = 0;
  exam.questions.forEach((question) => {
    const given = answers?.[question.id];
    if (String(given) === String(question.answer)) score += 1;
  });
  const percent = total ? Math.round((score / total) * 100) : 0;
  return { score, total, percent };
};
