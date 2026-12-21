
const products = [
  {
    id: 1,
    name: "The Everyday Tote",
    price: 4500,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"
  },
  {
    id: 2,
    name: "Classic Shoulder Bag",
    price: 3800,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
  },
  {
    id: 3,
    name: "The Mini Classic",
    price: 3200,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=700"
  },
  {
    id: 4,
    name: "Elegant Evening Bag",
    price: 5200,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700"
  }
];

let cart = JSON.parse(localStorage.getItem("bagBarCart") || "[]");

function renderProducts() {
  document.getElementById("products").innerHTML =
    products.map(p => `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Rs. ${p.price.toLocaleString("en-PK")}</p>
        <button onclick="addToCart(${p.id})">
          ADD TO BAG +
        </button>
      </div>
    `).join("");
}

function saveCart() {
  localStorage.setItem("bagBarCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }

  saveCart();
  toggleCart(true);
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;
  cart = cart.filter(p => p.quantity > 0);
  saveCart();
}

function renderCart() {
  const count = cart.reduce((sum, p) => sum + p.quantity, 0);
  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  document.getElementById("count").textContent = count;
  document.getElementById("total").textContent =
    total.toLocaleString("en-PK");

  document.getElementById("cart-items").innerHTML =
    cart.length ? cart.map(p => `
      <div style="padding:15px 0;border-bottom:1px solid #ddd">
        <h3>${p.name}</h3>
        <p>Rs. ${p.price.toLocaleString("en-PK")}</p>
        <button onclick="changeQuantity(${p.id},-1)">−</button>
        ${p.quantity}
        <button onclick="changeQuantity(${p.id},1)">+</button>
      </div>
    `).join("") : "<p>Your bag is empty.</p>";
}

function toggleCart(forceOpen = false) {
  const cartElement = document.getElementById("cart");

  if (forceOpen) {
    cartElement.classList.add("open");
  } else {
    cartElement.classList.toggle("open");
  }
}

function checkout() {
  if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    return;
  }

  alert("Your cart is ready! Checkout page coming next.");
}

renderProducts();
renderCart();

