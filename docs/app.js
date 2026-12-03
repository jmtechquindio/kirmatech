// Número oficial de WhatsApp de KIRMA-TECH (Armenia, Quindío)
const WHATSAPP_NUMBER = "573212257107";

const PRODUCTS = [
  {
    id: "thinkpad-t480-i5",
    name: "Lenovo ThinkPad T480 / T490 (Reacondicionado)",
    category: "Portátiles",
    price: 1150000,
    armeniaRef: "Gama empresarial · Garantía local",
    specs: "Intel Core i5 8va Gen, 16GB RAM, SSD 512GB NVMe, pantalla 14\" Full HD.",
    icon: "💼",
    hot: true
  },
  {
    id: "dell-latitude-5420",
    name: "Dell Latitude 5420 / 5410 (Reacondicionado)",
    category: "Portátiles",
    price: 1380000,
    armeniaRef: "Gama empresarial · Garantía local",
    specs: "Intel Core i5 10ma/11va Gen, 16GB RAM, SSD 512GB, USB-C / HDMI.",
    icon: "🖥️",
    hot: true
  },
  {
    id: "lenovo-gm2-pro",
    name: "Audífonos Lenovo Thinkplus GM2 Pro",
    category: "Audio & Movilidad",
    price: 45000,
    armeniaRef: "Mercado Armenia: $55.000 - $65.000",
    specs: "TWS Bluetooth 5.3, modo baja latencia gaming, estuche LED.",
    icon: "🎧",
    hot: true
  },
  {
    id: "xiaomi-buds-play",
    name: "Xiaomi Redmi Buds 6 Play",
    category: "Audio & Movilidad",
    price: 62000,
    armeniaRef: "Mercado Armenia: $75.000 - $90.000",
    specs: "Hasta 36h de batería con estuche, carga rápida, Bluetooth 5.4.",
    icon: "🎵",
    hot: true
  },
  {
    id: "1hora-pb-10k",
    name: "Power Bank 1Hora 10.000 mAh",
    category: "Energía & Carga",
    price: 62000,
    armeniaRef: "Mercado Armenia: $70.000 - $85.000",
    specs: "Carga rápida 22.5W, cables integrados USB-C / Lightning.",
    icon: "🔋",
    hot: false
  },
  {
    id: "1hora-pb-20k",
    name: "Power Bank 1Hora 20.000 mAh Pro",
    category: "Energía & Carga",
    price: 98000,
    armeniaRef: "Mercado Armenia: $115.000 - $135.000",
    specs: "Pantalla LED digital, 22.5W carga rápida, cables incorporados.",
    icon: "⚡",
    hot: true
  },
  {
    id: "ugreen-hub-5en1",
    name: "Hub USB-C Ugreen 5 en 1 (HDMI 4K)",
    category: "Conectividad",
    price: 78000,
    armeniaRef: "Mercado Armenia: $95.000 - $115.000",
    specs: "HDMI 4K, 3 puertos USB 3.0, carga Power Delivery 100W.",
    icon: "🔌",
    hot: true
  },
  {
    id: "ugreen-hub-6en1",
    name: "Hub USB-C Ugreen 6 en 1 + Lector SD",
    category: "Conectividad",
    price: 135000,
    armeniaRef: "Mercado Armenia: $155.000 - $180.000",
    specs: "HDMI 4K 60Hz, USB 3.0, lector SD/TF y PD 100W en aluminio.",
    icon: "🧩",
    hot: false
  },
  {
    id: "soporte-aluminio",
    name: "Soporte Plegable de Aluminio para Portátil",
    category: "Estación de Trabajo",
    price: 79000,
    armeniaRef: "Mercado Armenia: $90.000 - $115.000",
    specs: "6 niveles de altura, aleación de aluminio, incluye funda.",
    icon: "💻",
    hot: true
  },
  {
    id: "logitech-mk120",
    name: "Combo Teclado + Mouse Logitech MK120",
    category: "Estación de Trabajo",
    price: 69000,
    armeniaRef: "Mercado Armenia: $78.000 - $95.000",
    specs: "Cableado USB Plug & Play, resistente a salpicaduras, uso oficina.",
    icon: "⌨️",
    hot: false
  },
  {
    id: "logitech-mk295",
    name: "Combo Inalámbrico Logitech MK295 SilentTouch",
    category: "Estación de Trabajo",
    price: 142000,
    armeniaRef: "Mercado Armenia: $155.000 - $175.000",
    specs: "90% menos ruido al teclear y hacer clic, receptor USB 2.4 GHz.",
    icon: "🖱️",
    hot: true
  },
  {
    id: "logitech-h390",
    name: "Diadema USB Logitech H390 con Micrófono",
    category: "Estación de Trabajo",
    price: 98000,
    armeniaRef: "Mercado Armenia: $115.000 - $140.000",
    specs: "Micrófono con cancelación de ruido, control de volumen en cable.",
    icon: "🎙️",
    hot: false
  },
  {
    id: "logitech-g203",
    name: "Mouse Gamer Logitech G203 LIGHTSYNC",
    category: "Estación de Trabajo",
    price: 118000,
    armeniaRef: "Mercado Armenia: $130.000 - $155.000",
    specs: "Sensor 8.000 DPI, iluminación RGB configurable, 6 botones.",
    icon: "🎮",
    hot: false
  },
  {
    id: "redragon-kumara",
    name: "Teclado Mecánico Redragon Kumara K552",
    category: "Estación de Trabajo",
    price: 185000,
    armeniaRef: "Mercado Armenia: $205.000 - $235.000",
    specs: "Formato TKL compacto, switches mecánicos, retroiluminación.",
    icon: "⚡",
    hot: false
  },
  {
    id: "ssd-kingston-500",
    name: "SSD Kingston NV2 / NV3 500GB M.2 NVMe",
    category: "Upgrades SSD",
    price: 215000,
    armeniaRef: "Mercado Armenia: $235.000 - $270.000",
    specs: "Acelera el arranque de Windows y programas hasta 5x vs disco mecánico.",
    icon: "💾",
    hot: true
  }
];

