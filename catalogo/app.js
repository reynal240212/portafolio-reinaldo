/**
 * Catálogo Web de Pedidos a Domicilio con Carrito y WhatsApp
 * @author Reinaldo De Jesús Pérez Navas
 */

const PRESETS = {
  comida: {
    config: {
      name: 'La Brasita Express',
      city: 'Barranquilla, Norte',
      eta: '25–35 min',
      whatsapp: '573246656083',
      deliveryFee: 4000,
      freeShippingMin: 45000,
      nequi: '324 665 6083',
      slogan: 'Hamburguesas artesanales a la parrilla • Entrega rápida sin comisiones',
      cover: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
      avatar: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
      addonTitle: 'Adiciones para tu plato',
      addons: [
        { id: 'a1', name: 'Queso cheddar extra', price: 3000 },
        { id: 'a2', name: 'Tocineta ahumada crocante', price: 4500 },
        { id: 'a3', name: 'Papas a la francesa grandes', price: 6000 },
        { id: 'a4', name: 'Gaseosa 400ml fría', price: 4500 }
      ]
    },
    products: [
      {
        id: 'c1', name: 'Smash Burger Doble Brasa', category: 'Hamburguesas', price: 22900, oldPrice: 28000, promo: true,
        badge: '18% OFF', desc: 'Doble carne Angus smash 160g, doble queso cheddar fundido, tocineta crocante, cebolla caramelizada y papas.',
        img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'c2', name: 'Combo Familiar x4 Burgers', category: 'Combos', price: 69900, oldPrice: 88000, promo: true,
        badge: '21% OFF', desc: '4 hamburguesas clásicas a la parrilla + 4 porciones de papas francesas + gaseosa 1.5L.',
        img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'c3', name: 'Salchipapa Costeña Gratinada', category: 'Salchipapas', price: 26500, oldPrice: 31000, promo: true,
        badge: 'TOP VENTAS', desc: 'Papa francesa crujiente, salchicha ranchera, pollo desmechado en salsa tártara y queso costeño gratinado.',
        img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'c4', name: 'Hamburguesa BBQ Crispy', category: 'Hamburguesas', price: 18500, oldPrice: 0, promo: false,
        badge: '', desc: 'Carne a la brasa, aros de cebolla apanados, queso americano, lechuga fresca y salsa BBQ ahumada.',
        img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'c5', name: 'Perro Suizo Especial', category: 'Perros', price: 16900, oldPrice: 0, promo: false,
        badge: '', desc: 'Pan brioche artesanal, salchicha suiza premium, tocineta, ripio de papa y queso mozzarella derretido.',
        img: 'https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'c6', name: 'Limonada de Coco Natural', category: 'Bebidas', price: 8900, oldPrice: 0, promo: false,
        badge: '', desc: 'Cremosa, refrescante y preparada al instante con crema de coco natural y limón fresco (400ml).',
        img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  tienda: {
    config: {
      name: 'Urban Style Store',
      city: 'Barranquilla • Envíos Nacionales',
      eta: 'Hoy mismo',
      whatsapp: '573246656083',
      deliveryFee: 8000,
      freeShippingMin: 140000,
      nequi: '324 665 6083',
      slogan: 'Moda urbana y calzado streetwear • Pago contra entrega o Nequi',
      cover: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      avatar: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80',
      addonTitle: 'Extras / Empaque',
      addons: [
        { id: 't_a1', name: 'Caja de regalo premium + tarjeta', price: 8000 },
        { id: 't_a2', name: 'Kit limpiador de calzado', price: 18000 },
        { id: 't_a3', name: 'Medias deportivas x3 pares', price: 15000 }
      ]
    },
    products: [
      {
        id: 't1', name: 'Tenis Runner Air Street', category: 'Calzado', price: 149000, oldPrice: 185000, promo: true,
        badge: '20% OFF', desc: 'Tallas 37 a 43. Suela ultraligera con amortiguación y garantía directa de 60 días.',
        img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 't2', name: 'Camiseta Oversize Heavyweight', category: 'Camisetas', price: 54900, oldPrice: 68000, promo: true,
        badge: 'NUEVO', desc: 'Algodón peinado 240g alto gramaje. Corte urbano disponible en Negro, Beige y Blanco.',
        img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 't3', name: 'Gorra Classic Bordada 3D', category: 'Accesorios', price: 39000, oldPrice: 0, promo: false,
        badge: '', desc: 'Visera curva, broche metálico regulable y estructura reforzada de alta durabilidad.',
        img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 't4', name: 'Morral Urbano Antirrobo', category: 'Accesorios', price: 89000, oldPrice: 110000, promo: true,
        badge: '19% OFF', desc: 'Tela impermeable, puerto USB externo y compartimento acolchado para portátil 15.6".',
        img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  cafe: {
    config: {
      name: 'Dulce Mañana Café',
      city: 'Barranquilla • Entregas Hoy',
      eta: '30–45 min',
      whatsapp: '573246656083',
      deliveryFee: 5000,
      freeShippingMin: 50000,
      nequi: '324 665 6083',
      slogan: 'Repostería artesanal, tortas frías y café de origen colombiano',
      cover: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
      avatar: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
      addonTitle: 'Detalles adicionales',
      addons: [
        { id: 'f_a1', name: 'Tarjeta dedicatoria personalizada', price: 3000 },
        { id: 'f_a2', name: 'Vela mágica + cinta de regalo', price: 4000 },
        { id: 'f_a3', name: 'Shot extra de espresso', price: 2500 }
      ]
    },
    products: [
      {
        id: 'f1', name: 'Caja x6 Cupcakes Artesanales', category: 'Postres', price: 34000, oldPrice: 42000, promo: true,
        badge: '19% OFF', desc: 'Surtido de red velvet, chocolate belga, arequipe y frutos rojos decorados a mano.',
        img: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'f2', name: 'Torta de Chocolate Belga', category: 'Tortas', price: 15500, oldPrice: 0, promo: false,
        badge: 'FAVORITO', desc: 'Porción generosa húmeda con ganache semiamargo y cobertura brillante de cacao.',
        img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'f3', name: 'Iced Caramel Macchiato', category: 'Bebidas', price: 12900, oldPrice: 15500, promo: true,
        badge: '17% OFF', desc: 'Doble espresso de origen, leche cremosa fría, hielo y salsa de caramelo artesanal.',
        img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'f4', name: 'Cheesecake Frutos Rojos', category: 'Tortas', price: 14900, oldPrice: 0, promo: false,
        badge: '', desc: 'Base crocante de galleta, crema suave de queso y compota natural de fresas y moras.',
        img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80'
      }
    ]
  }
};

const STORAGE_KEY = 'rappi_wa_catalog_v2';

let state = loadState();
let activeCategory = 'Todos';
let searchQuery = '';
let deliveryMode = 'domicilio';
// Cart items: [{ cartKey, productId, name, img, unitPrice, qty, addons: [{name, price}], note }]
let cart = [];

// Active product modal state
let modalProd = null;
let modalQty = 1;
let modalAddons = new Set();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return clonePreset('comida');
}

function clonePreset(key) {
  const p = PRESETS[key] || PRESETS.comida;
  return {
    preset: key,
    config: { ...p.config, addons: p.config.addons.map(a => ({ ...a })) },
    products: p.products.map(item => ({ ...item }))
  };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function formatCOP(amount) {
  return '$' + Number(amount || 0).toLocaleString('es-CO');
}

function renderHeader() {
  const c = state.config;
  document.title = `${c.name} | Pedidos a Domicilio`;
  document.getElementById('header-city').textContent = c.city;
  document.getElementById('biz-cover').src = c.cover;
  document.getElementById('biz-avatar').src = c.avatar;
  document.getElementById('biz-name').textContent = c.name;
  document.getElementById('biz-slogan').textContent = c.slogan;
  document.getElementById('biz-eta').textContent = c.eta || '25–35 min';
  document.getElementById('biz-delivery-badge').textContent = Number(c.deliveryFee) === 0 ? 'Gratis' : formatCOP(c.deliveryFee);

  document.querySelectorAll('.preset-btn').forEach(btn => {
    const active = btn.dataset.preset === state.preset;
    btn.className = active
      ? 'preset-btn px-3.5 py-1 rounded-full text-[11px] font-extrabold bg-[#ff441f] text-white shrink-0 shadow-xs transition'
      : 'preset-btn px-3.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 shrink-0 transition';
  });
}

function renderCategories() {
  const bar = document.getElementById('categories-bar');
  const cats = ['Todos', ...new Set(state.products.map(p => p.category))];
  if (!cats.includes(activeCategory)) activeCategory = 'Todos';

  bar.innerHTML = cats.map(cat => {
    const active = cat === activeCategory;
    return `
      <button type="button" data-cat="${cat}"
        class="cat-pill px-4 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition shrink-0 ${
          active
            ? 'bg-slate-900 text-white shadow-sm'
            : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
        }">
        ${cat}
      </button>
    `;
  }).join('');

  bar.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderCategories();
      renderProducts();
    });
  });
}

function renderPromos() {
  const section = document.getElementById('promos-section');
  const wrap = document.getElementById('promos-carousel');
  const promos = state.products.filter(p => p.promo);
  if (promos.length === 0 || searchQuery.trim() !== '') {
    section.classList.add('hidden');
    return;
  }
  section.classList.remove('hidden');
  wrap.innerHTML = promos.map(p => `
    <article data-open-prod="${p.id}" class="snap-start flex-none w-56 bg-white rounded-2xl overflow-hidden border border-slate-200/80 card-shadow cursor-pointer hover:-translate-y-0.5 transition">
      <div class="relative h-28 bg-slate-100">
        <img src="${p.img}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover" />
        ${p.badge ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-brand text-white text-[10px] font-extrabold shadow">${p.badge}</span>` : ''}
      </div>
      <div class="p-3 space-y-1">
        <h3 class="text-xs font-extrabold text-slate-900 truncate">${p.name}</h3>
        <div class="flex items-center justify-between pt-1">
          <div>
            <span class="text-sm font-black text-slate-900 block leading-none">${formatCOP(p.price)}</span>
            ${p.oldPrice ? `<span class="text-[10px] font-bold text-slate-400 line-through">${formatCOP(p.oldPrice)}</span>` : ''}
          </div>
          <span class="w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center text-xs shadow">
            <i class="fas fa-plus"></i>
          </span>
        </div>
      </div>
    </article>
  `).join('');

  wrap.querySelectorAll('[data-open-prod]').forEach(el => {
    el.addEventListener('click', () => openProductModal(el.dataset.openProd));
  });
}

function getProductQtyInCart(productId) {
  return cart.filter(i => i.productId === productId).reduce((sum, i) => sum + i.qty, 0);
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const empty = document.getElementById('empty-search');
  const q = searchQuery.trim().toLowerCase();

  const filtered = state.products.filter(p => {
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  document.getElementById('catalog-section-title').textContent = activeCategory === 'Todos' ? 'Menú Completo' : activeCategory;
  document.getElementById('catalog-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'producto' : 'productos'}`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = filtered.map(p => {
    const inCart = getProductQtyInCart(p.id);
    return `
      <article data-open-prod="${p.id}" class="bg-white rounded-2xl p-3.5 border border-slate-200/80 card-shadow hover:border-slate-300 flex gap-3.5 items-center cursor-pointer transition">
        <div class="flex-1 min-w-0 space-y-1">
          <div class="flex items-center gap-1.5">
            ${p.badge ? `<span class="px-2 py-0.5 rounded-md bg-orange-50 text-brand text-[10px] font-extrabold">${p.badge}</span>` : ''}
            <span class="text-[10px] font-bold text-slate-400 uppercase">${p.category}</span>
          </div>
          <h3 class="text-sm font-extrabold text-slate-900 leading-snug line-clamp-1">${p.name}</h3>
          <p class="text-xs text-slate-500 line-clamp-2 leading-relaxed">${p.desc}</p>
          <div class="flex items-center gap-2 pt-1">
            <span class="text-sm sm:text-base font-black text-slate-900">${formatCOP(p.price)}</span>
            ${p.oldPrice ? `<span class="text-xs font-semibold text-slate-400 line-through">${formatCOP(p.oldPrice)}</span>` : ''}
          </div>
        </div>

        <div class="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
          <img src="${p.img}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover" />
          ${inCart > 0
            ? `<span class="absolute bottom-1.5 right-1.5 px-2.5 py-1 rounded-full bg-brand text-white text-xs font-black shadow-md">${inCart}</span>`
            : `<button type="button" data-quick-add="${p.id}" class="absolute bottom-1.5 right-1.5 w-8 h-8 rounded-full bg-white text-brand hover:bg-brand hover:text-white shadow-md flex items-center justify-center transition" title="Agregar rápido">
                 <i class="fas fa-plus text-xs"></i>
               </button>`
          }
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-prod]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-quick-add]')) return;
      openProductModal(el.dataset.openProd);
    });
  });

  grid.querySelectorAll('[data-quick-add]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const prod = state.products.find(x => x.id === btn.dataset.quickAdd);
      if (prod) addItemToCart(prod, 1, [], '');
    });
  });
}

function openProductModal(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (!prod) return;
  modalProd = prod;
  modalQty = 1;
  modalAddons = new Set();

  document.getElementById('pm-image').src = prod.img;
  document.getElementById('pm-name').textContent = prod.name;
  document.getElementById('pm-desc').textContent = prod.desc;
  document.getElementById('pm-price').textContent = formatCOP(prod.price);
  document.getElementById('pm-note').value = '';

  const badgeEl = document.getElementById('pm-badge');
  if (prod.badge) {
    badgeEl.textContent = prod.badge;
    badgeEl.classList.remove('hidden');
  } else {
    badgeEl.classList.add('hidden');
  }

  const oldEl = document.getElementById('pm-old-price');
  if (prod.oldPrice) {
    oldEl.textContent = formatCOP(prod.oldPrice);
    oldEl.classList.remove('hidden');
  } else {
    oldEl.classList.add('hidden');
  }

  const addons = state.config.addons || [];
  document.getElementById('pm-addons-title').textContent = state.config.addonTitle || 'Personaliza tu pedido';
  const addonsList = document.getElementById('pm-addons-list');
  addonsList.innerHTML = addons.map(a => `
    <label class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer hover:border-slate-300">
      <div class="flex items-center gap-2.5">
        <input type="checkbox" data-addon-id="${a.id}" class="w-4 h-4 accent-[#ff441f] rounded" />
        <span class="text-xs sm:text-sm font-semibold text-slate-800">${a.name}</span>
      </div>
      <span class="text-xs font-extrabold text-slate-600">+${formatCOP(a.price)}</span>
    </label>
  `).join('');

  addonsList.querySelectorAll('input[data-addon-id]').forEach(chk => {
    chk.addEventListener('change', () => {
      if (chk.checked) modalAddons.add(chk.dataset.addonId);
      else modalAddons.delete(chk.dataset.addonId);
      updateProductModalTotal();
    });
  });

  updateProductModalTotal();
  document.getElementById('product-modal').classList.remove('hidden');
}

function updateProductModalTotal() {
  if (!modalProd) return;
  const addonsTotal = (state.config.addons || [])
    .filter(a => modalAddons.has(a.id))
    .reduce((sum, a) => sum + Number(a.price), 0);
  const total = (modalProd.price + addonsTotal) * modalQty;
  document.getElementById('pm-qty').textContent = modalQty;
  document.getElementById('pm-btn-total').textContent = formatCOP(total);
}

function addItemToCart(prod, qty, selectedAddons, note) {
  const addonKey = selectedAddons.map(a => a.id).sort().join(',');
  const cartKey = `${prod.id}|${addonKey}|${note.trim().toLowerCase()}`;
  const addonsCost = selectedAddons.reduce((s, a) => s + Number(a.price), 0);
  const unitPrice = prod.price + addonsCost;

  const existing = cart.find(i => i.cartKey === cartKey);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      cartKey,
      productId: prod.id,
      name: prod.name,
      img: prod.img,
      unitPrice,
      qty,
      addons: selectedAddons,
      note: note.trim()
    });
  }
  refreshCartUI();
}

function getCartTotals() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const freeMin = Number(state.config.freeShippingMin || 0);
  const earnedFree = freeMin > 0 && subtotal >= freeMin;
  const delivery = deliveryMode === 'domicilio' && count > 0 && !earnedFree
    ? Number(state.config.deliveryFee || 0)
    : 0;
  return { count, subtotal, delivery, earnedFree, freeMin, total: subtotal + delivery };
}

function refreshCartUI() {
  const { count, subtotal, earnedFree, freeMin, total } = getCartTotals();

  // Barra de envío gratis
  const box = document.getElementById('free-shipping-box');
  if (freeMin > 0) {
    box.classList.remove('hidden');
    const pct = Math.min(100, Math.round((subtotal / freeMin) * 100));
    document.getElementById('free-shipping-bar').style.width = `${pct}%`;
    document.getElementById('free-shipping-pct').textContent = `${pct}%`;
    if (earnedFree) {
      document.getElementById('free-shipping-text').innerHTML =
        `<i class="fas fa-circle-check text-emerald-600 mr-1"></i> ¡Genial! Tu pedido tiene <strong class="text-emerald-700">ENVÍO GRATIS</strong>`;
    } else {
      const rem = freeMin - subtotal;
      document.getElementById('free-shipping-text').innerHTML =
        `<i class="fas fa-truck-fast text-brand mr-1"></i> Te faltan <strong>${formatCOP(rem)}</strong> para <strong>Envío Gratis</strong>`;
    }
  } else {
    box.classList.add('hidden');
  }

  // Barra flotante del carrito (móvil/tablet)
  const bar = document.getElementById('floating-cart-bar');
  if (count === 0) {
    bar.classList.add('hidden');
  } else {
    bar.classList.remove('hidden');
    document.getElementById('cart-count-pill').textContent = count;
    document.getElementById('cart-total-bar').textContent = formatCOP(total);
  }

  // Sidebar de carrito en escritorio (lg+)
  const dBadge = document.getElementById('desktop-cart-badge');
  const dEmpty = document.getElementById('desktop-cart-empty');
  const dFilled = document.getElementById('desktop-cart-filled');
  const dItems = document.getElementById('desktop-cart-items');
  if (dBadge && dEmpty && dFilled && dItems) {
    dBadge.textContent = `${count} ${count === 1 ? 'ítem' : 'ítems'}`;
    if (count === 0) {
      dEmpty.classList.remove('hidden');
      dFilled.classList.add('hidden');
    } else {
      dEmpty.classList.add('hidden');
      dFilled.classList.remove('hidden');
      dItems.innerHTML = cart.map((item, idx) => `
        <div class="flex items-center justify-between gap-2.5 bg-slate-50 border border-slate-200/70 rounded-2xl p-2.5">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${item.img}" alt="${item.name}" class="w-10 h-10 rounded-xl object-cover shrink-0" />
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-slate-900 truncate">${item.name}</div>
              <div class="text-[11px] font-black text-brand">${formatCOP(item.unitPrice * item.qty)}</div>
            </div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-ddec="${idx}" class="w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-black">-</button>
            <span class="w-4 text-center text-xs font-black text-slate-900">${item.qty}</span>
            <button type="button" data-dinc="${idx}" class="w-6 h-6 rounded-md bg-brand text-white text-xs font-black">+</button>
          </div>
        </div>
      `).join('');
      dItems.querySelectorAll('[data-ddec]').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.ddec);
        cart[i].qty -= 1;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        refreshCartUI();
      }));
      dItems.querySelectorAll('[data-dinc]').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.dinc);
        cart[i].qty += 1;
        refreshCartUI();
      }));
      document.getElementById('desktop-subtotal').textContent = formatCOP(subtotal);
      document.getElementById('desktop-total').textContent = formatCOP(total);
    }
  }

  renderProducts();
  if (!document.getElementById('cart-modal').classList.contains('hidden')) {
    renderCartModal();
  }
}

function renderCartModal() {
  const { subtotal, delivery, earnedFree, total } = getCartTotals();
  if (cart.length === 0) {
    document.getElementById('cart-modal').classList.add('hidden');
    return;
  }

  const list = document.getElementById('cart-items-list');
  list.innerHTML = cart.map((item, idx) => `
    <div class="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200/70 rounded-2xl p-3">
      <div class="flex items-center gap-3 min-w-0">
        <img src="${item.img}" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover shrink-0" />
        <div class="min-w-0">
          <div class="text-xs font-extrabold text-slate-900 truncate">${item.name}</div>
          ${item.addons.length ? `<div class="text-[10px] text-slate-500 truncate">+ ${item.addons.map(a => a.name).join(', ')}</div>` : ''}
          ${item.note ? `<div class="text-[10px] text-amber-600 italic truncate">"${item.note}"</div>` : ''}
          <div class="text-xs font-black text-brand mt-0.5">${formatCOP(item.unitPrice * item.qty)}</div>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" data-cdec="${idx}" class="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-black">-</button>
        <span class="w-5 text-center text-xs font-black text-slate-900">${item.qty}</span>
        <button type="button" data-cinc="${idx}" class="w-7 h-7 rounded-lg bg-brand text-white text-xs font-black">+</button>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-cdec]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.cdec);
    cart[i].qty -= 1;
    if (cart[i].qty <= 0) cart.splice(i, 1);
    refreshCartUI();
  }));
  list.querySelectorAll('[data-cinc]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.cinc);
    cart[i].qty += 1;
    refreshCartUI();
  }));

  document.getElementById('summary-subtotal').textContent = formatCOP(subtotal);
  document.getElementById('summary-delivery').textContent =
    deliveryMode === 'recoger' ? 'Gratis (Recoger)' : (earnedFree ? '¡GRATIS!' : formatCOP(delivery));
  document.getElementById('summary-total').textContent = formatCOP(total);
  document.getElementById('summary-nequi').textContent = state.config.nequi
    ? `Nequi / Daviplata oficial: ${state.config.nequi}`
    : '';
}

