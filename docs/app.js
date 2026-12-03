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
    image: "assets/products/thinkpad-t480.jpg",
    hot: true
  },
  {
    id: "dell-latitude-5420",
    name: "Dell Latitude 5420 / 5410 (Reacondicionado)",
    category: "Portátiles",
    price: 1380000,
    armeniaRef: "Gama empresarial · Garantía local",
    specs: "Intel Core i5 10ma/11va Gen, 16GB RAM, SSD 512GB, USB-C / HDMI.",
    image: "assets/products/dell-latitude.png",
    hot: true
  },
  {
    id: "lenovo-gm2-pro",
    name: "Audífonos Lenovo Thinkplus GM2 Pro",
    category: "Audio & Movilidad",
    price: 49000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "TWS Bluetooth 5.3, modo baja latencia gaming, estuche LED.",
    image: "assets/products/lenovo-gm2-pro.webp",
    hot: true
  },
  {
    id: "xiaomi-buds-play",
    name: "Xiaomi Redmi Buds 6 Play",
    category: "Audio & Movilidad",
    price: 72000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "Hasta 36h de batería con estuche, carga rápida, Bluetooth 5.4.",
    image: "assets/products/redmi-buds-6-play.png",
    hot: true
  },
  {
    id: "1hora-pb-10k",
    name: "Power Bank 1Hora 10.000 mAh",
    category: "Energía & Carga",
    price: 69000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "Carga rápida 22.5W, cables integrados USB-C / Lightning.",
    image: "assets/products/1hora-10k.jpg",
    hot: false
  },
  {
    id: "1hora-pb-20k",
    name: "Power Bank 1Hora 20.000 mAh Pro",
    category: "Energía & Carga",
    price: 109000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "Pantalla LED digital, 22.5W carga rápida, cables incorporados.",
    image: "assets/products/1hora-20k.png",
    hot: true
  },
  {
    id: "ugreen-hub-5en1",
    name: "Hub USB-C Ugreen 5 en 1 (HDMI 4K)",
    category: "Conectividad",
    price: 85000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "HDMI 4K, 3 puertos USB 3.0, carga Power Delivery 100W.",
    image: "assets/products/ugreen-5en1.png",
    hot: true
  },
  {
    id: "ugreen-hub-6en1",
    name: "Hub USB-C Ugreen 6 en 1 + Lector SD",
    category: "Conectividad",
    price: 149000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "HDMI 4K 60Hz, USB 3.0, lector SD/TF y PD 100W en aluminio.",
    image: "assets/products/ugreen-6en1.png",
    hot: false
  },
  {
    id: "soporte-aluminio",
    name: "Soporte Plegable de Aluminio para Portátil",
    category: "Estación de Trabajo",
    price: 69000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "6 niveles de altura, aleación de aluminio, incluye funda.",
    image: "assets/products/soporte-aluminio.png",
    hot: true
  },
  {
    id: "logitech-mk120",
    name: "Combo Teclado + Mouse Logitech MK120",
    category: "Estación de Trabajo",
    price: 78000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "Cableado USB Plug & Play, resistente a salpicaduras, uso oficina.",
    image: "assets/products/logitech-mk120.png",
    hot: false
  },
  {
    id: "logitech-mk295",
    name: "Combo Inalámbrico Logitech MK295 SilentTouch",
    category: "Estación de Trabajo",
    price: 158000,
    armeniaRef: "Envío gratis en Armenia · Garantía local",
    specs: "90% menos ruido al teclear y hacer clic, receptor USB 2.4 GHz.",
    image: "assets/products/logitech-mk295.png",
    hot: true
  },
  {
    id: "logitech-h390",
    name: "Diadema USB Logitech H390 con Micrófono",
    category: "Estación de Trabajo",
    price: 112000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "Micrófono con cancelación de ruido, control de volumen en cable.",
    image: "assets/products/logitech-h390.png",
    hot: false
  },
  {
    id: "logitech-g203",
    name: "Mouse Gamer Logitech G203 LIGHTSYNC",
    category: "Estación de Trabajo",
    price: 132000,
    armeniaRef: "Entrega hoy en Armenia · Garantía local",
    specs: "Sensor 8.000 DPI, iluminación RGB configurable, 6 botones.",
    image: "assets/products/logitech-g203.png",
    hot: false
  },
  {
    id: "redragon-kumara",
    name: "Teclado Mecánico Redragon Kumara K552",
    category: "Estación de Trabajo",
    price: 205000,
    armeniaRef: "Envío gratis en Armenia · Garantía local",
    specs: "Formato TKL compacto, switches mecánicos, retroiluminación.",
    image: "assets/products/redragon-kumara.png",
    hot: false
  },
  {
    id: "ssd-kingston-500",
    name: "SSD Kingston NV2 / NV3 500GB M.2 NVMe",
    category: "Upgrades SSD",
    price: 235000,
    armeniaRef: "Envío gratis en Armenia · Garantía local",
    specs: "Acelera el arranque de Windows y programas hasta 5x vs disco mecánico.",
    image: "assets/products/kingston-nv3.jpg",
    hot: true
  }
];

