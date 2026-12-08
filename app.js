// ============================================================
// SPOT · LOGICA DE LA APLICACIÓN
// ============================================================

// ============================================================
// MODO OSCURO / CLARO (W3Schools CSS Variables)
// Referencia: https://www.w3schools.com/htmlcss/htmlcss_variables.asp
// ============================================================
function toggleTheme() {
  const isLight = document.body.classList.toggle('light-mode');
  try {
    localStorage.setItem('spot_theme', isLight ? 'light' : 'dark');
  } catch(e) {}
  syncThemeUI(isLight);
  showToast(isLight ? '☀️ Modo Claro activado' : '🌙 Modo Oscuro activado');
}

function syncThemeUI(isLight) {
  const ico = document.getElementById('theme-ico');
  const txt = document.getElementById('theme-text');
  if (ico) ico.textContent = isLight ? '🌙' : '☀️';
  if (txt) txt.textContent = isLight ? 'Modo Oscuro' : 'Modo Claro';
}

function initTheme() {
  try {
    const saved = localStorage.getItem('spot_theme');
    if (saved === 'light') {
      document.body.classList.add('light-mode');
      syncThemeUI(true);
    } else {
      syncThemeUI(false);
    }
  } catch(e) {}
}

// Inicializar tema de inmediato
initTheme();

// ============================================================
// PLATILLOS DEL NEGOCIO (HAMBURGUESAS ARTESANALES SPOT)
// Cada platillo incluye: Nombre, Ingredientes respectivos y Precio
// ============================================================
const BURGERS = [
  { 
    name: 'Jr.', 
    emoji: '🍔', 
    badge: 'La Clásica Ligera',
    desc: 'La pequeña ideal para empezar con el inconfundible toque de la casa.', 
    ingredients: 'Carne 100% de res a la plancha (120g), queso cheddar americano fundido, lechuga fresca, jitomate, pepinillos y aderezo especial en pan brioche.',
    price: 100 
  },
  { 
    name: 'Classy', 
    emoji: '🍔', 
    badge: 'Favorita de la Colonia',
    desc: 'Nuestra hamburguesa insignia con el balance perfecto de sabor tradicional.', 
    ingredients: 'Carne de res seleccionada (180g), doble queso cheddar derretido, tocino ahumado crujiente, cebolla caramelizada suave y salsa secreta Classy en pan brioche artesanal.',
    price: 130 
  },
  { 
    name: 'Jalapeño Popper', 
    emoji: '🌶️', 
    badge: 'Picosita Especial',
    desc: 'Un balance irresistible entre la suavidad del queso crema y el toque mexicano.', 
    ingredients: 'Carne de res (180g), queso crema Philadelphia, chiles jalapeños toreados crujientes, queso monterrey jack derretido, tocino crocante y aderezo chipotle.',
    price: 150 
  },
  { 
    name: 'Champion', 
    emoji: '🏆', 
    badge: 'Para Campeones',
    desc: 'Doble porción creada para los paladares más exigentes y con gran apetito.', 
    ingredients: 'Doble medallón de carne de res (240g), costra de queso gouda y cheddar a la plancha, tocino glaseado en maple, cebolla crujiente frita y salsa BBQ artesanal.',
    price: 150 
  },
  { 
    name: 'Habanero Popper', 
    emoji: '🔥', 
    badge: 'Muy Picosa',
    desc: 'Picor audaz y ahumado de habanero tatemado, solo para verdaderos valientes.', 
    ingredients: 'Carne jugosa de res (180g), queso pepper jack picante, mermelada casera de habanero asado, tiras de tocino ahumado, guacamole fresco y alioli de ajo rostizado.',
    price: 150 
  },
  { 
    name: 'Brisket', 
    emoji: '🥩', 
    badge: 'Ahumado 12 Horas',
    desc: 'Sabor ahumado a la leña, contundente, suave y extremadamente jugoso.', 
    ingredients: 'Carne de res premium (180g), brisket de res deshebrado ahumado lentamente por 12 horas, queso cheddar añejo, aros de cebolla crujientes y salsa BBQ Bourbon.',
    price: 200, 
    big: true 
  },
  { 
    name: 'Burbu Monster', 
    emoji: '👹', 
    badge: 'La Monstruosa',
    desc: 'La más grande y legendaria del menú: una descomunal combinación de carnes y quesos.', 
    ingredients: 'Triple carne 100% de res (360g), queso cheddar y queso suizo derretidos, salchicha polaca asada a la plancha, champiñones salteados al ajillo, tocino doble y aderezo ceniza de habanero.',
    price: 250, 
    big: true 
  },
];