const KITS = [
  {
    id: "kit-home-office",
    name: "Kit Home Office Armenia",
    price: 145000,
    savings: "Ahorras $12.000 COP",
    items: [
      "Soporte Plegable de Aluminio para Portátil",
      "Hub USB-C Ugreen 5 en 1 (HDMI 4K + PD)"
    ]
  },
  {
    id: "kit-movilidad",
    name: "Kit Movilidad Total",
    price: 148000,
    savings: "Ahorras $12.000 COP",
    items: [
      "Power Bank 1Hora 20.000 mAh Pro",
      "Xiaomi Redmi Buds 6 Play"
    ]
  },
  {
    id: "kit-oficina-silenciosa",
    name: "Kit Oficina Silenciosa",
    price: 209000,
    savings: "Ahorras $12.000 COP",
    items: [
      "Combo Inalámbrico Logitech MK295 SilentTouch",
      "Soporte Plegable de Aluminio para Portátil"
    ]
  }
];

const RENTALS = [
  {
    id: "alquiler-capacitacion",
    name: "Kit Capacitación / Sala de Juntas",
    price: 115000,
    badge: "Recinto cerrado · Hasta 40 personas",
    unit: "Por jornada en Armenia",
    items: [
      "1 Parlante portable / cabina compacta",
      "1 Micrófono inalámbrico o alámbrico",
      "Instalación y prueba de audio en sitio"
    ]
  },
  {
    id: "alquiler-conferencia-proyeccion",
    name: "Kit Conferencia + Proyector y Telón",
    price: 225000,
    badge: "Charlas & Presentaciones",
    unit: "Por jornada en Armenia",
    items: [
      "1 Cabina activa + trípode + micrófono de solapa o mano",
      "Proyector (Video Beam) + Telón con trípode",
      "Cableado HDMI / Audio listo para conectar portátil"
    ]
  },
  {
    id: "alquiler-asamblea-completa",
    name: "Kit Asamblea / Auditorio Completo",
    price: 310000,
    badge: "Asambleas & Propiedad Horizontal",
    unit: "Incluye montaje en Armenia",
    items: [
      "2 Cabinas activas + consola mezcladora",
      "2 Micrófonos (inalámbricos / alámbricos para público)",
      "Proyector + Telón para votación e informes"
    ]
  }
];