const KITS = [
  {
    id: "kit-home-office",
    name: "Kit Home Office Armenia",
    price: 150000,
    savings: "Envío gratis + ahorro",
    images: ["assets/products/soporte-aluminio.png", "assets/products/ugreen-5en1.png"],
    items: [
      "Soporte Plegable de Aluminio para Portátil",
      "Hub USB-C Ugreen 5 en 1 (HDMI 4K + PD)"
    ]
  },
  {
    id: "kit-movilidad",
    name: "Kit Movilidad Total",
    price: 165000,
    savings: "Ahorras $16.000 + envío gratis",
    images: ["assets/products/1hora-20k.png", "assets/products/redmi-buds-6-play.png"],
    items: [
      "Power Bank 1Hora 20.000 mAh Pro",
      "Xiaomi Redmi Buds 6 Play"
    ]
  },
  {
    id: "kit-oficina-silenciosa",
    name: "Kit Oficina Silenciosa",
    price: 212000,
    savings: "Ahorras $15.000 + envío gratis",
    images: ["assets/products/logitech-mk295.png", "assets/products/soporte-aluminio.png"],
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
    image: "assets/products/cabina-activa.png",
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
    image: "assets/products/proyector-epson.jpg",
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
    image: "assets/products/cabina-activa.png",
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

function showToast(itemName) {
  let toast = document.getElementById("kirmaToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "kirmaToast";
    toast.className = "toast";
    toast.innerHTML = `<span id="toastMsg"></span><button type="button" id="toastViewBtn">Ver pedido</button>`;
    document.body.appendChild(toast);
    document.getElementById("toastViewBtn").addEventListener("click", () => {
      toast.classList.remove("show");
      openDrawer();
    });
  }
  document.getElementById("toastMsg").textContent = `✓ ${itemName} agregado`;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function addToCart(item) {
  const existing = state.cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  saveCart();
  renderCart();
  const badge = document.getElementById("cartCount");
  if (badge) {
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  }
  showToast(item.name);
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

function renderCardHTML(p) {
  return `
    <article class="card">
      <div>
        <div class="card-top">
          <span class="cat-tag">${p.category}</span>
          ${p.hot ? `<span class="badge-hot">Más vendido</span>` : ""}
        </div>
        <div class="card-visual">
          <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async" />
        </div>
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
  `;
}

function bindAddButtons(container) {
  container.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.add);
      if (product) addToCart(product);
    });
  });
}

function renderFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  const featuredIds = ["thinkpad-t480-i5", "ugreen-hub-5en1", "xiaomi-buds-play", "1hora-pb-20k"];
  const list = featuredIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  grid.innerHTML = list.map(renderCardHTML).join("");
  bindAddButtons(grid);
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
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
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p>No encontramos productos con ese filtro.</p>
        <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Limpiar filtros</button>
      </div>`;
    document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      const searchEl = document.getElementById("searchInput");
      if (searchEl) searchEl.value = "";
      document.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p.dataset.category === "all"));
      renderProducts();
    });
    return;
  }

  grid.innerHTML = list.map(renderCardHTML).join("");
  bindAddButtons(grid);
}

function renderKits() {
  const kitsGrid = document.getElementById("kitsGrid");
  if (!kitsGrid) return;
  kitsGrid.innerHTML = KITS.map(
    (kit) => `
    <article class="kit-card">
      <div>
        <div class="card-top">
          <span class="badge-hot">${kit.savings}</span>
        </div>
        <div class="card-visual kit-visual-duo">
          ${kit.images.map((src) => `<img src="${src}" alt="${kit.name}" loading="lazy" decoding="async" />`).join("")}
        </div>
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