function sendWhatsAppOrder() {
  if (cart.length === 0) return;
  const { subtotal, delivery, earnedFree, total } = getCartTotals();

  const name = document.getElementById('cust-name').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const payment = document.getElementById('cust-payment').value;
  const notes = document.getElementById('cust-notes').value.trim();

  if (!name) {
    alert('Escribe tu nombre completo para confirmar el pedido.');
    document.getElementById('cust-name').focus();
    return;
  }
  if (deliveryMode === 'domicilio' && !address) {
    alert('Ingresa tu dirección y barrio para el domicilio.');
    document.getElementById('cust-address').focus();
    return;
  }

  const itemLines = cart.map(i => {
    const extras = i.addons.length ? ` (+ ${i.addons.map(a => a.name).join(', ')})` : '';
    const noteTxt = i.note ? ` [${i.note}]` : '';
    return `• ${i.qty}x ${i.name}${extras}${noteTxt} — ${formatCOP(i.unitPrice * i.qty)}`;
  });

  const shippingLabel = deliveryMode === 'recoger'
    ? 'Recoger en tienda ($0)'
    : (earnedFree ? 'ENVÍO GRATIS ($0)' : formatCOP(delivery));

  const lines = [
    `*NUEVO PEDIDO — ${state.config.name.toUpperCase()}*`,
    '',
    ...itemLines,
    '',
    `Subtotal: ${formatCOP(subtotal)}`,
    `Envío: ${shippingLabel}`,
    `*TOTAL A PAGAR: ${formatCOP(total)}*`,
    '',
    `Cliente: ${name}`,
    `Entrega: ${deliveryMode === 'domicilio' ? address : 'Recoge en tienda'}`,
    `Método de pago: ${payment}`,
    notes ? `Nota: ${notes}` : ''
  ].filter(Boolean);

  const phone = (state.config.whatsapp || '').replace(/\D/g, '');
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
}

