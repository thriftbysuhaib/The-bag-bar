
// =================================
// THE BAG BAR - MAIN JAVASCRIPT
// =================================

// REAL PRODUCT COLLECTION

const products = [
  {
    id: 1,
    name: "The Signature Bag",
    price: 2000,
    image: "bag1-2.jpeg.jpg",
    images: [
      "bag1-2.jpeg.jpg",
      "bag1-3.jpeg.jpg",
      "bag1-4.jpeg.jpg",
      "bag1-5.jpeg.jpg",
      "bag1-6.jpeg.jpg"
    ]
  }
];

// SHOPPING CART

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("bagBarCart") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

// DISPLAY PRODUCTS

function renderProducts() {
  const container = document.getElementById("products");

  if (!container) return;

  container.innerHTML = products.map(product => `
    <div class="product">

      <a href="product.html?id=${product.id}">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >
      </a>

      <h3>${product.name}</h3>

      <p>Rs. ${product.price.toLocaleString("en-PK")}</p>

      <a href="product.html?id=${product.id}">
        <button type="button">VIEW PRODUCT ↗</button>
      </a>

      <button onclick="addToCart(${product.id})">
        ADD TO BAG +
      </button>

    </div>
  `).join("");
}

// SAVE CART

function saveCart() {
  localStorage.setItem("bagBarCart", JSON.stringify(cart));
  renderCart();
}

// ADD TO CART

function addToCart(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  toggleCart(true);
}

// CHANGE QUANTITY

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.quantity += amount;

  cart = cart.filter(p => p.quantity > 0);

  saveCart();
}

// REMOVE PRODUCT

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  saveCart();
}

// DISPLAY CART

function renderCart() {
  const countElement = document.getElementById("count");
  const totalElement = document.getElementById("total");
  const itemsElement = document.getElementById("cart-items");

  const count = cart.reduce(
    (sum, p) => sum + p.quantity, 0
  );

  const total = cart.reduce(
    (sum, p) => sum + p.price * p.quantity, 0
  );

  if (countElement) {
    countElement.textContent = count;
  }

  if (totalElement) {
    totalElement.textContent = total.toLocaleString("en-PK");
  }

  if (itemsElement) {
    itemsElement.innerHTML = cart.length
      ? cart.map(p => `
        <div class="cart-item">
          <div>
            <strong>${p.name}</strong>
            <p>Rs. ${p.price.toLocaleString("en-PK")}</p>

            <button onclick="changeQuantity(${p.id}, -1)">−</button>
            ${p.quantity}
            <button onclick="changeQuantity(${p.id}, 1)">+</button>

            <button onclick="removeFromCart(${p.id})">
              REMOVE
            </button>
          </div>
        </div>
      `).join("")
      : "<p>Your shopping bag is empty.</p>";
  }
}

// OPEN AND CLOSE CART

function toggleCart(forceOpen = false) {
  const cartElement = document.getElementById("cart");

  if (!cartElement) return;

  if (forceOpen) {
    cartElement.classList.add("open");
  } else {
    cartElement.classList.toggle("open");
  }
}

// CHECKOUT

function checkout() {
  if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    return;
  }

  window.location.href = "checkout.html";
}

// INITIALIZE WEBSITE

renderProducts();
renderCart();

