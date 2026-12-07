const translations = new Map([
  ["Navigation principale", ["Main navigation", "Navegación principal"]],
  ["Collection", ["Collection", "Colección"]],
  ["En vidéo", ["Videos", "Vídeos"]],
  ["Personnalisation", ["Customization", "Personalización"]],
  ["Notre histoire", ["Our story", "Nuestra historia"]],
  ["Langue", ["Language", "Idioma"]],
  ["SHIELD — Coques pour iPhone", ["SHIELD — iPhone Cases", "SHIELD — Fundas para iPhone"]],
  ["Ouvrir le panier", ["Open cart", "Abrir el carrito"]],
  ["Panier", ["Cart", "Carrito"]],
  ["Nouvelle collection", ["New collection", "Nueva colección"]],
  ["Votre téléphone mérite", ["Your phone deserves", "Tu teléfono merece"]],
  ["une belle", ["a beautiful", "una bonita"]],
  ["coque.", "case.", "funda."],
  ["Des accessoires conçus pour protéger, durer et refléter votre style — sans faire de compromis.", ["Accessories designed to protect, last, and reflect your style — with no compromises.", "Accesorios diseñados para proteger, durar y reflejar tu estilo, sin concesiones."]],
  ["Découvrir la collection", ["Explore the collection", "Descubrir la colección"]],
  ["Protection 360°", ["360° protection", "Protección 360°"]],
  ["Testée jusqu’à 2 m", ["Drop-tested up to 2 m", "Probada con caídas de hasta 2 m"]],
  ["Nos engagements", ["Our promises", "Nuestro compromiso"]],
  ["Livraison offerte", ["Free shipping", "Envío gratis"]],
  ["Dès 35 € d'achat", ["On orders over €35", "En pedidos superiores a 35 €"]],
  ["Qualité premium", ["Premium quality", "Calidad prémium"]],
  ["Matériaux durables", ["Durable materials", "Materiales duraderos"]],
  ["Fini à la main", ["Hand-finished", "Acabado a mano"]],
  ["Chaque détail compte", ["Every detail matters", "Cada detalle cuenta"]],
  ["La collection complète", ["The full collection", "La colección completa"]],
  ["Onze coques, onze styles", ["Eleven cases, eleven styles", "Once fundas, once estilos"]],
  ["Tous les modèles", ["All styles", "Todos los modelos"]],
  ["Nouveau", ["New", "Nuevo"]],
  ["Best-seller", ["Best seller", "Más vendido"]],
  ["Édition spéciale", ["Special edition", "Edición especial"]],
  ["Terracotta · silicone souple mat", ["Terracotta · soft matte silicone", "Terracota · silicona suave mate"]],
  ["Vert sauge · silicone souple, bords renforcés", ["Sage green · soft silicone, reinforced edges", "Verde salvia · silicona suave, bordes reforzados"]],
  ["Finition nacrée translucide · protection anti-rayures", ["Translucent pearlescent finish · scratch protection", "Acabado nacarado translúcido · protección antiarañazos"]],
  ["Noir profond · coque rigide anti-rayures", ["Deep black · scratch-resistant hard case", "Negro intenso · funda rígida antiarañazos"]],
  ["Bleu azur · silicone mat, prise en main douce", ["Azure blue · matte silicone, soft grip", "Azul celeste · silicona mate, tacto suave"]],
  ["Lilas poudré · finition satinée et bords souples", ["Powder lilac · satin finish and soft edges", "Lila empolvado · acabado satinado y bordes suaves"]],
  ["Transparent renforcé · laisse voir le téléphone", ["Reinforced clear case · show off your phone", "Transparente reforzada · deja ver el teléfono"]],
  ["Jaune pastel · silicone souple anti-choc", ["Pastel yellow · shock-absorbing soft silicone", "Amarillo pastel · silicona suave antigolpes"]],
  ["Rose poudré · coque rigide finition velours", ["Powder pink · hard case with a velvety finish", "Rosa empolvado · funda rígida con acabado aterciopelado"]],
  ["Vert profond · protection renforcée au quotidien", ["Deep green · extra protection for everyday use", "Verde intenso · protección reforzada para el día a día"]],
  ["Inspirée du Sénégal · teintes chaudes et protection renforcée", ["Inspired by Senegal · warm tones and extra protection", "Inspirada en Senegal · tonos cálidos y protección reforzada"]],
  ["La collection en mouvement", ["The collection in motion", "La colección en movimiento"]],
  ["De la couleur,", ["Colour that moves,", "Color en movimiento,"]],
  ["du mouvement.", ["made to stand out.", "para destacar."]],
  ["Des couleurs qui claquent, des détails qui bougent et une prise en main féminine pour imaginer votre prochaine coque.", ["Bold colours, moving details, and a feminine touch to inspire your next case.", "Colores vibrantes, detalles en movimiento y un toque femenino para imaginar tu próxima funda."]],
  ["Diaporama animé de coques colorées", ["Animated showcase of colourful cases", "Presentación animada de fundas coloridas"]],
  ["Main de femme tenant un smartphone", ["Woman's hand holding a smartphone", "Mano de mujer sosteniendo un teléfono"]],
  ["Une prise en main au féminin", ["A feminine touch in every grip", "Un agarre con un toque femenino"]],
  ["Photo : Nenad Stojkovic, CC BY 2.0", ["Photo: Nenad Stojkovic, CC BY 2.0", "Foto: Nenad Stojkovic, CC BY 2.0"]],
  ["Coque de téléphone tenue en main", ["Phone case held in hand", "Funda de teléfono sostenida en la mano"]],
  ["Sélection de coques et téléphones colorés", ["A selection of colourful cases and phones", "Selección de fundas y teléfonos de colores"]],
  ["Détail d'une coque de téléphone texturée", ["Close-up of a textured phone case", "Detalle de una funda de teléfono texturizada"]],
  ["Téléphone noir au design épuré", ["Black phone with a minimalist design", "Teléfono negro de diseño minimalista"]],
  ["Smartphone bleu présenté de près", ["Close-up of a blue smartphone", "Primer plano de un teléfono azul"]],
  ["Téléphone dans une teinte claire et délicate", ["Phone in a soft, delicate shade", "Teléfono en un tono claro y delicado"]],
  ["Téléphone protégé par une coque transparente", ["Phone protected by a clear case", "Teléfono protegido por una funda transparente"]],
  ["Téléphone coloré sur un fond lumineux", ["Colourful phone against a bright background", "Teléfono de colores sobre un fondo luminoso"]],
  ["Téléphone et accessoire rose poudré", ["Phone and powder-pink accessory", "Teléfono y accesorio rosa empolvado"]],
  ["Coque de téléphone vert foncé photographiée de près", ["Close-up of a dark green phone case", "Primer plano de una funda de teléfono verde oscuro"]],
  ["Coque de téléphone présentée dans un décor lumineux", ["Phone case photographed in a bright setting", "Funda de teléfono fotografiada en un entorno luminoso"]],
  ["Coque de téléphone présentée en main", ["Phone case held in hand", "Funda de teléfono sostenida en la mano"]],
  ["Téléphones et coques colorées présentés ensemble", ["Colourful phones and cases shown together", "Teléfonos y fundas de colores juntos"]],
  ["Détail d'une coque de téléphone et de ses finitions", ["Close-up of a phone case and its finish", "Detalle de una funda de teléfono y sus acabados"]],
  ["Une coque pensée pour vous accompagner", ["A case made to go wherever you do", "Una funda pensada para acompañarte"]],
  ["Des couleurs à porter au quotidien", ["Colours for every day", "Colores para el día a día"]],
  ["Des finitions soignées, jusque dans les détails", ["Thoughtful finishes, down to the details", "Acabados cuidados hasta el último detalle"]],
  ["Une coque à portée de main", ["A case close at hand", "Una funda siempre a mano"]],
  ["Souple et agréable à tenir, elle accompagne les gestes du quotidien sans alourdir votre téléphone.", ["Soft and comfortable to hold, it fits your everyday routine without adding bulk.", "Suave y cómoda de sostener, te acompaña a diario sin añadir volumen al teléfono."]],
  ["Votre couleur, votre style", ["Your colour, your style", "Tu color, tu estilo"]],
  ["Un éventail de teintes et une silhouette fine : choisissez la coque qui vous ressemble.", ["A range of shades and a slim profile: choose the case that feels like you.", "Una gama de tonos y un perfil fino: elige la funda que va contigo."]],
  ["Des finitions tout en détail", ["Finishes in detail", "Acabados al detalle"]],
  ["Découvrez la texture, les découpes précises et les finitions de nos coques.", ["Explore the texture, precise cut-outs, and finishes of our cases.", "Descubre la textura, los recortes precisos y los acabados de nuestras fundas."]],
  ["En main", ["In hand", "En mano"]],
  ["Les coloris", ["The colours", "Los colores"]],
  ["Les finitions", ["The finishes", "Los acabados"]],
  ["Chapitres de la démonstration", ["Product showcase chapters", "Secciones de la presentación"]],
  ["Créer ma coque", ["Create my case", "Crear mi funda"]],
  ["Création sur mesure", ["Made for you", "Creación a medida"]],
  ["Une coque", ["A case", "Una funda"]],
  ["qui vous ressemble.", ["that feels like you.", "que va contigo."]],
  ["Initiales, couleurs, motifs... Composez l'accessoire unique de votre téléphone.", ["Initials, colours, patterns... Create a one-of-a-kind accessory for your phone.", "Iniciales, colores, motivos... Crea un accesorio único para tu teléfono."]],
  ["Personnaliser ma coque", ["Customize my case", "Personalizar mi funda"]],
  ["À votre image", ["Made your way", "A tu manera"]],
  ["Composez votre coque", ["Design your case", "Diseña tu funda"]],
  ["Choisissez chaque détail et voyez le résultat prendre forme en direct.", ["Choose every detail and watch your design take shape.", "Elige cada detalle y mira cómo toma forma tu diseño."]],
  ["Votre téléphone", ["Your phone", "Tu teléfono"]],
  ["Matériau", ["Material", "Material"]],
  ["Silicone souple", ["Soft silicone", "Silicona flexible"]],
  ["Silicone · Mat", ["Silicone · Matte", "Silicona · Mate"]],
  ["Coque rigide", ["Hard case", "Funda rígida"]],
  ["Transparent renforcé", ["Reinforced clear", "Transparente reforzada"]],
  ["Finition", ["Finish", "Acabado"]],
  ["Mate", ["Matte", "Mate"]],
  ["Brillante", ["Glossy", "Brillante"]],
  ["Soft touch", ["Soft-touch", "Tacto suave"]],
  ["Couleur de la coque", ["Case colour", "Color de la funda"]],
  ["Nacre", ["Pearl", "Nácar"]],
  ["Sauge", ["Sage", "Salvia"]],
  ["Lilas poudré", ["Powder lilac", "Lila empolvado"]],
  ["Forêt", ["Forest", "Bosque"]],
  ["Texte au dos", ["Text on the back", "Texto en la parte trasera"]],
  ["facultatif", ["optional", "opcional"]],
  ["Initiales ou petit mot", ["Initials or a short message", "Iniciales o un mensaje corto"]],
  ["Style du texte", ["Text style", "Estilo del texto"]],
  ["Élégant", ["Elegant", "Elegante"]],
  ["Épuré", ["Minimal", "Minimalista"]],
  ["Manuscrit", ["Handwritten", "Manuscrito"]],
  ["Photo au dos", ["Photo on the back", "Foto en la parte trasera"]],
  ["JPG, PNG ou WEBP", ["JPG, PNG, or WEBP", "JPG, PNG o WEBP"]],
  ["Ajouter une photo depuis votre appareil", ["Add a photo from your device", "Añadir una foto desde tu dispositivo"]],
  ["Retirer la photo", ["Remove photo", "Eliminar foto"]],
  ["Ajouter ma création · 34 €", ["Add my design · €34", "Añadir mi diseño · 34 €"]],
  ["Votre panier", ["Your cart", "Tu carrito"]],
  ["Fermer le panier", ["Close cart", "Cerrar el carrito"]],
  ["Votre panier est encore vide.", ["Your cart is empty.", "Tu carrito está vacío."]],
  ["Sous-total", ["Subtotal", "Subtotal"]],
  ["Livraison", ["Shipping", "Envío"]],
  ["Offerte", ["Free", "Gratis"]],
  ["Total", ["Total", "Total"]],
  ["Mode de paiement", ["Payment method", "Método de pago"]],
  ["Choisir un mode de paiement", ["Choose a payment method", "Elige un método de pago"]],
  ["Carte bancaire", ["Credit or debit card", "Tarjeta bancaria"]],
  ["Confirmer la commande", ["Confirm order", "Confirmar pedido"]],
  ["Démo : aucun paiement réel ne sera effectué.", ["Demo: no real payment will be taken.", "Demostración: no se realizará ningún pago real."]],
  ["Ajouté au panier", ["Added to cart", "Añadido al carrito"]],
  ["ajouté au panier", ["added to cart", "añadido al carrito"]],
  ["Ajouter un article", ["Add one item", "Añadir una unidad"]],
  ["Retirer un article", ["Remove one item", "Quitar una unidad"]],
  ["Choisissez un fichier image", ["Choose an image file", "Elige un archivo de imagen"]],
  ["La photo doit faire moins de 8 Mo", ["The photo must be under 8 MB", "La foto debe pesar menos de 8 MB"]],
  ["Sans texte", ["No text", "Sin texto"]],
  ["Commande de démonstration confirmée", ["Demo order confirmed", "Pedido de demostración confirmado"]],
  ["Choisissez un mode de paiement", ["Choose a payment method", "Elige un método de pago"]]
].map(([source, english, spanish]) => [
  source,
  Array.isArray(english) ? { en: english[0], es: english[1] } : { en: english, es: spanish }
]));