function openAdminModal() {
  const c = state.config;
  document.getElementById('edit-name').value = c.name || '';
  document.getElementById('edit-whatsapp').value = c.whatsapp || '';
  document.getElementById('edit-delivery').value = c.deliveryFee || 0;
  document.getElementById('edit-city').value = c.city || '';
  document.getElementById('edit-free-min').value = c.freeShippingMin || 0;
  document.getElementById('edit-nequi').value = c.nequi || '';
  document.getElementById('edit-eta').value = c.eta || '25–35 min';
  document.getElementById('edit-slogan').value = c.slogan || '';
  document.getElementById('admin-modal').classList.remove('hidden');
}

// Event bindings
document.getElementById('search-input').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderPromos();
  renderProducts();
});

document.getElementById('btn-reset-search').addEventListener('click', () => {
  searchQuery = '';
  activeCategory = 'Todos';
  document.getElementById('search-input').value = '';
  renderCategories();
  renderPromos();
  renderProducts();
});

document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state = clonePreset(btn.dataset.preset);
    cart = [];
    activeCategory = 'Todos';
    searchQuery = '';
    document.getElementById('search-input').value = '';
    saveState();
    renderHeader();
    renderCategories();
    renderPromos();
    refreshCartUI();
  });
});

// Product modal listeners
document.getElementById('btn-close-pm').addEventListener('click', () => {
  document.getElementById('product-modal').classList.add('hidden');
});
document.getElementById('pm-dec').addEventListener('click', () => {
  if (modalQty > 1) { modalQty -= 1; updateProductModalTotal(); }
});
document.getElementById('pm-inc').addEventListener('click', () => {
  modalQty += 1; updateProductModalTotal();
});
document.getElementById('pm-add-btn').addEventListener('click', () => {
  if (!modalProd) return;
  const selectedAddons = (state.config.addons || []).filter(a => modalAddons.has(a.id));
  const note = document.getElementById('pm-note').value;
  addItemToCart(modalProd, modalQty, selectedAddons, note);
  document.getElementById('product-modal').classList.add('hidden');
});