const cart = {};

// Renderizar hamburguesas en la lista con sus ingredientes y precios
function renderBurgers() {
  const container = document.getElementById('burgers-grid');
  if (!container) return;
  container.innerHTML = BURGERS.map((b, i) => `
    <div class="m-item${b.big ? ' big' : ''}" id="mi-${i}">
      <div class="item-badge-row">
        <span class="item-badge">${b.badge || 'Especialidad'}</span>
        ${b.big ? '<span class="item-badge big-badge">Extra Grande</span>' : ''}
      </div>
      <div class="item-info">
        <h3>${b.emoji} ${b.name}</h3>
        <p class="item-desc">${b.desc}</p>
        <div class="item-ingredients">
          <span class="ing-title">🥗 Ingredientes:</span>
          <p class="ing-text">${b.ingredients}</p>
        </div>
      </div>
      <div class="item-bot">
        <div class="price-wrap">
          <span class="price-label">Precio</span>
          <span class="price">$${b.price}</span>
        </div>
        <div id="bc-${i}">
          <button class="btn-add" onclick="addBurger(${i})" title="Agregar ${b.name}" aria-label="Agregar ${b.name} al carrito">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Agregar hamburguesa
function addBurger(i) {
  const b = BURGERS[i];
  const k = 'b' + i;
  if (!cart[k]) cart[k] = { name: b.name, price: b.price, qty: 0 };
  cart[k].qty++;
  syncCtrl(i);
  updateCart();
  showToast(b.emoji + ' ' + b.name + ' agregado!');
}

// Agregar cualquier producto general (papas, refrescos, aderezos)
function addToCart(name, price) {
  const k = 'x' + name.replace(/\W/g, '');
  if (!cart[k]) cart[k] = { name, price, qty: 0 };
  cart[k].qty++;
  updateCart();
  showToast(name + ' agregado!');
}

// Modificar cantidad
function changeQty(k, d) {
  if (!cart[k]) return;
  cart[k].qty += d;
  if (cart[k].qty <= 0) delete cart[k];
  if (k[0] === 'b') syncCtrl(+k.slice(1));
  updateCart();
}

// Sincronizar control de cantidad en la tarjeta del menú
function syncCtrl(i) {
  const k = 'b' + i;
  const el = document.getElementById('bc-' + i);
  if (!el) return;
  const qty = cart[k] ? cart[k].qty : 0;
  if (qty === 0) {
    el.innerHTML = '<button class="btn-add" onclick="addBurger(' + i + ')">+</button>';
  } else {
    el.innerHTML = `
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="changeQty('${k}', -1)">&#x2212;</button>
        <span class="qty-n">${qty}</span>
        <button class="qty-btn" onclick="changeQty('${k}', 1)">+</button>
      </div>
    `;
  }
}

// Actualizar vista del carrito
function updateCart() {
  const entries = Object.entries(cart);
  const count   = entries.reduce((s, [, v]) => s + v.qty, 0);
  const total   = entries.reduce((s, [, v]) => s + v.price * v.qty, 0);
  
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.style.display = count > 0 ? 'flex' : 'none';
    badge.textContent = count;
  }
  
  const totalEl = document.getElementById('cart-total');
  if (totalEl) totalEl.textContent = '$' + total;
  
  const btnCheckout = document.getElementById('btn-checkout');
  if (btnCheckout) btnCheckout.disabled = count === 0;

  const body = document.getElementById('cart-body');
  if (!body) return;
  
  if (!entries.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="ico">🛒</div>
        <p>Tu carrito está vacío</p>
        <p style="font-size:.85rem;margin-top:4px">Agrega algo del menú</p>
      </div>
    `;
    return;
  }

  body.innerHTML = entries.map(([k, v]) => `
    <div class="cart-row">
      <div class="cart-info">
        <h4>${v.name}</h4>
        <span>$${v.price * v.qty}</span>
      </div>
      <div class="cart-qty">
        <button class="qty-btn" onclick="changeQty('${k}', -1)">&#x2212;</button>
        <span class="qty-n">${v.qty}</span>
        <button class="qty-btn" onclick="changeQty('${k}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

// Enviar pedido por WhatsApp
function checkout() {
  const items = Object.values(cart);
  if (!items.length) return;
  const total = items.reduce((s, v) => s + v.price * v.qty, 0);
  const lines = items.map(v => '- ' + v.qty + 'x ' + v.name + ' = $' + (v.price * v.qty)).join('\n');
  const commentEl = document.getElementById('cart-comments');
  const comments = commentEl ? commentEl.value.trim() : '';
  
  let msgText = 'Hola Spot! Quiero ordenar:\n\n' + lines + '\n\nTotal: $' + total + ' MXN';
  if (comments) {
    msgText += '\n\n📝 Notas / Detalles adicionales:\n' + comments;
  }
  msgText += '\n\n#LIFE IS OUR SPOT!';

  const msg = encodeURIComponent(msgText);
  window.open('https://wa.me/528149839966?text=' + msg, '_blank');
}

// Abrir / cerrar carrito
function toggleCart() {
  const sb = document.getElementById('cart-sb');
  const ov = document.getElementById('cart-ov');
  if (!sb || !ov) return;
  sb.classList.toggle('open');
  ov.classList.toggle('open');
  document.body.style.overflow = sb.classList.contains('open') ? 'hidden' : '';
}

// Navegación entre vistas (home / menu)
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + id);
  if (target) target.classList.add('active');
  window.scrollTo(0, 0);
  if (id === 'menu') renderBurgers();
}

// Scroll a sección específica de la carta
function goSection(id, btn) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

// Modales de Auth
function openModal(tab) {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.add('open');
  switchTab(tab);
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

function switchTab(tab) {
  const isLogin = tab === 'login';
  const tabIn = document.getElementById('tab-in');
  const tabUp = document.getElementById('tab-up');
  const formIn = document.getElementById('form-login');
  const formUp = document.getElementById('form-register');
  const sub = document.getElementById('modal-sub');

  if (tabIn) tabIn.classList.toggle('active', isLogin);
  if (tabUp) tabUp.classList.toggle('active', !isLogin);
  if (formIn) formIn.style.display = isLogin ? 'block' : 'none';
  if (formUp) formUp.style.display = isLogin ? 'none' : 'block';
  if (sub) sub.textContent = isLogin ? 'Accede a tu cuenta' : 'Crea tu cuenta Spot';
  clearErr();
}

function showErr(msg) {
  const e = document.getElementById('modal-err');
  if (e) { e.textContent = msg; e.classList.add('show'); }
}

function clearErr() {
  const e = document.getElementById('modal-err');
  if (e) e.classList.remove('show');
}

// Toasts de notificación
let _tt;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_tt);
  _tt = setTimeout(() => { t.classList.remove('show'); }, 2800);
}

// Estado abierto/cerrado según horario de Monterrey
(function checkSchedule() {
  try {
    const p = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Monterrey',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    }).formatToParts(new Date());
    
    const d = p.find(x => x.type === 'weekday').value;
    const h = +p.find(x => x.type === 'hour').value % 24 + +p.find(x => x.type === 'minute').value / 60;
    const close = d === 'Sat' ? 23 : d === 'Sun' ? -1 : 22;
    const open  = close > 0 && h >= 13 && h < close;
    
    const el = document.getElementById('status');
    if (el) {
      el.hidden = false;
      el.className = 'status-pill ' + (open ? 'open' : 'closed');
      el.textContent = open ? 'Abierto ahora' : 'Cerrado ahora';
    }
  } catch(e) {}
})();

// Cerrar modal al tocar overlay e inicializar vistas
document.addEventListener('DOMContentLoaded', () => {
  const authModal = document.getElementById('auth-modal');
  if (authModal) {
    authModal.addEventListener('click', e => {
      if (e.target === e.currentTarget) closeModal();
    });
  }
  renderBurgers();
});

// Exponer funciones globales
Object.assign(window, {
  toggleTheme,
  showPage,
  toggleCart,
  goSection,
  addBurger,
  addToCart,
  changeQty,
  checkout,
  openModal,
  closeModal,
  switchTab,
  showErr,
  clearErr,
  showToast,
  BURGERS
});

renderBurgers();
updateCart();