function renderRentals() {
  const rentalGrid = document.getElementById("rentalGrid");
  if (!rentalGrid) return;
  rentalGrid.innerHTML = RENTALS.map(
    (r) => `
    <article class="kit-card">
      <div>
        <div class="card-top">
          <span class="badge-hot">${r.badge}</span>
        </div>
        <div class="card-visual">
          <img src="${r.image}" alt="${r.name}" loading="lazy" />
        </div>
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

function renderCart() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (!countEl || !itemsEl || !totalEl) return;

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = formatCOP(totalPrice);

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<div class="empty-state">Tu pedido está vacío. Agrega productos, kits o alquileres para enviar por WhatsApp.</div>`;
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
          <button class="remove-btn" type="button" data-rem="${item.id}" aria-label="Eliminar ${item.name}">✕</button>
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
  itemsEl.querySelectorAll("[data-rem]").forEach((btn) =>
    btn.addEventListener("click", () => updateQty(btn.dataset.rem, -999))
  );
}

const drawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");

function openDrawer() {
  if (!drawer || !backdrop) return;
  drawer.classList.add("open");
  backdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  if (!drawer || !backdrop) return;
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.getElementById("openCartBtn")?.addEventListener("click", openDrawer);
document.getElementById("closeCartBtn")?.addEventListener("click", closeDrawer);
backdrop?.addEventListener("click", closeDrawer);

const menuToggleBtn = document.getElementById("menuToggle");
menuToggleBtn?.addEventListener("click", () => {
  const nav = document.getElementById("mobileNav");
  if (!nav) return;
  const isOpen = nav.classList.toggle("open");
  menuToggleBtn.textContent = isOpen ? "✕" : "☰";
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
});

document.getElementById("clearCartBtn")?.addEventListener("click", () => {
  state.cart = [];
  saveCart();
  renderCart();
});

document.getElementById("whatsappBtn")?.addEventListener("click", () => {
  if (state.cart.length === 0) {
    alert("Agrega al menos un producto antes de enviar el pedido.");
    return;
  }
  const customerName = document.getElementById("customerName")?.value.trim() || "";
  const customerAddress = document.getElementById("customerAddress")?.value.trim() || "";
  const delivery = document.getElementById("deliverySelect")?.value || "Armenia";
  const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingNote =
    delivery.includes("Domicilio en Armenia")
      ? total >= 150000
        ? "Domicilio en Armenia: GRATIS (compra >= $150.000)"
        : "Domicilio en Armenia: $7.000 - $8.000 según zona (gratis desde $150.000)"
      : `Entrega: ${delivery}`;
  const lines = state.cart.map(
    (item) => `• ${item.qty}x ${item.name} (${formatCOP(item.price * item.qty)})`
  );
  const msg = [
    "Hola KIRMA-TECH, quiero hacer el siguiente pedido:",
    "",
    ...lines,
    "",
    customerName ? `Nombre: ${customerName}` : null,
    customerAddress ? `Barrio / Dirección: ${customerAddress}` : null,
    shippingNote,
    `Subtotal productos: ${formatCOP(total)}`
  ]
    .filter((line) => line !== null)
    .join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("categoryPills")?.addEventListener("click", (e) => {
  const pill = e.target.closest(".pill");
  if (!pill) return;
  document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  state.category = pill.dataset.category;
  renderProducts();
});

document.getElementById("searchInput")?.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

document.getElementById("sortSelect")?.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

function recommendByBudget(amount) {
  if (amount < 150000) {
    return {
      label: "Presupuesto base sugerido: $150.000",
      title: "Solo Proyector (Video Beam HD)",
      images: ["assets/products/proyector-epson.jpg"],
      items: [
        "Proyector (Video Beam) listo para conectar por HDMI",
        "Por $150.000 completas el Kit Básico con Telón incluido",
        "Audio opcional según el tamaño del salón"
      ],
      note: "Escríbenos por WhatsApp para confirmar disponibilidad en Armenia."
    };
  }
  if (amount < 200000) {
    return {
      label: `Con ${formatCOP(amount)} te alcanza para:`,
      title: "Kit Básico: Proyector + Telón con trípode",
      images: ["assets/products/proyector-epson.jpg", "assets/products/telon.webp"],
      items: [
        "Proyector (Video Beam HD) + cableado HDMI",
        "Telón con trípode para recinto cerrado",
        "Audio opcional (parlante portable + micrófono desde $200.000)"
      ],
      note: "La opción más práctica para presentaciones, capacitaciones y juntas donde ya hay buena acústica."
    };
  }
  if (amount < 250000) {
    return {
      label: `Con ${formatCOP(amount)} te alcanza para:`,
      title: "Kit Proyección + Audio Opcional Básico",
      images: ["assets/products/proyector-epson.jpg", "assets/products/telon.webp", "assets/products/cabina-activa.png"],
      items: [
        "Proyector (Video Beam HD) + Telón con trípode",
        "1 Parlante portable para refuerzo de audio en sala cerrada",
        "1 Micrófono alámbrico o inalámbrico opcional"
      ],
      note: "Ideal para capacitaciones y charlas de hasta 40 personas en Armenia."
    };
  }
  if (amount < 350000) {
    return {
      label: `Con ${formatCOP(amount)} te alcanza para:`,
      title: "Kit Conferencia Completo (Proyección + Sonido)",
      images: ["assets/products/proyector-epson.jpg", "assets/products/telon.webp", "assets/products/cabina-activa.png", "assets/products/microfono.jpg"],
      items: [
        "Proyector (Video Beam HD) + Telón con trípode",
        "1 Cabina activa con trípode para recinto cerrado",
        "1 Micrófono inalámbrico de mano o de solapa (lavalier)"
      ],
      note: "Recomendado para conferencias y presentaciones de 40 a 80 personas."
    };
  }
  if (amount < 500000) {
    return {
      label: `Con ${formatCOP(amount)} te alcanza para:`,
      title: "Kit Asamblea / Auditorio Completo (80–200 personas)",
      images: ["assets/products/proyector-epson.jpg", "assets/products/telon.webp", "assets/products/cabina-activa.png", "assets/products/microfono.jpg"],
      items: [
        "Proyector (Video Beam) + Telón con trípode",
        "2 Cabinas activas + consola mezcladora para claridad de voz",
        "2 Micrófonos (inalámbricos de mano / solapa / alámbrico para público)"
      ],
      note: "Ideal para asambleas de copropietarios, colegios e instituciones."
    };
  }
  return {
    label: `Con ${formatCOP(amount)} te alcanza para:`,
    title: "Montaje Institucional Full + Operador Técnico Presencial",
    images: ["assets/products/proyector-epson.jpg", "assets/products/telon.webp", "assets/products/cabina-activa.png", "assets/products/microfono.jpg", "assets/products/thinkpad-t480.jpg"],
    items: [
      "Proyector (Video Beam) + Telón con trípode + Portátil de apoyo",
      "2 Cabinas activas + consola + hasta 3 micrófonos (solapa y mano)",
      "Operador técnico presencial durante toda la jornada del evento"
    ],
    note: "Cobertura completa sin preocupaciones técnicas en Armenia y municipios cercanos del Quindío."
  };
}

const budgetForm = document.getElementById("budgetForm");
if (budgetForm) {
  const amountEl = document.getElementById("bAmount");
  const eventTypeEl = document.getElementById("bEventType");
  const labelEl = document.getElementById("budgetTierLabel");
  const titleEl = document.getElementById("budgetTierTitle");
  const imagesEl = document.getElementById("budgetTierImages");
  const itemsEl = document.getElementById("budgetTierItems");
  const noteEl = document.getElementById("budgetTierNote");
  const scheduleBtn = document.getElementById("scheduleBudgetBtn");
  const presets = document.getElementById("budgetPresets");

  const updateBudgetUI = () => {
    const amount = Math.max(0, Number(amountEl.value) || 0);
    const rec = recommendByBudget(amount);

    labelEl.textContent = rec.label;
    titleEl.textContent = rec.title;
    if (imagesEl && rec.images) {
      imagesEl.innerHTML = rec.images
        .map((src) => `<div class="budget-thumb"><img src="${src}" alt="${rec.title}" loading="lazy" /></div>`)
        .join("");
    }
    itemsEl.innerHTML = rec.items.map((item) => `<li>${item}</li>`).join("");
    noteEl.textContent = rec.note;

    const msgLines = [
      "Hola KIRMA-TECH, cuento con este presupuesto para mi evento (recinto cerrado):",
      "",
      `• Presupuesto: ${formatCOP(amount)}`,
      `• Tipo de evento: ${eventTypeEl.value}`,
      `• Sugerencia web: ${rec.title}`,
      "",
      "¿Me confirmas disponibilidad para agendar?"
    ];

    scheduleBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgLines.join("\n"))}`;
  };

  presets?.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    presets.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    amountEl.value = btn.dataset.budget;
    updateBudgetUI();
  });

  budgetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    updateBudgetUI();
  });

  budgetForm.addEventListener("input", updateBudgetUI);
  budgetForm.addEventListener("change", updateBudgetUI);

  updateBudgetUI();
}

// Botón flotante de WhatsApp en todas las páginas
(function injectWhatsAppFloat() {
  if (document.querySelector(".wa-float")) return;
  const a = document.createElement("a");
  a.className = "wa-float";
  a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola KIRMA-TECH, necesito información sobre sus productos o servicios en Armenia.")}`;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = "WhatsApp · 321 225 7107";
  document.body.appendChild(a);
})();

renderFeatured();
renderProducts();
renderKits();
renderRentals();
renderCart();
