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
const previewInitials = document.querySelector("#preview-initials");
const customPreviewText = document.querySelector("#custom-preview-text");
const customizerPhone = document.querySelector("#customizer-phone");
const photoInput = document.querySelector("#case-photo");
const photoLayer = document.querySelector("#case-photo-layer");
const uploadLabel = document.querySelector("#upload-label");
const removePhotoButton = document.querySelector("#remove-photo");
let photoUrl = "";
let selectedColor = { name: "Nacre", value: "#eae3d4" };

function updateCustomizerDetails() {
  const model = document.querySelector("#custom-model").value;
  const material = document.querySelector("#custom-material").value;
  const finish = document.querySelector("#custom-finish").value;
  document.querySelector("#preview-model").textContent = model;
  document.querySelector("#preview-finish").textContent = `${material.replace(" souple", "")} · ${finish}`;
}

initialsInput.addEventListener("input", () => {
  const text = initialsInput.value.slice(0, 18);
  previewInitials.textContent = text;
  customPreviewText.textContent = text;
});

document.querySelectorAll(".color-swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    document.querySelectorAll(".color-swatch").forEach((option) => {
      const selected = option === swatch;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    selectedColor = { name: swatch.dataset.colorName, value: swatch.dataset.color };
    document.querySelector("#selected-color").textContent = selectedColor.name;
    customizerPhone.style.backgroundColor = selectedColor.value;
    document.querySelector(".custom-phone:not(.customizer-phone)").style.backgroundColor = selectedColor.value;
  });
});

document.querySelectorAll("#custom-model, #custom-material, #custom-finish").forEach((control) => {
  control.addEventListener("change", updateCustomizerDetails);
});

document.querySelector("#custom-type").addEventListener("change", (event) => {
  customizerPhone.dataset.type = event.target.value;
  document.querySelector(".custom-phone:not(.customizer-phone)").dataset.type = event.target.value;
});

photoInput.addEventListener("change", () => {
  const [file] = photoInput.files;
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("Choisissez un fichier image");
    photoInput.value = "";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showToast("La photo doit faire moins de 8 Mo");
    photoInput.value = "";
    return;
  }
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  photoLayer.style.backgroundImage = `url("${photoUrl}")`;
  photoLayer.hidden = false;
  uploadLabel.textContent = file.name;
  removePhotoButton.hidden = false;
});

removePhotoButton.addEventListener("click", () => {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = "";
  photoInput.value = "";
  photoLayer.style.backgroundImage = "";
  photoLayer.hidden = true;
  uploadLabel.textContent = "Ajouter une photo depuis votre appareil";
  removePhotoButton.hidden = true;
});

document.querySelector("#customizer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const initials = initialsInput.value.trim() || "Sans texte";
  const model = document.querySelector("#custom-model").value;
  const material = document.querySelector("#custom-material").value;
  const finish = document.querySelector("#custom-finish").value;
  const photo = photoInput.files[0] ? " · photo personnalisée" : "";
  addToCart("Ma coque personnalisée", 34, `${model} · ${material} · ${finish} · ${selectedColor.name} · ${initials}${photo}`);
  openCart();
});

const caseSlides = [...document.querySelectorAll(".case-slide")];
const slideButtons = [...document.querySelectorAll(".video-chapter")];
const slideshow = document.querySelector("#case-slideshow");
const slideshowToggle = document.querySelector("#slideshow-toggle");
const slideDuration = 5200;
let activeSlide = 0;
let slideshowTimer;
let slideshowPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showSlide(index) {
  activeSlide = (index + caseSlides.length) % caseSlides.length;
  caseSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === activeSlide;
    slide.hidden = !active;
    slide.classList.toggle("is-active", active);
    slideButtons[slideIndex].classList.toggle("is-active", active);
    slideButtons[slideIndex].setAttribute("aria-pressed", String(active));
  });
  const activeButton = slideButtons[activeSlide];
  document.querySelector("#video-step").textContent = `0${activeSlide + 1} / 0${caseSlides.length}`;
  document.querySelector("#slideshow-count").textContent = `0${activeSlide + 1} / 0${caseSlides.length}`;
  document.querySelector("#video-chapter-title").textContent = activeButton.dataset.title;
  document.querySelector("#video-chapter-description").textContent = activeButton.dataset.description;
  slideshow.classList.remove("is-playing");
  if (!slideshowPaused) requestAnimationFrame(() => slideshow.classList.add("is-playing"));
}

function stopSlideshow() {
  window.clearInterval(slideshowTimer);
  slideshow.classList.remove("is-playing");
}

function startSlideshow() {
  stopSlideshow();
  if (slideshowPaused) return;
  slideshow.classList.add("is-playing");
  slideshowTimer = window.setInterval(() => showSlide(activeSlide + 1), slideDuration);
}

function updateSlideshowToggle() {
  slideshowToggle.setAttribute("aria-pressed", String(slideshowPaused));
  slideshowToggle.setAttribute("aria-label", slideshowPaused ? "Reprendre le diaporama" : "Mettre le diaporama en pause");
  slideshowToggle.querySelector("span").textContent = slideshowPaused ? "▶" : "Ⅱ";
}

slideButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showSlide(index);
    startSlideshow();
  });
});

slideshowToggle.addEventListener("click", () => {
  slideshowPaused = !slideshowPaused;
  updateSlideshowToggle();
  startSlideshow();
});

updateSlideshowToggle();
showSlide(0);
startSlideshow();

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
