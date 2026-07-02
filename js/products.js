const grid = document.querySelector('.products__grid');
const buttons = document.querySelectorAll('.product-place');
import { productsData } from "./data.js";

const placeTranslation = {
  'france': 'Франция',
  'germany': 'Германия',
  'england': 'Англия'
};

let selectedCountry = 'france';

function renderProducts(item) {
  return item.forEach(product => {
  const productElement = document.createElement('div');
  productElement.classList.add('product');
  productElement.innerHTML = `
    <img src="${product.image}" alt="${product.title}">
    <p class="product__artist">${product.artist}</p>
    <h3>${product.title}</h3>
    <p class="product__info">${product.info}</p>
    <p class="product__price">${product.price} ₽</p>
    <button class="product__button">В корзину</button>
  `;
  grid.appendChild(productElement);
});
}

renderProducts(productsData.filter(product => product.place === placeTranslation[selectedCountry]));

buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(btn => btn.classList.remove('product-place__active'));
    button.classList.add('product-place__active');
    selectedCountry = button.id;
    const filteredProducts = productsData.filter(product => product.place === placeTranslation[selectedCountry]);
    grid.innerHTML = '';
    renderProducts(filteredProducts);
  });
});



