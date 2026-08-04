const images = document.querySelectorAll('.grid-image');
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const closeBtn = document.querySelector('.close');

// Open modal when you click any product
const imageItems = document.querySelectorAll('.image-item');
imageItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('.grid-image');
    modal.style.display = 'flex'; // this opens it
    modalImage.src = img.src;
  });
});

// Cancel button
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none'; // this closes it
});

// Click outside image to cancel
modal.addEventListener('click', (e) => {
  if(e.target === modal) {
    modal.style.display = 'none'; // this also closes it
  }
});





closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});


window.addEventListener("load", function () {
  let notice = document.getElementById("notice");

  setTimeout(() => {
    notice.classList.add("hide");
  }, 10000); // 10 seconds
});

function showToast(message){
  let toast = document.getElementById("toast");
  toast.innerText = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}














// ========== CART SYSTEM START ==========
let cart = [];

function loadCart() {
    console.log("1. Loading cart..."); // DEBUG
    const savedCart = localStorage.getItem('flexitCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        console.log("2. Found saved cart:", cart); // DEBUG
    } else {
        console.log("2. No saved cart found"); // DEBUG
    }
    updateCart();
}

function saveCart() {
    console.log("3. Saving cart:", cart); // DEBUG
    localStorage.setItem('flexitCart', JSON.stringify(cart));
}

function addToCart(name, image, price) {
    const item = cart.find(i => i.image === image);
    if (item) { 
      item.qty += 1; 
    } else { 
      cart.push({ name, image, price, qty: 1 }); 
    }
    updateCart();
    saveCart(); 
}

function changeQty(name, amount) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.qty += amount;
        if (item.qty <= 0) cart = cart.filter(i => i.name !== name);
    }
    updateCart();
    saveCart(); 
}

function removeItem(name) {
    cart = cart.filter(i => i.name !== name);
    updateCart();
    saveCart(); 
}

function updateCart() {
    const cartItems = document.getElementById('cart-dropdown-items');
    const cartCount = document.getElementById('cart-count');
    if(!cartItems) return; 
    
    cartItems.innerHTML = '';
    let totalQty = 0;
    let totalPrice = 0;
    cart.forEach(item => { 
        totalQty += item.qty; 
        totalPrice += item.price * item.qty;
    }); 
    cartCount.textContent = totalQty;

    if(cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; padding: 10px;">Cart is empty</p>';
        return;
    }

    cart.forEach(item => {
        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}">
            <div>
                <p><strong>${item.name}</strong></p>
                <p>Qty: ${item.qty}</p>  <!-- CHANGED THIS LINE -->
                <button onclick="changeQty('${item.name}', -1)">-</button>
                <span> ${item.qty} </span>
                <button onclick="changeQty('${item.name}', 1)">+</button>
                <button onclick="removeItem('${item.name}')" style="background:red; color:white; border:none; padding:3px 6px; border-radius:4px; margin-left:5px;">Remove</button>
            </div>
        </div>`;
    });
    cartItems.innerHTML += `<div style="border-top:1px solid #ddd; padding-top:10px; font-weight:bold; text-align:right;">Total: ₦${totalPrice.toLocaleString()}</div>`;
}

function clearCart() { 
  cart = []; 
  updateCart(); 
  saveCart(); 
}

function toggleCart() {
    const dropdown = document.getElementById('cart-dropdown');
    if(dropdown) dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function bookNowWhatsApp() {
    if(cart.length === 0) { 
        alert("Your cart is empty!"); 
        return; 
    }
    let message = "Hello, I want to book these items:%0A%0A";
    cart.forEach(item => { 
        message += `*${item.name}* - Qty: ${item.qty}%0A`;
        message += `Image: ${window.location.origin}/${item.image}%0A%0A`;
    });
    message += `Thank you!`;
    const phoneNumber = "2347043527264";
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

document.addEventListener('click', function(event) {
    const container = document.querySelector('.cart-container');
    if (container && !container.contains(event.target)) {
        const dropdown = document.getElementById('cart-dropdown');
        if(dropdown) dropdown.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', loadCart);
// ========== CART SYSTEM END ==========