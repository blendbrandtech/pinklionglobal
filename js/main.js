/*
  SITE SETTINGS — update these before publishing.
  Use digits only for WhatsApp, including country code. Ghana example: 23324XXXXXXX
*/
const SITE_CONFIG = {
  whatsappNumber: "233530058818",
  currency: "GHS",
  companyName: "Pink Lion Global Links Company Limited",
};

let cart = [];
let activeFilter = "All";
const productGrid = document.getElementById("productGrid");
const cartOverlay = document.getElementById("cartOverlay");

function money(value) {
  return `${SITE_CONFIG.currency} ${Number(value || 0).toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
function productCard(p) {
  const priceText =
    Number(p.price) > 0
      ? `${money(p.price)} <small>/ ${p.unit}</small>`
      : `Price on enquiry <small>/ ${p.unit}</small>`;
  return `<article class="product-card">
    <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='.15'"><span class="stock-tag ${p.available ? "" : "out"}">${p.available ? "Available" : "Currently unavailable"}</span></div>
    <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p class="product-description">${p.description}</p><div class="product-price">${priceText}</div><button class="add-btn" data-add="${p.id}" ${p.available ? "" : "disabled"}>${p.available ? "Add to Order +" : "Unavailable"}</button></div>
  </article>`;
}
function renderProducts() {
  const query = document
    .getElementById("productSearch")
    .value.trim()
    .toLowerCase();
  const filtered = PRODUCTS.filter(
    (p) =>
      (activeFilter === "All" || p.category === activeFilter) &&
      `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query),
  );
  productGrid.innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : `<p class="cart-empty">No products found. Try another search.</p>`;
}
function addToCart(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p || !p.available) return;
  const existing = cart.find((x) => x.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...p, qty: 1 });
  renderCart();
}
function changeQty(id, delta) {
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((x) => x.id !== id);
  renderCart();
}
function renderCart() {
  const count = cart.reduce((n, p) => n + p.qty, 0);
  document.getElementById("cartCount").textContent = count;
  const total = cart.reduce((n, p) => n + (Number(p.price) || 0) * p.qty, 0);
  document.getElementById("cartTotal").textContent = money(total);
  document.getElementById("cartItems").innerHTML = cart.length
    ? cart
        .map(
          (p) => `<div class="cart-row">
    <img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${Number(p.price) > 0 ? money(p.price) : "Price to confirm"} / ${p.unit}</small>
    <div class="qty-controls"><button type="button" data-minus="${p.id}" aria-label="Decrease quantity">−</button><b>${p.qty}</b><button type="button" data-plus="${p.id}" aria-label="Increase quantity">+</button></div></div>
    <button class="remove-item" data-remove="${p.id}">Remove</button></div>`,
        )
        .join("")
    : `<div class="cart-empty">Your order is empty.<br>Browse the products and add items to begin.</div>`;
}
function openCart() {
  cartOverlay.classList.add("open");
  cartOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartOverlay.classList.remove("open");
  cartOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function whatsappUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.toggle("active", b === btn));
  renderProducts();
});
const categoryGrid = document.getElementById("categoryGrid");
if (categoryGrid)
  categoryGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-category]");
    if (!card) return;
    activeFilter = card.dataset.category;
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) =>
        b.classList.toggle("active", b.dataset.filter === activeFilter),
      );
    renderProducts();
  });
document
  .getElementById("productSearch")
  .addEventListener("input", renderProducts);
productGrid.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (b) addToCart(Number(b.dataset.add));
});
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", (e) => {
  if (e.target === cartOverlay) closeCart();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
});
document.getElementById("cartItems").addEventListener("click", (e) => {
  const plus = e.target.closest("[data-plus]"),
    minus = e.target.closest("[data-minus]"),
    remove = e.target.closest("[data-remove]");
  if (plus) changeQty(Number(plus.dataset.plus), 1);
  if (minus) changeQty(Number(minus.dataset.minus), -1);
  if (remove) {
    cart = cart.filter((p) => p.id !== Number(remove.dataset.remove));
    renderCart();
  }
});
document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length) {
    alert("Please add at least one product to your order.");
    return;
  }
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const location = document.getElementById("customerLocation").value.trim();
  const total = cart.reduce((n, p) => n + (Number(p.price) || 0) * p.qty, 0);
  const lines = cart.map(
    (p) =>
      `• ${p.name} — ${p.qty} ${p.unit}${Number(p.price) > 0 ? ` (${money(p.price * p.qty)})` : " (price to confirm)"}`,
  );
  const message = [
    `Hello ${SITE_CONFIG.companyName}, I would like to place an order.`,
    ``,
    `CUSTOMER DETAILS`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Delivery location: ${location}`,
    ``,
    `ORDER DETAILS`,
    ...lines,
    ``,
    `Estimated subtotal: ${money(total)}`,
    `Please confirm product availability, final pricing and delivery arrangements.`,
    `Thank you.`,
  ].join("\n");
  window.open(whatsappUrl(message), "_blank", "noopener");
});
const contactMessage = `Hello ${SITE_CONFIG.companyName}, I would like to make an enquiry about your frozen food products.`;
document.getElementById("contactWhatsApp").href = whatsappUrl(contactMessage);
document.getElementById("footerWhatsApp").href = whatsappUrl(contactMessage);
document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle"),
  mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
renderProducts();
renderCart();
