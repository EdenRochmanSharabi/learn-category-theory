/* Category Theory Learning — Quiz Component */

function createQuiz(container) {
  const options = container.querySelectorAll('.quiz-options li');
  const feedback = container.querySelector('.quiz-feedback');
  let answered = false;

  options.forEach(option => {
    option.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      const isCorrect = option.dataset.correct === 'true';

      options.forEach(o => {
        o.classList.add('disabled');
        if (o.dataset.correct === 'true') o.classList.add('correct');
      });

      if (!isCorrect) {
        option.classList.add('incorrect');
      }

      if (feedback) {
        const correctFeedback = feedback.dataset.correct || 'Correct!';
        const incorrectFeedback = feedback.dataset.incorrect || 'Not quite. Review the explanation above.';
        feedback.textContent = isCorrect ? correctFeedback : incorrectFeedback;
        feedback.classList.add('show', isCorrect ? 'correct' : 'incorrect');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.quiz').forEach(createQuiz);
});