const state = {
  category: "all",
  search: "",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("kirma_cart") || "[]")
};

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);

const saveCart = () => {
  localStorage.setItem("kirma_cart", JSON.stringify(state.cart));
};

function addToCart(item) {
  const existing = state.cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  saveCart();
  renderCart();
  openDrawer();
}

function updateQty(id, delta) {
  const item = state.cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== id);
  }
  saveCart();
  renderCart();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const query = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.category === state.category;
    const matchText =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.specs.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else {
    list = [...list].sort((a, b) => Number(b.hot) - Number(a.hot));
  }

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No encontramos accesorios con ese filtro. Prueba otra búsqueda.</div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="cat-tag">${p.category}</span>
            ${p.hot ? `<span class="badge-hot">Más vendido</span>` : ""}
          </div>
          <div class="card-visual" aria-hidden="true">${p.icon}</div>
          <h3>${p.name}</h3>
          <p class="card-specs">${p.specs}</p>
        </div>
        <div class="card-footer">
          <div class="price-block">
            <span class="price">${formatCOP(p.price)}</span>
            <span class="compare">${p.armeniaRef}</span>
          </div>
          <button class="btn btn-primary btn-sm" type="button" data-add="${p.id}">
            + Agregar
          </button>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.add);
      if (product) addToCart(product);
    });
  });
}

function renderKits() {
  const kitsGrid = document.getElementById("kitsGrid");
  kitsGrid.innerHTML = KITS.map(
    (kit) => `
    <article class="kit-card">
      <div>
        <span class="badge-hot">${kit.savings}</span>
        <h3>${kit.name}</h3>
        <ul class="kit-list">
          ${kit.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="card-footer">
        <div class="price-block">
          <span class="price">${formatCOP(kit.price)}</span>
          <span class="compare">Envío incluido en Armenia</span>
        </div>
        <button class="btn btn-accent btn-sm" type="button" data-kit="${kit.id}">
          Agregar Kit
        </button>
      </div>
    </article>
  `
  ).join("");

  kitsGrid.querySelectorAll("[data-kit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kit = KITS.find((k) => k.id === btn.dataset.kit);
      if (kit) addToCart(kit);
    });
  });
}

