// ============ DATA ============
// Untuk memakai fotomu sendiri: isi field "image" dengan path/link ke file gambar,
// misalnya "images/noir-velours.jpg" atau URL penuh. Kosongkan ("") untuk memakai
// ilustrasi botol otomatis. Set "bestseller: true" agar produk muncul di section
// "Produk Favorit" di Beranda.
const PRODUCTS = [
  { id:"noir-velours",   name:"Noir Velours",   family:"oriental", familyLabel:"Oriental", notes:"Oud, amber hitam, vanila gelap",      price:980000,  color:"#3A2A2E", glow:"rgba(110,42,58,0.30)", desc:"Aroma malam yang dalam dan hangat, dibuka dengan oud pekat sebelum melunak menjadi amber dan vanila gelap yang menempel lama di kulit.", image:"images/noir-velours.png", bestseller:true },
  { id:"ambre-nocturne", name:"Ambre Nocturne",  family:"oriental", familyLabel:"Oriental", notes:"Kemenyan, tonka bean, kulit suede",    price:1050000, color:"#6E2A3A", glow:"rgba(110,42,58,0.34)", desc:"Karakter oriental yang penuh dan berwibawa — kemenyan dan tonka bean berpadu dengan kulit suede lembut, cocok untuk malam formal.", image:"images/ambre-nocturne.png", bestseller:false },
  { id:"iris-solaire",   name:"Iris Solaire",    family:"floral",   familyLabel:"Floral",   notes:"Iris, bunga jeruk, madu",             price:850000,  color:"#C9AD79", glow:"rgba(201,173,121,0.26)", desc:"Floral cerah dengan sentuhan bubuk iris yang lembut, dipadu bunga jeruk dan madu tipis — terasa seperti sinar matahari pagi.", image:"images/iris-solaire.png", bestseller:false },
  { id:"rose-cendree",   name:"Rosé Cendrée",    family:"floral",   familyLabel:"Floral",   notes:"Mawar Damaskus, kayu manis, musk",    price:890000,  color:"#8A3E4E", glow:"rgba(138,62,78,0.26)", desc:"Mawar Damaskus klasik yang diberi sentuhan kayu manis hangat, ditutup musk lembut yang membuatnya terasa modern, bukan kuno.", image:"images/rose-cendree.png", bestseller:true },
  { id:"cedre-blanc",    name:"Cèdre Blanc",     family:"woody",    familyLabel:"Woody",    notes:"Cedar, kayu putih, lumut",            price:820000,  color:"#6B6259", glow:"rgba(107,98,89,0.30)", desc:"Woody bersih dan tenang — cedar dan kayu putih dengan dasar lumut hutan, cocok dipakai harian tanpa berlebihan.", image:"images/cedre-blanc.png", bestseller:false },
  { id:"vetiver-argent", name:"Vetiver Argent",  family:"woody",    familyLabel:"Woody",    notes:"Vetiver, akar wangi, lada hitam",     price:870000,  color:"#565049", glow:"rgba(86,80,73,0.30)", desc:"Vetiver tajam dan berakar dalam, diberi sedikit lada hitam untuk kesan maskulin yang tegas namun tetap halus.", image:"images/vetiver-argent.png", bestseller:false },
  { id:"neroli-eclat",   name:"Néroli Éclat",    family:"fresh",    familyLabel:"Fresh",    notes:"Neroli, bergamot, teh hijau",         price:760000,  color:"#A9B79E", glow:"rgba(169,183,158,0.24)", desc:"Fresh ringan yang menyegarkan — neroli dan bergamot bertemu teh hijau, ideal untuk cuaca panas dan aktivitas siang hari.", image:"images/neroli-eclat.png", bestseller:true },
  { id:"musc-infini",    name:"Musc Infini",     family:"fresh",    familyLabel:"Fresh",    notes:"Musk putih, melati, aroma ozone",     price:790000,  color:"#D8CFC0", glow:"rgba(216,207,192,0.22)", desc:"Musk putih yang lembut dan 'bersih', dipadu melati tipis dan kesan ozone seperti udara setelah hujan.", image:"images/musc-infini.png", bestseller:false },
  { id:"santal-dore",    name:"Santal Doré",     family:"woody",    familyLabel:"Woody",    notes:"Sandalwood, saffron, madu",           price:940000,  color:"#C9AD79", glow:"rgba(201,173,121,0.28)", desc:"Sandalwood krem yang kaya, diberi saffron hangat dan sentuhan madu — mewah tanpa terasa berat.", image:"images/santal-dore.png", bestseller:true },
  { id:"velvet-oud",     name:"Velvet Oud",      family:"oriental", familyLabel:"Oriental", notes:"Oud, rose, patchouli",               price:1120000, color:"#4A2530", glow:"rgba(74,37,48,0.32)", desc:"Oud paling intens dalam koleksi, dilembutkan oleh rose dan patchouli — untuk momen yang ingin benar-benar diingat.", image:"images/velvet-oud.png", bestseller:false }
];