let currentLanguage = "fr";
const textNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) textNodes.push({ node: textWalker.currentNode, source: textWalker.currentNode.nodeValue });
const translatableAttributes = [];
document.querySelectorAll("*").forEach((element) => {
  ["aria-label", "alt", "placeholder", "data-title", "data-description", "data-color-name"].forEach((name) => {
    if (element.hasAttribute(name)) translatableAttributes.push({ element, name, source: element.getAttribute(name) });
  });
});

function translate(source) {
  return translations.get(source)?.[currentLanguage] ?? source;
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = translate("SHIELD — Coques pour iPhone");
  textNodes.forEach(({ node, source }) => {
    const trimmed = source.trim();
    if (trimmed) node.nodeValue = source.replace(trimmed, translate(trimmed));
  });
  translatableAttributes.forEach(({ element, name, source }) => element.setAttribute(name, translate(source)));
  document.querySelectorAll(".add-button").forEach((button) => {
    const name = button.closest(".product").dataset.name;
    const label = currentLanguage === "en" ? `Add ${name} to cart` : currentLanguage === "es" ? `Añadir ${name} al carrito` : `Ajouter ${name} au panier`;
    button.setAttribute("aria-label", label);
  });
}

const languageSelect = document.querySelector("#language-select");
languageSelect.addEventListener("change", () => {
  applyLanguage(languageSelect.value);
  selectedColor.name = translate("Nacre");
  renderCart();
  showSlide(activeSlide);
});

