const products = [
  {
    id: 1,
    name: "Піца Маргарита",
    category: "pizza",
    price: 249,
    icon: "🍕",
    description: "Класична піца з томатами, сиром моцарела та базиліком."
  },
  {
    id: 2,
    name: "Піца Пепероні",
    category: "pizza",
    price: 289,
    icon: "🍕",
    description: "Піца з пепероні, сиром, томатним соусом та спеціями."
  },
  {
    id: 3,
    name: "Cheese Burger",
    category: "burger",
    price: 179,
    icon: "🍔",
    description: "Соковитий бургер з котлетою, сиром, овочами та соусом."
  },
  {
    id: 4,
    name: "Double Burger",
    category: "burger",
    price: 239,
    icon: "🍔",
    description: "Подвійна котлета, подвійний сир, салат та фірмовий соус."
  },
  {
    id: 5,
    name: "Суші Філадельфія",
    category: "sushi",
    price: 329,
    icon: "🍣",
    description: "Роли з лососем, крем-сиром, огірком та рисом."
  },
  {
    id: 6,
    name: "Суші Каліфорнія",
    category: "sushi",
    price: 299,
    icon: "🍣",
    description: "Роли з крабом, авокадо, огірком та ікрою."
  },
  {
    id: 7,
    name: "Цезар з куркою",
    category: "salad",
    price: 199,
    icon: "🥗",
    description: "Салат з куркою, сиром, сухариками та соусом Цезар."
  },
  {
    id: 8,
    name: "Грецький салат",
    category: "salad",
    price: 169,
    icon: "🥗",
    description: "Овочі, сир фета, оливки та оливкова олія."
  },
  {
    id: 9,
    name: "Кола 0.5 л",
    category: "drink",
    price: 55,
    icon: "🥤",
    description: "Охолоджений газований напій."
  },
  {
    id: 10,
    name: "Апельсиновий сік",
    category: "drink",
    price: 75,
    icon: "🧃",
    description: "Свіжий апельсиновий сік."
  },
  {
    id: 11,
    name: "Шоколадний торт",
    category: "dessert",
    price: 119,
    icon: "🍰",
    description: "Ніжний шоколадний десерт з кремом."
  },
  {
    id: 12,
    name: "Морозиво",
    category: "dessert",
    price: 89,
    icon: "🍨",
    description: "Ванільне морозиво з шоколадним топінгом."
  }
];

const DELIVERY_PRICE = 60;

let currentCategory = "all";

function getCart() {
  return JSON.parse(localStorage.getItem("foodAppCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("foodAppCart", JSON.stringify(cart));
}

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (!cartCount) return;

  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartCount.textContent = totalCount;
}

function formatPrice(price) {
  return `${price} грн`;
}

function addToCart(productId) {
  const cart = getCart();
  const product = products.find(item => item.id === productId);

  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      icon: product.icon,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();

  alert(`${product.name} додано у кошик!`);
}

function renderProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image">${product.icon}</div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-btn" onclick="addToCart(${product.id})">
            Додати
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPopularProducts() {
  const popularProducts = document.getElementById("popularProducts");
  if (!popularProducts) return;

  const popular = products.slice(0, 4);

  popularProducts.innerHTML = popular.map(renderProductCard).join("");
}

function renderProducts() {
  const productsGrid = document.getElementById("productsGrid");
  const searchInput = document.getElementById("searchInput");

  if (!productsGrid) return;

  const searchText = searchInput ? searchInput.value.toLowerCase() : "";

  const filteredProducts = products.filter(product => {
    const categoryMatch =
      currentCategory === "all" || product.category === currentCategory;

    const searchMatch =
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText);

    return categoryMatch && searchMatch;
  });

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty">
        Нічого не знайдено. Спробуйте інший пошук.
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filteredProducts.map(renderProductCard).join("");
}

function changeQuantity(productId, value) {
  let cart = getCart();

  cart = cart.map(item => {
    if (item.id === productId) {
      return {
        ...item,
        quantity: item.quantity + value
      };
    }

    return item;
  });

  cart = cart.filter(item => item.quantity > 0);

  saveCart(cart);
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  let cart = getCart();

  cart = cart.filter(item => item.id !== productId);

  saveCart(cart);
  updateCartCount();
  renderCart();
}

function getCartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const grandTotal = document.getElementById("grandTotal");

  if (!cartItems) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty">
        Ваш кошик порожній. <br>
        <a href="menu.html">Перейти до асортименту</a>
      </div>
    `;

    if (cartTotal) cartTotal.textContent = formatPrice(0);
    if (grandTotal) grandTotal.textContent = formatPrice(0);

    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-icon">${item.icon}</div>

      <div class="cart-info">
        <h3>${item.name}</h3>
        <p>${formatPrice(item.price * item.quantity)}</p>
      </div>

      <div class="quantity">
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>

      <button class="remove-btn" onclick="removeFromCart(${item.id})">
        Видалити
      </button>
    </div>
  `).join("");

  const total = getCartTotal(cart);
  const finalTotal = total + DELIVERY_PRICE;

  if (cartTotal) cartTotal.textContent = formatPrice(total);
  if (grandTotal) grandTotal.textContent = formatPrice(finalTotal);
}

function setupFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      currentCategory = button.dataset.category;
      renderProducts();
    });
  });
}

function setupSearch() {
  const searchInput = document.getElementById("searchInput");

  if (!searchInput) return;

  searchInput.addEventListener("input", renderProducts);
}

function setupOrderForm() {
  const orderForm = document.getElementById("orderForm");

  if (!orderForm) return;

  orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
      alert("Кошик порожній. Спочатку додайте страви.");
      return;
    }

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const address = document.getElementById("customerAddress").value;
    const payment = document.getElementById("paymentMethod").value;
    const comment = document.getElementById("comment").value;

    const total = getCartTotal(cart) + DELIVERY_PRICE;

    alert(
      `Замовлення оформлено!\n\n` +
      `Ім'я: ${name}\n` +
      `Телефон: ${phone}\n` +
      `Адреса: ${address}\n` +
      `Оплата: ${payment}\n` +
      `Коментар: ${comment || "Немає"}\n\n` +
      `До оплати: ${total} грн`
    );

    localStorage.removeItem("foodAppCart");
    updateCartCount();
    renderCart();
    orderForm.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderPopularProducts();
  renderProducts();
  renderCart();

  setupFilters();
  setupSearch();
  setupOrderForm();
});