const SHIPPING_FLAT = 25000;

const PYRAMID_DATA = {
  top: {
    title: "Notes Puncak",
    desc: "Kesan pertama yang menyambut — ringan, segar, dan cepat menguap dalam 15 menit pertama.",
    notes: ["Bergamot Kalabria", "Lada Pink", "Kulit Jeruk Bali"]
  },
  heart: {
    title: "Notes Jantung",
    desc: "Karakter utama parfum muncul begitu notes puncak memudar, bertahan selama beberapa jam.",
    notes: ["Oud Kalimantan", "Mawar Damaskus", "Melati Sambac"]
  },
  base: {
    title: "Notes Dasar",
    desc: "Fondasi yang tertinggal di kulit — hangat dan dalam, serta paling lama menempel di pakaian.",
    notes: ["Vanila Amber", "Musk Putih", "Kayu Sandal"]
  }
};

// ============ STATE ============
let cart = {}; // id -> qty
let activeFilter = "all";
let searchQuery = "";

// Akun disimulasikan di browser (tanpa server). Data hilang saat halaman di-reload.
let accounts = []; // {name, email, password}
let currentUser = null; // {name, email}
let pendingCheckout = false;

// ============ HELPERS ============
function formatRupiah(n){ return "Rp " + n.toLocaleString("id-ID"); }
function findProduct(id){ return PRODUCTS.find(p => p.id === id); }

function bottleSVG(color, size=90){
  const h = size * 1.33;
  return `
  <svg viewBox="0 0 120 160" width="${size}" height="${h}">
    <rect x="46" y="8" width="28" height="18" rx="3" fill="#C9AD79" opacity="0.9"/>
    <rect x="50" y="0" width="20" height="12" rx="2" fill="#29262B"/>
    <path d="M36 26 Q36 20 46 20 L74 20 Q84 20 84 26 L94 130 Q94 150 74 150 L46 150 Q26 150 26 130 Z"
      fill="rgba(243,239,231,0.06)" stroke="${color}" stroke-width="1.4"/>
    <rect x="34" y="80" width="52" height="66" fill="${color}" opacity="0.6"/>
  </svg>`;
}

// Returns real product photo if p.image is set, otherwise the illustrated bottle.
function productVisual(p, size=90){
  if(p.image && p.image.trim() !== ""){
    return `<img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy">`;
  }
  return bottleSVG(p.color, size);
}

// ============ SHARED PRODUCT CARD ============
function productCardHTML(p, opts={}){
  const idx = PRODUCTS.indexOf(p) + 1;
  const idxStr = idx < 10 ? "0" + idx : idx;
  const badge = opts.badge ? `<span class="card__badge">${opts.badge}</span>` : "";
  return `
  <article class="card" data-open="${p.id}">
    <div class="card__art" style="--card-glow:${p.glow}">
      <span class="card__index">No. ${idxStr}</span>
      ${badge}
      ${productVisual(p)}
    </div>
    <div class="card__body">
      <span class="card__family">${p.familyLabel}</span>
      <h3 class="card__name">${p.name}</h3>
      <p class="card__notes">${p.notes}</p>
      <div class="card__footer">
        <span class="card__price">${formatRupiah(p.price)}</span>
        <button class="card__add" data-add="${p.id}">+ Keranjang</button>
      </div>
    </div>
  </article>`;
}