function renderCart() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = formatCOP(totalPrice);

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<div class="empty-state">Tu pedido está vacío. Agrega accesorios o combos del catálogo para cotizar o pedir por WhatsApp.</div>`;
    return;
  }

  itemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <span>${formatCOP(item.price * item.qty)}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-dec="${item.id}">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" type="button" data-inc="${item.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");

  itemsEl.querySelectorAll("[data-dec]").forEach((btn) =>
    btn.addEventListener("click", () => updateQty(btn.dataset.dec, -1))
  );
  itemsEl.querySelectorAll("[data-inc]").forEach((btn) =>
    btn.addEventListener("click", () => updateQty(btn.dataset.inc, 1))
  );
}

const drawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");

function openDrawer() {
  drawer.classList.add("open");
  backdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.getElementById("openCartBtn").addEventListener("click", openDrawer);
document.getElementById("closeCartBtn").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

document.getElementById("clearCartBtn").addEventListener("click", () => {
  state.cart = [];
  saveCart();
  renderCart();
});

document.getElementById("whatsappBtn").addEventListener("click", () => {
  if (state.cart.length === 0) {
    alert("Agrega al menos un producto antes de enviar el pedido.");
    return;
  }
  const delivery = document.getElementById("deliverySelect").value;
  const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const lines = state.cart.map(
    (item) => `• ${item.qty}x ${item.name} (${formatCOP(item.price * item.qty)})`
  );
  const msg = [
    "Hola KIRMA-TECH, quiero hacer el siguiente pedido:",
    "",
    ...lines,
    "",
    `Entrega: ${delivery}`,
    `Total estimado: ${formatCOP(total)}`
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("categoryPills").addEventListener("click", (e) => {
  const pill = e.target.closest(".pill");
  if (!pill) return;
  document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  state.category = pill.dataset.category;
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

renderProducts();
renderKits();
renderRentals();
renderCart();

function renderRentals() {
  const rentalGrid = document.getElementById("rentalGrid");
  if (!rentalGrid) return;
  rentalGrid.innerHTML = RENTALS.map(
    (r) => `
    <article class="kit-card">
      <div>
        <span class="badge-hot">${r.badge}</span>
        <h3>${r.name}</h3>
        <ul class="kit-list">
          ${r.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="card-footer">
        <div class="price-block">
          <span class="price">Desde ${formatCOP(r.price)}</span>
          <span class="compare">${r.unit}</span>
        </div>
        <button class="btn btn-primary btn-sm" type="button" data-rental="${r.id}">
          Cotizar / Agregar
        </button>
      </div>
    </article>
  `
  ).join("");

  rentalGrid.querySelectorAll("[data-rental]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rental = RENTALS.find((r) => r.id === btn.dataset.rental);
      if (rental) addToCart(rental);
    });
  });
}

function buildEventQuote() {
  const soundEl = document.getElementById("qSoundBase");
  const micsEl = document.getElementById("qMics");
  const projEl = document.getElementById("qProjection");
  const locEl = document.getElementById("qLocation");
  const durEl = document.getElementById("qDuration");
  const dateVal = document.getElementById("qDate")?.value || "";
  const placeVal = document.getElementById("qPlace")?.value.trim() || "";
  const extras = Array.from(document.querySelectorAll(".q-extra:checked"));

  if (!soundEl || !micsEl || !projEl || !locEl || !durEl) return null;

  const basePrice =
    Number(soundEl.value) +
    Number(micsEl.value) +
    Number(projEl.value) +
    Number(locEl.value) +
    Number(durEl.value);
  const extrasPrice = extras.reduce((sum, el) => sum + Number(el.value), 0);
  const total = basePrice + extrasPrice;

  const selectedLabels = [
    soundEl.selectedOptions[0].dataset.label,
    micsEl.selectedOptions[0].dataset.label,
    projEl.selectedOptions[0].dataset.label,
    locEl.selectedOptions[0].dataset.label,
    durEl.selectedOptions[0].dataset.label,
    ...extras.map((el) => el.dataset.label)
  ];

  const msgLines = [
    "Hola KIRMA-TECH, quiero agendar y confirmar esta cotización audiovisual (recinto cerrado):",
    "",
    ...selectedLabels.map((l) => `• ${l}`),
    dateVal ? `• Fecha: ${dateVal}` : null,
    placeVal ? `• Lugar: ${placeVal}` : null,
    "",
    `Estimado en web: ${formatCOP(total)} (sujeto a disponibilidad)`
  ].filter(Boolean);

  return {
    total,
    summary: selectedLabels.join(" · "),
    waUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgLines.join("\n"))}`
  };
}

const eventQuoteForm = document.getElementById("eventQuoteForm");
if (eventQuoteForm) {
  const scheduleBtn = document.getElementById("scheduleEventBtn");
  const resultBox = document.getElementById("quoteResult");
  const priceEl = document.getElementById("quoteTotalPrice");
  const breakdownEl = document.getElementById("quoteBreakdown");

  const updateQuoteUI = (showBox) => {
    const quote = buildEventQuote();
    if (!quote) return;
    scheduleBtn.href = quote.waUrl;
    if (showBox) {
      priceEl.textContent = formatCOP(quote.total);
      breakdownEl.textContent = `${quote.summary}. Valor estimado sujeto a disponibilidad de fecha y verificación de acceso en el lugar.`;
      resultBox.hidden = false;
    }
  };

  eventQuoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    updateQuoteUI(true);
  });

  eventQuoteForm.addEventListener("change", () => {
    updateQuoteUI(!resultBox.hidden);
  });

  updateQuoteUI(false);
}
