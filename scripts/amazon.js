import {cart,pushToCart} from '../data/cart.js';
import {products} from '../data/products.js';

let amazonProductsHtml = "";
const Html = document.querySelector('.products-grid');

products.forEach((product) => {
  amazonProductsHtml += `
          <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src=${product.image}>
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents /100).toFixed(2)}
          </div>

          <div class="product-quantity-container" data-qty-id = "${product.id}">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
  `;
})

Html.innerHTML = amazonProductsHtml;
const cartButton = document.querySelectorAll('.js-add-to-cart');
const cartAnchor = document.querySelector('.cart-button-for-me');
const cartQtyShown = document.querySelector('.cart-quantity');

function updQtyDisplay(){
  const totalQty = cart.reduce((sum,c) => {
    if(!c || typeof c.quantity !== 'number') return sum;
    return sum + c.quantity;
  },0);
  cartQtyShown.textContent = totalQty >=10 ? '9+' : totalQty;
  return totalQty;
}

function addToCart(){
  cartButton.forEach((button) => {
    button.addEventListener('click',() => {
      pushToCart(button);
      const totalQty = updQtyDisplay();
      console.log(cart);
      console.log(totalQty);
    })
  })
}

addToCart();
updQtyDisplay();

cartAnchor.addEventListener('click',(e) => {
  if(cart.length === 0){
    e.preventDefault();
    window.location.href = '../nullcart/empty-order.html';
  }
})