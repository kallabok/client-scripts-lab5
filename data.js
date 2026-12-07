// Данные каталога. Хранятся прямо в файле: сервер и база данных не нужны.
// У каждого товара есть id, название, категория и цена в рублях.

// Значение пункта «Все» в выборе категории
export const ALL_CATEGORIES = 'all';

export const products = [
  { id: 1, name: 'Беспроводные наушники', category: 'Электроника', price: 4590 },
  { id: 2, name: 'Механическая клавиатура', category: 'Электроника', price: 6990 },
  { id: 3, name: 'Портативный аккумулятор', category: 'Электроника', price: 2190 },
  { id: 4, name: 'Чистый код', category: 'Книги', price: 1290 },
  { id: 5, name: 'Справочник по JavaScript', category: 'Книги', price: 1850 },
  { id: 6, name: 'Мастер и Маргарита', category: 'Книги', price: 540 },
  { id: 7, name: 'Худи с капюшоном', category: 'Одежда', price: 3290 },
  { id: 8, name: 'Футболка хлопковая', category: 'Одежда', price: 990 },
  { id: 9, name: 'Кроссовки беговые', category: 'Одежда', price: 5990 },
  { id: 10, name: 'Настольная лампа', category: 'Дом', price: 1790 },
  { id: 11, name: 'Плед шерстяной', category: 'Дом', price: 2490 },
  { id: 12, name: 'Кружка керамическая', category: 'Дом', price: 390 }
];

// Категории без повторов, в порядке появления в каталоге
export const categories = [...new Set(products.map((product) => product.category))];
