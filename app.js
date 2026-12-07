// Главный файл: подключает данные и функции интерфейса и обрабатывает события.
// Поиск, фильтр по категории и сортировка по цене работают вместе.
import { products, categories, ALL_CATEGORIES } from './data.js';
import { renderProducts, renderCategoryOptions, renderResultInfo, showEmptyMessage } from './ui.js';

// ---------- Элементы страницы ----------

const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const sortSelect = document.getElementById('sort');
const productList = document.getElementById('product-list');
const resultInfo = document.getElementById('result-info');
const emptyMessage = document.getElementById('empty-message');

// ---------- Отбор товаров ----------

// Товары для показа: сначала поиск и категория, потом сортировка
function getVisibleProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const sortType = sortSelect.value;

  // filter возвращает новый массив, поэтому порядок в каталоге не меняется
  const result = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(query);
    const matchesCategory = category === ALL_CATEGORIES || product.category === category;
    return matchesName && matchesCategory;
  });

  if (sortType === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (sortType === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}

// ---------- Обновление страницы ----------

function update() {
  const visible = getVisibleProducts();

  renderProducts(productList, visible);
  renderResultInfo(resultInfo, visible.length, products.length);
  showEmptyMessage(emptyMessage, visible.length === 0);
}

// ---------- Обработчики событий ----------

searchInput.addEventListener('input', update);
categorySelect.addEventListener('change', update);
sortSelect.addEventListener('change', update);

renderCategoryOptions(categorySelect, categories);
update();
