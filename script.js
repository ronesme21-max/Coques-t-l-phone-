const cartCount = document.querySelector(".cart-count");
const toast = document.querySelector(".toast");
let count = 0;
let toastTimer;

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = count;
    toast.classList.add("visible");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("visible");
    }, 1800);
  });
});

document.querySelector(".cart-button").addEventListener("click", () => {
  toast.textContent = count ? `${count} article${count > 1 ? "s" : ""} dans le panier` : "Votre panier est vide";
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("visible");
    toast.textContent = "Ajouté au panier";
  }, 1800);
});
