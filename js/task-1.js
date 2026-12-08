// Задача 1. Категорії списку

// Знаходимо всі категорії (елементи li.item усередині ul#categories)
const categories = document.querySelectorAll('#categories .item');

console.log(`Number of categories: ${categories.length}`);

// Для кожної категорії виводимо назву (h2) і кількість вкладених li
categories.forEach(category => {
  const title = category.querySelector('h2').textContent;
  const elementsCount = category.querySelectorAll('ul li').length;

  console.log(`Category: ${title}`);
  console.log(`Elements: ${elementsCount}`);
});