function wireUpCards(wrap){
  wrap.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.add);
      btn.textContent = "Ditambahkan";
      btn.classList.add("is-added");
      setTimeout(() => {
        btn.textContent = "+ Keranjang";
        btn.classList.remove("is-added");
      }, 1200);
    });
  });

  wrap.querySelectorAll("[data-open]").forEach(card => {
    card.addEventListener("click", () => {
      location.hash = "produk/" + card.dataset.open;
    });
  });
}

// ============ PRODUCTS (PRODUK SECTION) ============
function renderProducts(){
  const wrap = document.getElementById("products");
  let list = activeFilter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.family === activeFilter);
  if(searchQuery.trim() !== ""){
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.notes.toLowerCase().includes(q) ||
      p.familyLabel.toLowerCase().includes(q)
    );
  }

  if(list.length === 0){
    wrap.innerHTML = `<div class="no-results">Tidak ada aroma yang cocok. Coba kata kunci lain.</div>`;
    return;
  }

  wrap.innerHTML = list.map(p => productCardHTML(p)).join("");
  wireUpCards(wrap);
}

// ============ BESTSELLER (BERANDA) ============
function renderBestsellers(){
  const wrap = document.getElementById("bestsellers");
  const list = PRODUCTS.filter(p => p.bestseller);
  wrap.innerHTML = list.map(p => productCardHTML(p, { badge: "Best Seller" })).join("");
  wireUpCards(wrap);
}

function initFilters(){
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });
}

function initSearch(){
  const input = document.getElementById("searchInput");
  input.addEventListener("input", () => {
    searchQuery = input.value;
    renderProducts();
  });

  document.getElementById("searchBtn").addEventListener("click", () => {
    location.hash = "produk";
    setTimeout(() => input.focus(), 350);
  });
}

// ============ CART LOGIC ============
function addToCart(id){
  cart[id] = (cart[id] || 0) + 1;
  updateCartCount();
  renderCart();
  showToast(`${findProduct(id).name} ditambahkan ke keranjang`);
}

function changeQty(id, delta){
  if(!cart[id]) return;
  cart[id] += delta;
  if(cart[id] <= 0) delete cart[id];
  updateCartCount();
  renderCart();
}

function removeFromCart(id){
  delete cart[id];
  updateCartCount();
  renderCart();
  showToast("Produk dihapus dari keranjang");
}

function updateCartCount(){
  const total = Object.values(cart).reduce((a,b) => a+b, 0);
  document.getElementById("cartCount").textContent = total;
}

function cartSubtotal(){
  return Object.entries(cart).reduce((sum, [id, qty]) => sum + findProduct(id).price * qty, 0);
}

function renderCart(){
  const wrap = document.getElementById("cartItems");
  const ids = Object.keys(cart);
  const checkoutBtn = document.getElementById("checkoutBtn");

  if(ids.length === 0){
    wrap.innerHTML = `<div class="cart-empty">Keranjangmu masih kosong.<br><a href="#produk">Lihat semua produk →</a></div>`;
    checkoutBtn.disabled = true;
  } else {
    wrap.innerHTML = ids.map(id => {
      const p = findProduct(id);
      const qty = cart[id];
      return `
      <div class="cart-row" data-row="${id}">
        <div class="cart-row__art">${productVisual(p, 70)}</div>
        <div>
          <span class="cart-row__family">${p.familyLabel}</span>
          <div class="cart-row__name">${p.name}</div>
        </div>
        <div class="cart-row__qty">
          <button class="qty-btn" data-dec="${id}" aria-label="Kurangi">−</button>
          <span class="qty-val">${qty}</span>
          <button class="qty-btn" data-inc="${id}" aria-label="Tambah">+</button>
        </div>
        <div class="cart-row__right">
          <span class="cart-row__price">${formatRupiah(p.price * qty)}</span>
          <button class="cart-row__remove" data-remove="${id}">Hapus</button>
        </div>
      </div>`;
    }).join("");

    wrap.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.inc, 1)));
    wrap.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.dec, -1)));
    wrap.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => removeFromCart(b.dataset.remove)));
    checkoutBtn.disabled = false;
  }

  const subtotal = cartSubtotal();
  const shipping = ids.length ? SHIPPING_FLAT : 0;
  document.getElementById("cartSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("cartShipping").textContent = formatRupiah(shipping);
  document.getElementById("cartTotal").textContent = formatRupiah(subtotal + shipping);
}

