// Задача 5. Випадковий колір фону

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const changeColorBtn = document.querySelector('.change-color');
const colorText = document.querySelector('.color');

changeColorBtn.addEventListener('click', () => {
  const color = getRandomHexColor();

  // Один і той самий колір — і для фону, і для тексту в span
  document.body.style.backgroundColor = color;
  colorText.textContent = color;
});
