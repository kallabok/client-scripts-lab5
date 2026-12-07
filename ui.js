// Функции интерфейса: создают и обновляют элементы страницы.
// Данные приходят в аргументах, сам каталог этот модуль не хранит.
import { ALL_CATEGORIES } from './data.js';

// 4590 -> "4 590 ₽"
function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} ₽`;
}

// Карточка одного товара: название, категория, цена
function createProductCard(product) {
  const card = document.createElement('li');
  card.className = 'product-card';

  const name = document.createElement('h3');
  name.className = 'product-name';
  name.textContent = product.name;

  const category = document.createElement('p');
  category.className = 'product-category';
  category.textContent = product.category;

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = formatPrice(product.price);

  card.append(name, category, price);
  return card;
}

// Заменяет содержимое списка карточками переданных товаров
export function renderProducts(list, products) {
  list.replaceChildren(...products.map(createProductCard));
}

function createOption(value, text) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = text;
  return option;
}

// Заполняет выбор категории: сначала «Все», затем категории из каталога
export function renderCategoryOptions(select, categories) {
  const options = categories.map((category) => createOption(category, category));
  select.replaceChildren(createOption(ALL_CATEGORIES, 'Все'), ...options);
}

// Строка вида «Найдено: 3 из 12»
export function renderResultInfo(info, shown, total) {
  info.textContent = `Найдено: ${shown} из ${total}`;
}

// Сообщение «Товары не найдены» показывается, только когда список пуст
export function showEmptyMessage(message, isVisible) {
  message.hidden = !isVisible;
}