function performCheckout(){
  const orderId = "SCT-" + Math.floor(100000 + Math.random()*900000);
  const total = cartSubtotal() + SHIPPING_FLAT;
  document.getElementById("checkoutMsg").textContent =
    `Pesanan berhasil dibuat — No. ${orderId}, total ${formatRupiah(total)}. Tim kami akan menghubungimu untuk konfirmasi pembayaran.`;
  cart = {};
  updateCartCount();
  renderCart();
  showToast("Checkout berhasil! Cek email untuk instruksi pembayaran.");
}

function initCheckout(){
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if(Object.keys(cart).length === 0) return;

    if(!currentUser){
      pendingCheckout = true;
      showToast("Silakan masuk atau buat akun dulu untuk checkout");
      location.hash = "akun";
      return;
    }
    performCheckout();
  });
}

// ============ PRODUCT DETAIL (halaman terpisah via hash) ============
let detailQty = 1;
let currentDetailId = null;

function openProductDetail(id){
  const p = findProduct(id);
  if(!p) return;
  currentDetailId = id;
  detailQty = 1;

  document.getElementById("detailArt").style.setProperty("--card-glow", p.glow);
  document.getElementById("detailArt").innerHTML = productVisual(p, 160);
  document.getElementById("detailFamily").textContent = p.familyLabel;
  document.getElementById("detailName").textContent = p.name;
  document.getElementById("detailNotes").textContent = p.notes;
  document.getElementById("detailDesc").textContent = p.desc;
  document.getElementById("detailPrice").textContent = formatRupiah(p.price);
  document.getElementById("detailQtyVal").textContent = detailQty;

  document.querySelector("main").style.display = "none";
  document.getElementById("productDetail").classList.add("is-active");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function closeProductDetail(){
  currentDetailId = null;
  document.querySelector("main").style.display = "";
  document.getElementById("productDetail").classList.remove("is-active");
}

function initDetailPage(){
  document.getElementById("detailQtyInc").addEventListener("click", () => {
    detailQty++;
    document.getElementById("detailQtyVal").textContent = detailQty;
  });
  document.getElementById("detailQtyDec").addEventListener("click", () => {
    if(detailQty > 1) detailQty--;
    document.getElementById("detailQtyVal").textContent = detailQty;
  });
  document.getElementById("detailAddBtn").addEventListener("click", () => {
    if(!currentDetailId) return;
    cart[currentDetailId] = (cart[currentDetailId] || 0) + detailQty;
    updateCartCount();
    renderCart();
    showToast(`${findProduct(currentDetailId).name} (${detailQty}x) ditambahkan ke keranjang`);
  });
  document.getElementById("detailBack").addEventListener("click", (e) => {
    e.preventDefault();
    location.hash = "produk";
  });
}

function showView(view){
  ["beranda", "produk", "cart", "akun"].forEach(v => {
    document.getElementById("view-" + v).classList.toggle("is-active", v === view);
  });
}

const BERANDA_ANCHORS = ["hero", "favorit", "tentang", "piramida", "kontak"];

function handleRoute(){
  const hash = location.hash.replace("#", "");

  if(hash.startsWith("produk/")){
    const id = hash.replace("produk/", "");
    if(findProduct(id)){ openProductDetail(id); return; }
  }
  closeProductDetail();

  if(hash === "produk"){
    showView("produk");
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if(hash === "cart"){
    showView("cart");
    renderCart();
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if(hash === "akun"){
    showView("akun");
    window.scrollTo({ top: 0, behavior: "auto" });
  } else {
    showView("beranda");
    if(BERANDA_ANCHORS.includes(hash)){
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if(el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }
}

function initRouting(){
  window.addEventListener("hashchange", handleRoute);
  handleRoute();
}

// ============ PIRAMIDA AROMA ============
function initPyramid(){
  const layers = document.querySelectorAll(".pyr-layer");
  const detailPanel = document.getElementById("pyramidDetail");
  const titleEl = document.getElementById("pyrDetailTitle");
  const descEl = document.getElementById("pyrDetailDesc");
  const notesEl = document.getElementById("pyrDetailNotes");

  function setLayer(key){
    const data = PYRAMID_DATA[key];
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    notesEl.innerHTML = data.notes.map(n => `<li>${n}</li>`).join("");
    layers.forEach(l => l.classList.toggle("is-active", l.dataset.layer === key));

    detailPanel.classList.remove("is-swapping");
    void detailPanel.offsetWidth; // restart animation
    detailPanel.classList.add("is-swapping");
  }

  layers.forEach(layer => {
    layer.addEventListener("mouseenter", () => setLayer(layer.dataset.layer));
    layer.addEventListener("click", () => setLayer(layer.dataset.layer));
    layer.addEventListener("focus", () => setLayer(layer.dataset.layer));
  });

  setLayer("top");
}

// ============ AKUN (login/daftar disimulasikan di browser) ============
function updateAccountUI(){
  const authBox = document.getElementById("authBox");
  const accountBox = document.getElementById("accountBox");
  const dot = document.getElementById("accountDot");

  if(currentUser){
    authBox.style.display = "none";
    accountBox.classList.add("is-active");
    document.getElementById("accountName").textContent = `Halo, ${currentUser.name}`;
    document.getElementById("accountEmail").textContent = currentUser.email;
    dot.classList.add("is-active");
  } else {
    authBox.style.display = "block";
    accountBox.classList.remove("is-active");
    dot.classList.remove("is-active");
  }
}

function handlePostLogin(){
  if(pendingCheckout){
    pendingCheckout = false;
    location.hash = "cart";
    setTimeout(() => {
      if(Object.keys(cart).length > 0) performCheckout();
    }, 400);
  }
}

function initAuth(){
  const tabs = document.querySelectorAll(".auth-tab");
  const forms = document.querySelectorAll(".auth-form");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      forms.forEach(f => f.classList.toggle("is-active", f.dataset.form === tab.dataset.tab));
    });
  });

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const match = accounts.find(a => a.email === email && a.password === password);
    const msg = document.getElementById("loginMsg");

    if(!match){
      msg.textContent = "Email atau password salah, atau akun belum terdaftar.";
      return;
    }
    currentUser = { name: match.name, email: match.email };
    msg.textContent = "";
    document.getElementById("loginForm").reset();
    updateAccountUI();
    showToast(`Selamat datang kembali, ${currentUser.name}!`);
    handlePostLogin();
  });

  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const msg = document.getElementById("registerMsg");

    if(accounts.some(a => a.email === email)){
      msg.textContent = "Email ini sudah terdaftar. Coba masuk saja.";
      return;
    }
    accounts.push({ name, email, password });
    currentUser = { name, email };
    msg.textContent = "";
    document.getElementById("registerForm").reset();
    updateAccountUI();
    showToast(`Akun berhasil dibuat. Selamat datang, ${name}!`);
    handlePostLogin();
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    currentUser = null;
    updateAccountUI();
    showToast("Kamu telah keluar.");
  });
}

