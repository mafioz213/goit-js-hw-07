// Задача 4. Форма логіна

const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', handleSubmit);

function handleSubmit(event) {
  // Не даємо сторінці перезавантажитися
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const data = {};

  // Збираємо значення полів у об'єкт: ключ — name інпута, значення — його текст
  for (const [key, value] of formData.entries()) {
    data[key] = value.trim();
  }

  // Якщо хоча б одне поле порожнє — попереджаємо і нічого не робимо
  if (data.email === '' || data.password === '') {
    alert('All form fields must be filled in');
    return;
  }

  console.log(data);
  form.reset();
}