// Cart modal listeners
document.getElementById('btn-open-cart').addEventListener('click', () => {
  renderCartModal();
  document.getElementById('cart-modal').classList.remove('hidden');
});
const desktopCheckoutBtn = document.getElementById('btn-desktop-checkout');
if (desktopCheckoutBtn) {
  desktopCheckoutBtn.addEventListener('click', () => {
    renderCartModal();
    document.getElementById('cart-modal').classList.remove('hidden');
  });
}
document.getElementById('btn-close-cart').addEventListener('click', () => {
  document.getElementById('cart-modal').classList.add('hidden');
});
document.getElementById('btn-clear-cart').addEventListener('click', () => {
  cart = [];
  refreshCartUI();
});
document.getElementById('btn-send-whatsapp').addEventListener('click', sendWhatsAppOrder);

document.querySelectorAll('.delivery-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    deliveryMode = btn.dataset.delivery;
    document.querySelectorAll('.delivery-opt').forEach(b => {
      const active = b.dataset.delivery === deliveryMode;
      b.className = active
        ? 'delivery-opt py-2.5 px-3 rounded-xl border-2 border-[#ff441f] bg-orange-50 text-brand text-xs font-extrabold flex items-center justify-center gap-2'
        : 'delivery-opt py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-xs font-bold flex items-center justify-center gap-2';
    });
    document.getElementById('address-wrap').classList.toggle('hidden', deliveryMode !== 'domicilio');
    refreshCartUI();
  });
});