// ============ SIDEBAR ============
function openSidebar(){
  document.getElementById("sidebar").classList.add("is-open");
  document.getElementById("overlay").classList.add("is-visible");
}
function closeSidebar(){
  document.getElementById("sidebar").classList.remove("is-open");
  document.getElementById("overlay").classList.remove("is-visible");
}
function initSidebar(){
  document.getElementById("menuBtn").addEventListener("click", openSidebar);
  document.getElementById("sidebarClose").addEventListener("click", closeSidebar);
  document.querySelectorAll(".sidebar-link").forEach(link => {
    link.addEventListener("click", closeSidebar);
  });
}

// ============ SHARED OVERLAY / ESC ============
function initOverlay(){
  document.getElementById("overlay").addEventListener("click", closeSidebar);
  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closeSidebar();
  });
}

// ============ CONTACT FORM ============
function initContact(){
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("contactMsg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "Terima kasih! Pesanmu sudah kami terima dan akan dibalas dalam 1x24 jam.";
    form.reset();
  });
}

// ============ TOAST ============
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

// ============ INIT ============
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderBestsellers();
  renderCart();
  initFilters();
  initSearch();
  initPyramid();
  initSidebar();
  initOverlay();
  initContact();
  initCheckout();
  initAuth();
  initDetailPage();
  initRouting();
  updateCartCount();
  updateAccountUI();
});
