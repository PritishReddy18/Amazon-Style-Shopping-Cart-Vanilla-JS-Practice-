import {cart, deleteOrder,saveUpdatedOrder, saveUpdatedQty} from '../data/cart.js';
import {products} from '../data/products.js';
import {formatMoney} from './utils/moneyFormat.js';

let checkoutHtml = '';

cart.forEach((cartItem) => {
  const productId = cartItem.productId;
  const matchingProduct = products.find((p) => p.id === productId);
  checkoutHtml += `
          <div class="cart-item-container js-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatMoney(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary" data-upd-id = ${matchingProduct.id}>
                    Update
                  </span>
                  <select class="select-upd-qty product-quantity-container-${matchingProduct.id}">
                    <option selected value="0">0</option>
                    <option value="1">1</option>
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
                  <span class="delete-quantity-link link-primary" data-del-id = '${matchingProduct.id}'>
                    Delete
                  </span>
                  <span class="delete-order-btn" data-product-id = '${matchingProduct.id}'>
                    ❌
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  `
})

const cartHtml = document.querySelector('.js-order-div');
cartHtml.innerHTML = checkoutHtml;
const delButton = document.querySelectorAll('.delete-quantity-link');

delButton.forEach((button) => {
  button.addEventListener('click', (e) => {
    const product = button.dataset.delId;
    const result = deleteOrder(product);
    if(result.status){
      removeContainer(product);
      if(cart.length === 0){
        e.preventDefault();
        window.location.href = '../nullcart/empty-order.html';
    }
    }else{
      updateQtyUi(product);
    }
  })
})

function removeContainer(productid){
  const container = document.querySelector(`.js-container-${productid}`)
  if (container){
    container.remove();
  }
}

function updateQtyUi(productid){
  const qtyText = document.querySelector(`.quantity-label-${productid}`);
  qtyText.textContent --;
}

const totalDelButton = document.querySelectorAll('.delete-order-btn');

totalDelButton.forEach((button) => {
  button.addEventListener('click', (e) => {
    const productid = button.dataset.productId;
    removeContainer(productid);
    saveUpdatedOrder(productid);
    if(cart.length === 0){
      e.preventDefault();
      window.location.href = '../nullcart/empty-order.html';
    }
  })
})

const updButton = document.querySelectorAll('.update-quantity-link');

updButton.forEach((button) => {
  button.addEventListener('click',() => {
    const updId = button.dataset.updId;
    const updatedQtnChanger = document.querySelector(`.product-quantity-container-${updId}`)
    const removeQty = document.querySelector(`.quantity-label-${updId}`);
    button.style.display = 'none';
    updatedQtnChanger.style.display = 'inline-block';
    removeQty.style.display = 'none';
    updatedQtnChanger.addEventListener('change',() => {
      const newQty = Number(updatedQtnChanger.value);
      removeQty.textContent = newQty;
      button.style.display = 'inline-block';
      updatedQtnChanger.style.display = 'none';
      removeQty.style.display = 'inline-block';
      saveUpdatedQty(updId,newQty)     
    })
  })
})