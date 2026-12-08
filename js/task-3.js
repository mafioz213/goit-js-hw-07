// Задача 3. Привітання за ім'ям

const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', event => {
  // Прибираємо пробіли по краях
  const name = event.currentTarget.value.trim();

  // Порожній рядок — це false, тоді підставляємо "Anonymous"
  nameOutput.textContent = name || 'Anonymous';
});