// Admin modal listeners
document.getElementById('btn-open-admin').addEventListener('click', openAdminModal);
document.getElementById('btn-open-admin-top').addEventListener('click', openAdminModal);
document.getElementById('btn-close-admin').addEventListener('click', () => {
  document.getElementById('admin-modal').classList.add('hidden');
});
document.getElementById('btn-save-admin').addEventListener('click', () => {
  state.config.name = document.getElementById('edit-name').value.trim() || 'Mi Tienda';
  state.config.whatsapp = document.getElementById('edit-whatsapp').value.trim() || '573246656083';
  state.config.deliveryFee = Number(document.getElementById('edit-delivery').value || 0);
  state.config.city = document.getElementById('edit-city').value.trim() || 'Barranquilla';
  state.config.freeShippingMin = Number(document.getElementById('edit-free-min').value || 0);
  state.config.nequi = document.getElementById('edit-nequi').value.trim();
  state.config.eta = document.getElementById('edit-eta').value.trim() || '25–35 min';
  state.config.slogan = document.getElementById('edit-slogan').value.trim() || '';
  saveState();
  renderHeader();
  refreshCartUI();
  document.getElementById('admin-modal').classList.add('hidden');
});

document.getElementById('btn-add-product').addEventListener('click', () => {
  const name = document.getElementById('new-prod-name').value.trim();
  const price = Number(document.getElementById('new-prod-price').value || 0);
  const category = document.getElementById('new-prod-cat').value.trim() || 'Destacados';
  const img = document.getElementById('new-prod-img').value.trim() || state.config.cover;
  const desc = document.getElementById('new-prod-desc').value.trim() || 'Producto destacado disponible para entrega inmediata.';

  if (!name || price <= 0) {
    alert('Ingresa un nombre y un precio válido.');
    return;
  }

  state.products.unshift({
    id: 'p_' + Date.now(),
    name, category, price, oldPrice: 0, promo: false, badge: 'NUEVO', desc, img
  });
  document.getElementById('new-prod-name').value = '';
  document.getElementById('new-prod-price').value = '';
  document.getElementById('new-prod-desc').value = '';
  document.getElementById('new-prod-img').value = '';
  saveState();
  renderCategories();
  renderProducts();
  alert(`"${name}" agregado al catálogo.`);
});

// Init
renderHeader();
renderCategories();
renderPromos();
refreshCartUI();