const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const cartDrawer = document.querySelector("#cart-drawer");
const cartBackdrop = document.querySelector("#cart-backdrop");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const toast = document.querySelector(".toast");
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
    decrease.setAttribute("aria-label", `${translate("Retirer un article")} ${item.name}`);
    decrease.textContent = "−";
    const count = document.createElement("span");
    count.textContent = item.quantity;
    const increase = document.createElement("button");
    increase.type = "button";
    increase.dataset.action = "increase";
    increase.dataset.index = index;
    increase.setAttribute("aria-label", `${translate("Ajouter un article")} ${item.name}`);
    increase.textContent = "+";
    controls.append(decrease, count, increase);
    details.append(name, variation, controls);
    const price = document.createElement("strong");
    price.textContent = new Intl.NumberFormat(currentLanguage, { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(item.price * item.quantity);
    row.append(details, price);
    cartItems.append(row);
  });

  const currency = new Intl.NumberFormat(currentLanguage, { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
  document.querySelector("#cart-subtotal").textContent = currency.format(subtotal);
  document.querySelector("#cart-shipping").textContent = shipping ? currency.format(shipping) : translate("Offerte");
  document.querySelector("#cart-total").textContent = currency.format(subtotal + shipping);
}

function addToCart(name, price, details = "") {
  const existing = cart.find((item) => item.name === name && item.details === details);
  if (existing) existing.quantity += 1;
  else cart.push({ name, price, details, quantity: 1 });
  renderCart();
  showToast(`${name} ${translate("ajouté au panier")}`);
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
    showToast(translate("Choisissez un fichier image"));
    photoInput.value = "";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showToast(translate("La photo doit faire moins de 8 Mo"));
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
  uploadLabel.textContent = translate("Ajouter une photo depuis votre appareil");
  removePhotoButton.hidden = true;
});

document.querySelector("#customizer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const initials = initialsInput.value.trim() || translate("Sans texte");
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
applyLanguage("fr");
showSlide(0);

document.querySelector("#checkout-button").addEventListener("click", () => {
  const paymentMethod = document.querySelector("#payment-method").value;
  if (!paymentMethod) {
    document.querySelector("#payment-method").focus();
    showToast(translate("Choisissez un mode de paiement"));
    return;
  }
  cart.splice(0, cart.length);
  renderCart();
  document.querySelector("#payment-method").value = "";
  closeCart();
  showToast(`${translate("Commande de démonstration confirmée")} · ${paymentMethod}`);
});
