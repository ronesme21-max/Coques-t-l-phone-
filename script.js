const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const cartDrawer = document.querySelector("#cart-drawer");
const cartBackdrop = document.querySelector("#cart-backdrop");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const toast = document.querySelector(".toast");
const currency = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
const cart = [];
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 1800);
}

function openCart() {
  cartBackdrop.hidden = false;
  cartDrawer.inert = false;
  cartDrawer.setAttribute("aria-hidden", "false");
  cartDrawer.classList.add("open");
  document.body.classList.add("cart-open");
  document.querySelector("#close-cart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.inert = true;
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
  document.body.classList.remove("cart-open");
  cartButton.focus();
}

function renderCart() {
  const quantity = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 35 ? 0 : 3.9;
  cartCount.textContent = quantity;
  cartEmpty.hidden = quantity > 0;
  cartSummary.hidden = quantity === 0;
  cartItems.replaceChildren();

  cart.forEach((item, index) => {
    const row = document.createElement("article");
    row.className = "cart-item";
    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = item.name;
    const variation = document.createElement("p");
    variation.textContent = item.details;
    const controls = document.createElement("div");
    controls.className = "quantity-controls";
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.dataset.action = "decrease";
    decrease.dataset.index = index;
    decrease.setAttribute("aria-label", `Retirer un article ${item.name}`);
    decrease.textContent = "−";
    const count = document.createElement("span");
    count.textContent = item.quantity;
    const increase = document.createElement("button");
    increase.type = "button";
    increase.dataset.action = "increase";
    increase.dataset.index = index;
    increase.setAttribute("aria-label", `Ajouter un article ${item.name}`);
    increase.textContent = "+";
    controls.append(decrease, count, increase);
    details.append(name, variation, controls);
    const price = document.createElement("strong");
    price.textContent = currency.format(item.price * item.quantity);
    row.append(details, price);
    cartItems.append(row);
  });

  document.querySelector("#cart-subtotal").textContent = currency.format(subtotal);
  document.querySelector("#cart-shipping").textContent = shipping ? currency.format(shipping) : "Offerte";
  document.querySelector("#cart-total").textContent = currency.format(subtotal + shipping);
}

function addToCart(name, price, details = "") {
  const existing = cart.find((item) => item.name === name && item.details === details);
  if (existing) existing.quantity += 1;
  else cart.push({ name, price, details, quantity: 1 });
  renderCart();
  showToast(`${name} ajouté au panier`);
}

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.closest(".product");
    addToCart(product.dataset.name, Number(product.dataset.price));
  });
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = cart[Number(button.dataset.index)];
  if (button.dataset.action === "increase") item.quantity += 1;
  else if (--item.quantity === 0) cart.splice(Number(button.dataset.index), 1);
  renderCart();
});

cartButton.addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

const initialsInput = document.querySelector("#custom-initials");
const colorInput = document.querySelector("#custom-color");
const previewInitials = document.querySelector("#preview-initials");
const previewPhone = document.querySelector(".custom-phone");

initialsInput.addEventListener("input", () => {
  const initials = initialsInput.value.toUpperCase().slice(0, 3);
  initialsInput.value = initials;
  previewInitials.textContent = initials || "AM";
});
colorInput.addEventListener("change", () => {
  previewPhone.style.backgroundColor = colorInput.value;
});

document.querySelector("#customizer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const initials = initialsInput.value.trim().toUpperCase() || "AM";
  const model = document.querySelector("#custom-model").value;
  addToCart("Ma coque personnalisée", 34, `${initials} · ${model}`);
  openCart();
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  const paymentMethod = document.querySelector("#payment-method").value;
  if (!paymentMethod) {
    document.querySelector("#payment-method").focus();
    showToast("Choisissez un mode de paiement");
    return;
  }
  cart.splice(0, cart.length);
  renderCart();
  document.querySelector("#payment-method").value = "";
  closeCart();
  showToast(`Commande de démonstration confirmée · ${paymentMethod}`);
});
