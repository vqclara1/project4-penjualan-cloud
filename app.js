// ============================================================
// SOLECLOUD STORE - APLIKASI E-COMMERCE TOKO SEPATU
// ============================================================

const CATEGORIES = [
  "Semua",
  "Sneakers",
  "Running",
  "Formal & Loafers",
  "Sandal & Slip-On",
  "Basketball & Sport"
];

const ORDER_STATUSES = [
  "Menunggu Konfirmasi",
  "Diproses",
  "Dikirim",
  "Selesai"
];

const COLOR_HEX_MAP = {
  "Putih": "#f8fafc",
  "Hitam": "#1e293b",
  "Biru Navy": "#1e3a8a",
  "Merah": "#dc2626",
  "Cokelat": "#78350f",
  "Abu-Abu": "#64748b"
};

// Generator SVG cadangan otomatis jika gambar eksternal gagal dimuat/offline
function getFallbackShoeImg(name, hex = "#4f46e5") {
  const safeName = String(name || "SoleCloud").replace(/[<>&'"]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#f1f5f9"/>
      <circle cx="300" cy="215" r="135" fill="${hex}" opacity="0.12"/>
      <path d="M140 265 C170 250, 225 215, 255 180 L300 205 C335 225, 395 235, 455 245 C475 248, 480 278, 460 288 L155 292 C135 292, 128 273, 140 265 Z" fill="${hex}"/>
      <path d="M145 288 L465 288 C470 302, 460 312, 445 312 L155 312 C140 312, 138 298, 145 288 Z" fill="#0f172a"/>
      <text x="300" y="365" font-family="sans-serif" font-size="20" font-weight="bold" fill="#334155" text-anchor="middle">${safeName}</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Katalog Produk Sepatu Lengkap dengan Gambar, Kategori, Ukuran & Warna
const PRODUCTS = [
  {
    id: 1,
    nama: "SoleCloud AeroStrike Red",
    kategori: "Running",
    harga: 649000,
    stok: 18,
    rating: 4.9,
    terjual: 142,
    gambar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    ukuran: [38, 39, 40, 41, 42, 43, 44],
    warna: ["Merah", "Hitam", "Putih"],
    deskripsi: "Sepatu lari ultra-ringan dengan bantalan AirFoam responsif dan upper mesh breathable. Cocok untuk lari jarak jauh maupun jogging harian."
  },
  {
    id: 2,
    nama: "SoleCloud Classic Court 88",
    kategori: "Sneakers",
    harga: 529000,
    stok: 24,
    rating: 4.8,
    terjual: 215,
    gambar: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    ukuran: [38, 39, 40, 41, 42, 43],
    warna: ["Cokelat", "Putih", "Hitam"],
    deskripsi: "Sneakers kasual bergaya retro dengan material kulit sintetis premium dan sol karet anti-slip untuk gaya harian yang rapi."
  },
  {
    id: 3,
    nama: "SoleCloud Dunk High Pro",
    kategori: "Basketball & Sport",
    harga: 799000,
    stok: 12,
    rating: 4.9,
    terjual: 89,
    gambar: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=800&q=80",
    ukuran: [40, 41, 42, 43, 44],
    warna: ["Hitam", "Putih", "Merah"],
    deskripsi: "Sepatu basket high-top dengan penopang pergelangan kaki maksimal dan traksi outsole herringbone untuk cengkeraman kuat di lapangan."
  },
  {
    id: 4,
    nama: "SoleCloud Velocity Pace",
    kategori: "Running",
    harga: 589000,
    stok: 20,
    rating: 4.7,
    terjual: 104,
    gambar: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=800&q=80",
    ukuran: [38, 39, 40, 41, 42, 43],
    warna: ["Biru Navy", "Abu-Abu", "Hitam"],
    deskripsi: "Dirancang untuk pelari aktif dengan midsole empuk yang meredam benturan serta bobot hanya 230 gram."
  },
  {
    id: 5,
    nama: "SoleCloud Urban Lace White",
    kategori: "Sneakers",
    harga: 479000,
    stok: 30,
    rating: 4.8,
    terjual: 178,
    gambar: "https://images.unsplash.com/photo-1586710743237-1eb35c3c881c?auto=format&fit=crop&w=800&q=80",
    ukuran: [38, 39, 40, 41, 42],
    warna: ["Putih", "Abu-Abu", "Biru Navy"],
    deskripsi: "Sneakers minimalis serbaguna dengan tali katun tebal dan insole memory foam yang nyaman dipakai seharian."
  },
  {
    id: 6,
    nama: "SoleCloud Oxford Loafer",
    kategori: "Formal & Loafers",
    harga: 689000,
    stok: 14,
    rating: 4.9,
    terjual: 67,
    gambar: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    ukuran: [39, 40, 41, 42, 43, 44],
    warna: ["Hitam", "Cokelat"],
    deskripsi: "Sepatu loafers formal berbahan kulit mengkilap elegan, cocok untuk acara resmi, wisuda, maupun kerja kantoran."
  },
  {
    id: 7,
    nama: "SoleCloud CloudWalk Slip-On",
    kategori: "Sandal & Slip-On",
    harga: 299000,
    stok: 35,
    rating: 4.7,
    terjual: 260,
    gambar: "https://images.unsplash.com/photo-1549298916-f52d724204b4?auto=format&fit=crop&w=800&q=80",
    ukuran: [38, 39, 40, 41, 42, 43],
    warna: ["Abu-Abu", "Hitam", "Biru Navy"],
    deskripsi: "Slip-on praktis tanpa tali dengan bahan kanvas elastis dan sol EVA super ringan untuk aktivitas santai."
  },
  {
    id: 8,
    nama: "SoleCloud Court Slam V2",
    kategori: "Basketball & Sport",
    harga: 749000,
    stok: 10,
    rating: 4.8,
    terjual: 54,
    gambar: "https://images.unsplash.com/photo-1474600056930-615c3d706456?auto=format&fit=crop&w=800&q=80",
    ukuran: [40, 41, 42, 43, 44],
    warna: ["Putih", "Biru Navy", "Merah"],
    deskripsi: "Sepatu olahraga indoor & outdoor dengan sirkulasi udara 360 derajat dan bantalan tumit anti-cedera."
  }
];

// State Aplikasi
let state = {
  activeTab: "catalog",
  selectedCategory: "Semua",
  searchQuery: "",
  sortBy: "default",
  cart: JSON.parse(localStorage.getItem("solecloud_cart") || "[]"),
  orders: JSON.parse(localStorage.getItem("solecloud_orders") || "[]"),
  orderSearch: "",
  isAdmin: sessionStorage.getItem("solecloud_admin") === "true",
  sbUrl: localStorage.getItem("solecloud_sb_url") || "",
  sbKey: localStorage.getItem("solecloud_sb_key") || "",
  // State sementara di Modal Detail Produk
  detailProductId: null,
  detailSize: null,
  detailColor: null,
  detailQty: 1
};

// Seed 1 contoh pesanan awal jika belum ada pesanan sama sekali
if (state.orders.length === 0) {
  state.orders = [
    {
      id_pesanan: "ORD-20261214-1001",
      tanggal: "14 Des 2026, 10:15",
      nama_pemesan: "Contoh Pelanggan",
      no_hp: "081234567890",
      alamat: "Jl. El Tari No. 12, Kelapa Lima, Kupang",
      kurir: "JNE Reguler",
      ongkir: 15000,
      metode: "Transfer Bank (BCA/BRI/Mandiri)",
      status: "Dikirim",
      total: 664000,
      items: [
        {
          id: 1,
          nama: "SoleCloud AeroStrike Red",
          harga: 649000,
          ukuran: 42,
          warna: "Merah",
          qty: 1,
          gambar: PRODUCTS[0].gambar
        }
      ]
    }
  ];
  saveOrders();
}

// ============================================================
// HELPER & FORMATTER
// ============================================================
function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function saveCart() {
  localStorage.setItem("solecloud_cart", JSON.stringify(state.cart));
  updateCartBadge();
}

function saveOrders() {
  localStorage.setItem("solecloud_orders", JSON.stringify(state.orders));
}

function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  const bg =
    type === "error"
      ? "bg-red-600"
      : type === "info"
      ? "bg-slate-800"
      : "bg-emerald-600";
  toast.className = `${bg} text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-lg transition-all`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-x-4");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================================
// NAVIGASI TAB
// ============================================================
function switchTab(tab) {
  state.activeTab = tab;
  ["catalog", "orders", "admin"].forEach((t) => {
    const view = document.getElementById(`view-${t}`);
    const nav = document.getElementById(`nav-${t}`);
    if (t === tab) {
      view.classList.remove("hidden");
      nav.className = "px-3 py-2 rounded-xl text-sm font-semibold bg-indigo-50 text-indigo-700 transition";
    } else {
      view.classList.add("hidden");
      nav.className = "px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition";
    }
  });

  if (tab === "orders") renderOrders();
  if (tab === "admin") renderAdminView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================
// KATALOG, KATEGORI, PENCARIAN & SORTIR
// ============================================================
function renderCategoryFilters() {
  const container = document.getElementById("category-filters");
  container.innerHTML = CATEGORIES.map((cat) => {
    const active = state.selectedCategory === cat;
    return `
      <button onclick="selectCategory('${cat}')"
        class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
          active
            ? "bg-indigo-600 text-white shadow-sm"
            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
        }">
        ${cat}
      </button>`;
  }).join("");
}

function selectCategory(cat) {
  state.selectedCategory = cat;
  renderCategoryFilters();
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  let list = PRODUCTS.filter((p) => {
    const matchCat =
      state.selectedCategory === "Semua" || p.kategori === state.selectedCategory;
    const q = state.searchQuery.toLowerCase().trim();
    const matchSearch =
      !q ||
      p.nama.toLowerCase().includes(q) ||
      p.kategori.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (state.sortBy === "price-asc") list.sort((a, b) => a.harga - b.harga);
  if (state.sortBy === "price-desc") list.sort((a, b) => b.harga - a.harga);

  document.getElementById("product-count").textContent = `${list.length} produk`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
        <p class="text-base font-bold text-slate-700">Sepatu tidak ditemukan</p>
        <p class="text-sm text-slate-500">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
      </div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const colorDots = p.warna
        .map(
          (w) =>
            `<span title="${w}" class="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" style="background:${
              COLOR_HEX_MAP[w] || "#cbd5e1"
            }"></span>`
        )
        .join("");

      const fallback = getFallbackShoeImg(p.nama, COLOR_HEX_MAP[p.warna[0]] || "#4f46e5");

      return `
        <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col group">
          <div onclick="openProductDetail(${p.id})" class="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer">
            <img src="${p.gambar}" alt="${p.nama}"
              onerror="this.onerror=null;this.src='${fallback}';"
              class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[11px] font-bold text-slate-800 shadow-sm">
              ${p.kategori}
            </span>
          </div>
          <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs text-slate-500">
                <span>★ ${p.rating} (${p.terjual} terjual)</span>
                <span>Uk. ${p.ukuran[0]}–${p.ukuran[p.ukuran.length - 1]}</span>
              </div>
              <h3 onclick="openProductDetail(${p.id})" class="font-bold text-slate-900 text-base leading-snug line-clamp-2 cursor-pointer hover:text-indigo-600">
                ${p.nama}
              </h3>
              <div class="flex items-center gap-1.5 pt-0.5">${colorDots}</div>
            </div>

            <div class="pt-2 border-t border-slate-100 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-lg font-extrabold text-indigo-600">${formatRupiah(p.harga)}</span>
                <span class="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Stok: ${p.stok}</span>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <button onclick="openProductDetail(${p.id})"
                  class="py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition">
                  Detail
                </button>
                <button onclick="quickAddToCart(${p.id})"
                  class="py-2 px-3 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition">
                  + Keranjang
                </button>
              </div>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

// ============================================================
// MODAL DETAIL PRODUK (PILIHAN UKURAN & WARNA)
// ============================================================
function openProductDetail(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  state.detailProductId = p.id;
  state.detailSize = p.ukuran[0];
  state.detailColor = p.warna[0];
  state.detailQty = 1;

  renderDetailModalContent();
  const modal = document.getElementById("detail-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function setDetailSize(size) {
  state.detailSize = size;
  renderDetailModalContent();
}

function setDetailColor(color) {
  state.detailColor = color;
  renderDetailModalContent();
}

function changeDetailQty(delta) {
  const p = PRODUCTS.find((item) => item.id === state.detailProductId);
  const next = state.detailQty + delta;
  if (next >= 1 && next <= (p ? p.stok : 99)) {
    state.detailQty = next;
    renderDetailModalContent();
  }
}

function renderDetailModalContent() {
  const p = PRODUCTS.find((item) => item.id === state.detailProductId);
  if (!p) return;

  const fallback = getFallbackShoeImg(p.nama, COLOR_HEX_MAP[state.detailColor] || "#4f46e5");

  const sizeButtons = p.ukuran
    .map((uk) => {
      const active = state.detailSize === uk;
      return `
        <button type="button" onclick="setDetailSize(${uk})"
          class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
            active
              ? "border-indigo-600 bg-indigo-600 text-white"
              : "border-slate-200 bg-white text-slate-700 hover:border-indigo-400"
          }">
          ${uk}
        </button>`;
    })
    .join("");

  const colorButtons = p.warna
    .map((w) => {
      const active = state.detailColor === w;
      return `
        <button type="button" onclick="setDetailColor('${w}')"
          class="px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-2 transition ${
            active
              ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
          }">
          <span class="w-3.5 h-3.5 rounded-full border border-slate-300" style="background:${
            COLOR_HEX_MAP[w] || "#cbd5e1"
          }"></span>
          ${w}
        </button>`;
    })
    .join("");

  document.getElementById("detail-content").innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2">
      <div class="bg-slate-100 aspect-square md:aspect-auto">
        <img src="${p.gambar}" alt="${p.nama}"
          onerror="this.onerror=null;this.src='${fallback}';"
          class="w-full h-full object-cover" />
      </div>
      <div class="p-6 sm:p-7 space-y-5 flex flex-col justify-between">
        <div class="space-y-4">
          <div>
            <div class="flex items-center gap-2 text-xs font-semibold text-indigo-600">
              <span>${p.kategori}</span>
              <span>•</span>
              <span class="text-amber-600">★ ${p.rating} (${p.terjual} terjual)</span>
            </div>
            <h2 class="text-2xl font-extrabold text-slate-900 mt-1">${p.nama}</h2>
            <p class="text-2xl font-extrabold text-indigo-600 mt-2">${formatRupiah(p.harga)}</p>
          </div>

          <p class="text-sm text-slate-600 leading-relaxed">${p.deskripsi}</p>

          <!-- Pilihan Warna -->
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Pilih Warna: <span class="text-indigo-600">${state.detailColor}</span>
            </label>
            <div class="flex flex-wrap gap-2">${colorButtons}</div>
          </div>

          <!-- Pilihan Ukuran -->
          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Pilih Ukuran (EU): <span class="text-indigo-600">${state.detailSize}</span>
            </label>
            <div class="flex flex-wrap gap-2">${sizeButtons}</div>
          </div>

          <!-- Jumlah -->
          <div class="flex items-center justify-between pt-1">
            <span class="text-xs font-bold text-slate-700 uppercase tracking-wider">Jumlah (Stok: ${p.stok})</span>
            <div class="flex items-center gap-2 border border-slate-200 rounded-xl p-1">
              <button type="button" onclick="changeDetailQty(-1)" class="w-7 h-7 rounded-lg hover:bg-slate-100 font-bold">-</button>
              <span class="w-8 text-center text-sm font-bold">${state.detailQty}</span>
              <button type="button" onclick="changeDetailQty(1)" class="w-7 h-7 rounded-lg hover:bg-slate-100 font-bold">+</button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 pt-2">
          <button type="button" onclick="addDetailToCart(false)"
            class="py-3 px-4 rounded-xl border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-bold text-sm transition">
            + Keranjang
          </button>
          <button type="button" onclick="addDetailToCart(true)"
            class="py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow transition">
            Pesan Sekarang
          </button>
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// KERANJANG BELANJA
// ============================================================
function quickAddToCart(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  addItemToCart(p, p.ukuran[0], p.warna[0], 1);
  showToast(`${p.nama} (Uk. ${p.ukuran[0]}, ${p.warna[0]}) masuk keranjang!`);
}

function addDetailToCart(buyNow) {
  const p = PRODUCTS.find((item) => item.id === state.detailProductId);
  if (!p) return;
  addItemToCart(p, state.detailSize, state.detailColor, state.detailQty);
  closeDetailModal();

  if (buyNow) {
    openCheckoutModal();
  } else {
    showToast(`${p.nama} ditambahkan ke keranjang!`);
  }
}

function addItemToCart(product, ukuran, warna, qty) {
  const existing = state.cart.find(
    (c) => c.id === product.id && c.ukuran === ukuran && c.warna === warna
  );
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      nama: product.nama,
      harga: product.harga,
      gambar: product.gambar,
      ukuran,
      warna,
      qty
    });
  }
  saveCart();
  renderCartItems();
}

function updateCartQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCartItems();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveCart();
  renderCartItems();
}

function updateCartBadge() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-badge").textContent = totalQty;
}

function openCart() {
  renderCartItems();
  document.getElementById("cart-backdrop").classList.remove("hidden");
  document.getElementById("cart-drawer").classList.remove("translate-x-full");
}

function closeCart() {
  document.getElementById("cart-backdrop").classList.add("hidden");
  document.getElementById("cart-drawer").classList.add("translate-x-full");
}

function renderCartItems() {
  const container = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("cart-subtotal");
  const checkoutBtn = document.getElementById("cart-checkout-btn");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 space-y-2">
        <p class="text-sm font-bold text-slate-700">Keranjang Anda masih kosong</p>
        <p class="text-xs text-slate-500">Pilih sepatu favorit Anda dari katalog untuk mulai berbelanja.</p>
      </div>`;
    subtotalEl.textContent = "Rp 0";
    checkoutBtn.disabled = true;
    return;
  }

  checkoutBtn.disabled = false;
  let subtotal = 0;

  container.innerHTML = state.cart
    .map((item, idx) => {
      subtotal += item.harga * item.qty;
      const fallback = getFallbackShoeImg(item.nama, COLOR_HEX_MAP[item.warna] || "#4f46e5");
      return `
        <div class="flex gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          <img src="${item.gambar}" alt="${item.nama}"
            onerror="this.onerror=null;this.src='${fallback}';"
            class="w-20 h-20 rounded-xl object-cover shrink-0 bg-white" />
          <div class="flex-1 min-w-0 space-y-1">
            <h4 class="font-bold text-sm text-slate-900 truncate">${item.nama}</h4>
            <p class="text-xs text-slate-500">Ukuran: <b>${item.ukuran}</b> • Warna: <b>${item.warna}</b></p>
            <p class="text-sm font-extrabold text-indigo-600">${formatRupiah(item.harga)}</p>
            <div class="flex items-center justify-between pt-1">
              <div class="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-1.5 py-0.5">
                <button onclick="updateCartQty(${idx}, -1)" class="w-5 h-5 text-xs font-bold hover:text-indigo-600">-</button>
                <span class="text-xs font-bold px-1">${item.qty}</span>
                <button onclick="updateCartQty(${idx}, 1)" class="w-5 h-5 text-xs font-bold hover:text-indigo-600">+</button>
              </div>
              <button onclick="removeCartItem(${idx})" class="text-xs font-semibold text-red-500 hover:underline">Hapus</button>
            </div>
          </div>
        </div>`;
    })
    .join("");

  subtotalEl.textContent = formatRupiah(subtotal);
}

// ============================================================
// PEMESANAN SEPATU (CHECKOUT)
// ============================================================
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Keranjang masih kosong!", "error");
    return;
  }
  closeCart();

  const summaryEl = document.getElementById("checkout-summary");
  summaryEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="flex justify-between text-xs text-slate-700">
        <span>${item.nama} (Uk.${item.ukuran}, ${item.warna}) x${item.qty}</span>
        <span class="font-bold">${formatRupiah(item.harga * item.qty)}</span>
      </div>`
    )
    .join("");

  updateCheckoutTotals();
  const modal = document.getElementById("checkout-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function updateCheckoutTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const kurirSelect = document.getElementById("co-kurir");
  const ongkir = Number(kurirSelect.options[kurirSelect.selectedIndex].dataset.ongkir || 0);
  const total = subtotal + ongkir;

  document.getElementById("checkout-subtotal").textContent = formatRupiah(subtotal);
  document.getElementById("checkout-shipping").textContent = formatRupiah(ongkir);
  document.getElementById("checkout-total").textContent = formatRupiah(total);
}

document.getElementById("checkout-form").addEventListener("submit", async function (e) {
  e.preventDefault();
  const nama = document.getElementById("co-nama").value.trim();
  const hp = document.getElementById("co-hp").value.trim();
  const alamat = document.getElementById("co-alamat").value.trim();
  const kurirSelect = document.getElementById("co-kurir");
  const kurir = kurirSelect.value;
  const ongkir = Number(kurirSelect.options[kurirSelect.selectedIndex].dataset.ongkir || 0);
  const metode = document.getElementById("co-metode").value;

  const subtotal = state.cart.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const total = subtotal + ongkir;

  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = Math.floor(1000 + Math.random() * 9000);
  const orderId = `ORD-${datePart}-${randPart}`;

  const newOrder = {
    id_pesanan: orderId,
    tanggal: now.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }),
    nama_pemesan: nama,
    no_hp: hp,
    alamat,
    kurir,
    ongkir,
    metode,
    status: "Menunggu Konfirmasi",
    total,
    items: JSON.parse(JSON.stringify(state.cart))
  };

  state.orders.unshift(newOrder);
  saveOrders();

  // Kirim ke Supabase jika terhubung
  if (state.sbUrl && state.sbKey) {
    await pushOrderToSupabase(newOrder);
  }

  state.cart = [];
  saveCart();
  renderCartItems();
  closeCheckoutModal();
  this.reset();

  showToast(`Pesanan ${orderId} berhasil dibuat!`);
  switchTab("orders");
});

// ============================================================
// STATUS PESANAN & PELACAKAN
// ============================================================
function renderOrders() {
  const container = document.getElementById("orders-list");
  const q = state.orderSearch.toLowerCase().trim();

  const filtered = state.orders.filter(
    (o) =>
      !q ||
      o.id_pesanan.toLowerCase().includes(q) ||
      o.no_hp.toLowerCase().includes(q) ||
      o.nama_pemesan.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
        <p class="font-bold text-slate-700">Belum ada pesanan yang cocok</p>
        <p class="text-sm text-slate-500">Silakan lakukan pemesanan sepatu dari katalog terlebih dahulu.</p>
      </div>`;
    return;
  }

  container.innerHTML = filtered
    .map((o) => {
      const currentIdx = ORDER_STATUSES.indexOf(o.status);
      const stepperHtml = ORDER_STATUSES.map((step, idx) => {
        const done = idx <= currentIdx;
        return `
          <div class="flex-1 flex flex-col items-center text-center">
            <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mb-1 ${
              done ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500"
            }">
              ${done ? "✓" : idx + 1}
            </div>
            <span class="text-[11px] font-semibold ${done ? "text-indigo-700" : "text-slate-400"}">${step}</span>
          </div>`;
      }).join("");

      const itemsHtml = (o.items || [])
        .map((it) => {
          const fallback = getFallbackShoeImg(it.nama, COLOR_HEX_MAP[it.warna] || "#4f46e5");
          return `
            <div class="flex items-center gap-3 text-sm">
              <img src="${it.gambar}" onerror="this.onerror=null;this.src='${fallback}';"
                class="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0" />
              <div class="flex-1 min-w-0">
                <p class="font-bold text-slate-900 truncate">${it.nama}</p>
                <p class="text-xs text-slate-500">Uk. ${it.ukuran} • ${it.warna} • ${it.qty} psg</p>
              </div>
              <span class="font-bold text-slate-800">${formatRupiah(it.harga * it.qty)}</span>
            </div>`;
        })
        .join("");

      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <span class="font-extrabold text-slate-900 text-sm sm:text-base">${o.id_pesanan}</span>
              <span class="text-xs text-slate-400 ml-2">${o.tanggal}</span>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-bold ${
              o.status === "Selesai"
                ? "bg-emerald-100 text-emerald-700"
                : o.status === "Dikirim"
                ? "bg-sky-100 text-sky-700"
                : "bg-amber-100 text-amber-800"
            }">
              ${o.status}
            </span>
          </div>

          <!-- Progress Stepper -->
          <div class="flex items-start justify-between gap-2 bg-slate-50 rounded-2xl p-3 sm:p-4">
            ${stepperHtml}
          </div>

          <!-- Items -->
          <div class="space-y-2.5">${itemsHtml}</div>

          <!-- Info Pengiriman & Total -->
          <div class="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
            <div>
              <p><b>Penerima:</b> ${o.nama_pemesan} (${o.no_hp})</p>
              <p><b>Alamat:</b> ${o.alamat}</p>
              <p><b>Kurir & Bayar:</b> ${o.kurir} • ${o.metode}</p>
            </div>
            <div class="sm:text-right space-y-2">
              <p class="text-sm font-extrabold text-indigo-600">Total: ${formatRupiah(o.total)}</p>
              ${
                o.status === "Dikirim"
                  ? `<button onclick="confirmOrderReceived('${o.id_pesanan}')"
                      class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition">
                      Konfirmasi Pesanan Diterima
                    </button>`
                  : ""
              }
            </div>
          </div>
        </div>`;
    })
    .join("");
}

function confirmOrderReceived(orderId) {
  const order = state.orders.find((o) => o.id_pesanan === orderId);
  if (!order) return;
  order.status = "Selesai";
  saveOrders();
  if (state.sbUrl && state.sbKey) updateOrderStatusInSupabase(orderId, "Selesai");
  renderOrders();
  showToast(`Pesanan ${orderId} telah selesai!`);
}

// ============================================================
// ADMIN & SUPABASE CLOUD INTEGRATION
// ============================================================
function renderAdminView() {
  const loginBox = document.getElementById("admin-login-box");
  const panel = document.getElementById("admin-panel");

  if (!state.isAdmin) {
    loginBox.classList.remove("hidden");
    panel.classList.add("hidden");
    return;
  }

  loginBox.classList.add("hidden");
  panel.classList.remove("hidden");

  document.getElementById("sb-url").value = state.sbUrl;
  document.getElementById("sb-key").value = state.sbKey;
  updateSupabaseBadge();
  renderAdminOrders();
}

document.getElementById("admin-login-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("admin-email").value.trim();
  const pass = document.getElementById("admin-password").value;

  if (email === "admin@solecloud.id" && pass === "admin123") {
    state.isAdmin = true;
    sessionStorage.setItem("solecloud_admin", "true");
    showToast("Berhasil masuk sebagai Admin!");
    renderAdminView();
  } else {
    showToast("Email atau password admin salah!", "error");
  }
});

function logoutAdmin() {
  state.isAdmin = false;
  sessionStorage.removeItem("solecloud_admin");
  renderAdminView();
}

function renderAdminOrders() {
  const container = document.getElementById("admin-orders-list");
  if (state.orders.length === 0) {
    container.innerHTML = `<p class="text-sm text-slate-500">Belum ada pesanan masuk.</p>`;
    return;
  }

  container.innerHTML = state.orders
    .map(
      (o) => `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50">
        <div class="text-xs space-y-0.5">
          <p class="font-extrabold text-sm text-slate-900">${o.id_pesanan} — ${o.nama_pemesan}</p>
          <p class="text-slate-600">${o.tanggal} • Total: <b>${formatRupiah(o.total)}</b> • ${o.kurir}</p>
        </div>
        <div class="flex items-center gap-2">
          <select onchange="adminUpdateStatus('${o.id_pesanan}', this.value)"
            class="text-xs font-bold border border-slate-300 rounded-xl px-3 py-2 bg-white focus:outline-none focus:border-indigo-500">
            ${ORDER_STATUSES.map(
              (st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`
            ).join("")}
          </select>
        </div>
      </div>`
    )
    .join("");
}

function adminUpdateStatus(orderId, newStatus) {
  const order = state.orders.find((o) => o.id_pesanan === orderId);
  if (!order) return;
  order.status = newStatus;
  saveOrders();
  if (state.sbUrl && state.sbKey) updateOrderStatusInSupabase(orderId, newStatus);
  showToast(`Status ${orderId} diubah menjadi "${newStatus}"`);
}

function cleanSupabaseUrl(raw) {
  return raw.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/i, "");
}

function updateSupabaseBadge() {
  const badge = document.getElementById("sb-status-badge");
  if (state.sbUrl && state.sbKey) {
    badge.className = "px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700";
    badge.textContent = "Terhubung ke Supabase Cloud";
  } else {
    badge.className = "px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800";
    badge.textContent = "Mode Lokal (Browser)";
  }
}

document.getElementById("supabase-form").addEventListener("submit", async function (e) {
  e.preventDefault();
  const url = cleanSupabaseUrl(document.getElementById("sb-url").value);
  const key = document.getElementById("sb-key").value.trim();

  if (!url || !key) {
    showToast("Isi Project URL dan Anon Public Key!", "error");
    return;
  }

  state.sbUrl = url;
  state.sbKey = key;
  localStorage.setItem("solecloud_sb_url", url);
  localStorage.setItem("solecloud_sb_key", key);
  updateSupabaseBadge();
  await syncOrdersFromSupabase();
});

async function pushOrderToSupabase(order) {
  try {
    const res = await fetch(`${state.sbUrl}/rest/v1/pesanan`, {
      method: "POST",
      headers: {
        apikey: state.sbKey,
        Authorization: `Bearer ${state.sbKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(order)
    });
    if (!res.ok) throw new Error(await res.text());
  } catch (err) {
    console.warn("Gagal simpan ke Supabase (tersimpan lokal):", err.message);
  }
}

async function updateOrderStatusInSupabase(orderId, status) {
  try {
    await fetch(`${state.sbUrl}/rest/v1/pesanan?id_pesanan=eq.${encodeURIComponent(orderId)}`, {
      method: "PATCH",
      headers: {
        apikey: state.sbKey,
        Authorization: `Bearer ${state.sbKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    });
  } catch (err) {
    console.warn("Gagal update status Supabase:", err.message);
  }
}

async function syncOrdersFromSupabase() {
  if (!state.sbUrl || !state.sbKey) {
    showToast("Masukkan URL & Key Supabase terlebih dahulu.", "error");
    return;
  }
  try {
    const res = await fetch(`${state.sbUrl}/rest/v1/pesanan?select=*&order=id_pesanan.desc`, {
      headers: {
        apikey: state.sbKey,
        Authorization: `Bearer ${state.sbKey}`
      }
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      state.orders = data;
      saveOrders();
      renderAdminOrders();
    }
    showToast("Berhasil terhubung & sinkron dengan Supabase!");
  } catch (err) {
    showToast("Gagal konek ke Supabase. Pastikan tabel 'pesanan' sudah dibuat.", "error");
  }
}

// ============================================================
// EVENT LISTENERS & INISIALISASI
// ============================================================
document.getElementById("search-input").addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("search-input-mobile").addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderProducts();
});

document.getElementById("order-search-input").addEventListener("input", (e) => {
  state.orderSearch = e.target.value;
  renderOrders();
});

// Init awal saat halaman dibuka
renderCategoryFilters();
renderProducts();
updateCartBadge();