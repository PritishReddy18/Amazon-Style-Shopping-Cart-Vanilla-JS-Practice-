export let cart = getStoredItems();

function storeCartItems(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

function getStoredItems(){
  return JSON.parse(localStorage.getItem('cart')) || [];
}

export function pushToCart(button){
  const productId = button.dataset.productId;
  const productQtyContainer = document.querySelector(`.product-quantity-container[data-qty-id="${productId}"]`)
  const productQty = productQtyContainer.querySelector('select').value;
  const productExists = cart.find(c => c.productId === productId);
  if (productExists) {
    productExists.quantity += Number(productQty);
  }else{
    cart.push({
    productId : productId,
    quantity : Number(productQty)
  })
  }
  storeCartItems();
}

export function deleteOrder(productid){
  const item = cart.find((c) => c.productId === productid);
  if(!item) return {status : false};
  if(item.quantity > 1){
    item.quantity --;
    localStorage.setItem('cart', JSON.stringify(cart));
    return {status : false};
  }else{
    saveUpdatedOrder(productid);
    return {status : true};
  }
}

export function saveUpdatedOrder(productid){
  const newCart = cart.filter((c) => c.productId !== productid);
  cart.splice(0,cart.length,...newCart);
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function saveUpdatedQty(productid,realQuantity){
  const newCart = cart.find((c) => c.productId === productid);
  if(!newCart) return;
  newCart.quantity = realQuantity;
  localStorage.setItem('cart', JSON.stringify(cart));
}