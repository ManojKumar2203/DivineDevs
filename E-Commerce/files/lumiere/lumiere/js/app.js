/* ===== LUMIÈRE — Supabase Config & Product Data ===== */

// ─── SUPABASE CONFIGURATION ─────────────────────────────────────────────────
// Replace these with your actual Supabase project values
const SUPABASE_URL = 'https://dbsebrtuccpktqablesa.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRic2VicnR1Y2Nwa3RxYWJsZXNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyMDYwNjUsImV4cCI6MjA5MDc4MjA2NX0.3E18EVCug8pogGGGE1ZWt48tc-ELxVFZIarhHm_wtXU';

// Load Supabase client (loaded via CDN in each HTML page)
let supabase;
function initSupabase() {
  if (window.supabaseClient) {
    supabase = window.supabaseClient.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    checkDBConnection();
  }
}

async function checkDBConnection() {
  const badge = document.getElementById('db-status');
  if (!badge) return;
  try {
    const { error } = await supabase.from('products').select('id').limit(1);
    if (error) throw error;
    badge.className = 'db-status connected';
    badge.innerHTML = '<span class="dot"></span> Supabase Connected';
  } catch {
    badge.className = 'db-status disconnected';
    badge.innerHTML = '<span class="dot"></span> DB Offline (local)';
  }
}

// ─── RAZORPAY CONFIGURATION ─────────────────────────────────────────────────
const RAZORPAY_KEY_ID = 'rzp_test_YOUR_KEY_ID'; // Replace with your Razorpay key

// ─── PRODUCT DATA ────────────────────────────────────────────────────────────
const P = [
  {id:1,  name:'Venetian Glass Vase',         cat:'Decor',     price:4299,  orig:5500,  badge:'Sale',    e:'🏺', r:4.8, desc:'Hand-blown in Venice with gold leaf details — a stunning centrepiece.',det:'Dimensions: 30cm H × 14cm W. Care: Wipe with damp cloth.'},
  {id:2,  name:'Aromatic Cedar Candle',        cat:'Fragrance', price:1799,  orig:2200,  badge:'Popular', e:'🕯️',r:4.9, desc:'90-hour burn with rich cedar, sandalwood, and vanilla. Hand-poured.',det:'Weight: 400g. Burn: ~90 hrs. Wick: Cotton.'},
  {id:3,  name:'Moroccan Brass Lantern',       cat:'Lighting',  price:6499,  orig:7999,  badge:'New',     e:'🪔', r:4.7, desc:'Hand-etched brass lantern casting beautiful geometric light patterns.',det:'H: 45cm. Bulb: E27 max 40W. Indoor use.'},
  {id:4,  name:'Linen Throw Cushion',          cat:'Textiles',  price:999,   orig:1400,  badge:'',        e:'🛋️',r:4.6, desc:'Belgian linen cushion with feather-down insert. Ivory and sage.',det:'50×50cm. 100% Belgian linen. Machine washable.'},
  {id:5,  name:'Marble Tea Coasters (×4)',     cat:'Serveware', price:2499,  orig:3200,  badge:'Sale',    e:'🪨', r:4.7, desc:'Carrara marble coasters with gold metal holder stand. Set of 4.',det:'Dia: 10cm each. Cork backing.'},
  {id:6,  name:'Dried Pampas Bouquet',         cat:'Decor',     price:1599,  orig:2000,  badge:'',        e:'🌾', r:4.5, desc:'Ethically harvested dried pampas — minimal, natural, and elegant.',det:'Height: ~70cm. Long lasting (1+ year).'},
  {id:7,  name:'Rattan Pendant Light',         cat:'Lighting',  price:8999,  orig:11000, badge:'New',     e:'💡', r:4.8, desc:'Handwoven rattan pendant casting warm, dappled glow.',det:'Dia: 55cm. Adjustable drop up to 150cm.'},
  {id:8,  name:'Cashmere Throw Blanket',       cat:'Textiles',  price:12499, orig:15000, badge:'Popular', e:'🧣', r:4.9, desc:'100% Grade-A Mongolian cashmere in herringbone weave. Impossibly soft.',det:'130×180cm. 100% cashmere. Dry clean only.'},
  {id:9,  name:'Ceramic Pour-Over Set',        cat:'Serveware', price:3299,  orig:4000,  badge:'',        e:'☕', r:4.7, desc:'Matte stoneware pour-over, carafe, and two espresso cups.',det:'Carafe: 600ml. Cups: 120ml. Hand wash.'},
  {id:10, name:'Gold Leaf Wall Mirror',        cat:'Decor',     price:14999, orig:18000, badge:'Sale',    e:'🪞', r:4.9, desc:'Arch mirror with hand-applied 24K gold leaf frame. A statement piece.',det:'H: 120cm, W: 60cm. Wall fixings included.'},
  {id:11, name:'Bergamot Reed Diffuser',       cat:'Fragrance', price:2199,  orig:2800,  badge:'',        e:'🌿', r:4.6, desc:'60-day bergamot, white tea, and musk fragrance in amber glass.',det:'200ml. ~60 days. 8 rattan reeds included.'},
  {id:12, name:'Travertine Bookends',          cat:'Decor',     price:5499,  orig:6800,  badge:'New',     e:'📚', r:4.5, desc:'Solid travertine bookends with sculptural half-moon silhouettes.',det:'H: 20cm. Weight: 1.1kg per piece.'},
  {id:13, name:'Velvet Dining Chair',          cat:'Textiles',  price:18999, orig:22000, badge:'Popular', e:'🪑', r:4.8, desc:'Deep-tufted dusty-rose velvet chair with solid oak tapered legs.',det:'Seat H: 47cm. Total H: 88cm. Max load: 120kg.'},
  {id:14, name:'Antique Brass Tray Set',       cat:'Serveware', price:3799,  orig:4500,  badge:'',        e:'✨', r:4.6, desc:'Nested set of three antiqued-brass trays — perfect for any display.',det:'Sizes: 30cm, 22cm, 15cm.'},
  {id:15, name:'Japanese Incense Box',         cat:'Fragrance', price:1299,  orig:1600,  badge:'Sale',    e:'🎋', r:4.7, desc:'5 premium Japanese incense fragrances with cedar incense holder.',det:'10 sticks × 5 scents. Burn: 25 min/stick.'},
  {id:16, name:'Wabi-Sabi Table Lamp',         cat:'Lighting',  price:7299,  orig:9000,  badge:'New',     e:'🔆', r:4.8, desc:'Hand-thrown stoneware base in earth-glaze with natural linen shade.',det:'Base H: 30cm. Shade dia: 25cm. E27 max 60W.'},
  {id:17, name:'Handwoven Wall Tapestry',      cat:'Textiles',  price:9499,  orig:12000, badge:'Popular', e:'🖼️',r:4.7, desc:'Hand-knotted macramé tapestry by Rajasthan artisans. Earthy tones.',det:'W: 90cm, H: 130cm. Natural cotton.'},
  {id:18, name:'Obsidian Fruit Bowl',          cat:'Serveware', price:6999,  orig:8500,  badge:'',        e:'🍇', r:4.6, desc:'Sculptural matte-black obsidian stone bowl — a dramatic centrepiece.',det:'Dia: 32cm. H: 9cm. Weight: 2.4kg.'},
  {id:19, name:'Rose Quartz Bookmarks (×3)',   cat:'Decor',     price:799,   orig:1000,  badge:'Sale',    e:'💎', r:4.4, desc:'Polished rose quartz bookmarks with gold tassel. For book lovers.',det:'L: 15cm each. Velvet pouch included.'},
  {id:20, name:'Oud Noir Luxury Candle',       cat:'Fragrance', price:4599,  orig:5800,  badge:'New',     e:'🖤', r:4.9, desc:'Signature 120-hour candle in reusable black matte vessel. Deep oud, amber, rose.',det:'Weight: 500g. Burn: ~120 hrs. Lead-free wick.'},
];

// ─── SHARED STATE ─────────────────────────────────────────────────────────────
let user = null;
let cart = JSON.parse(localStorage.getItem('lumiere_cart') || '{}');
let wl = JSON.parse(localStorage.getItem('lumiere_wl') || '{"Favorites":[]}');
let wlC = JSON.parse(localStorage.getItem('lumiere_wlC') || '["Favorites"]');
let wtab = 'Favorites';
let fp = [...P];

function saveState() {
  localStorage.setItem('lumiere_cart', JSON.stringify(cart));
  localStorage.setItem('lumiere_wl', JSON.stringify(wl));
  localStorage.setItem('lumiere_wlC', JSON.stringify(wlC));
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────
const PAGES = { home: 'index.html', about: 'about.html', shop: 'shop.html', contact: 'contact.html', wishlist: 'wishlist.html', cart: 'cart.html' };
function go(p) {
  saveState();
  window.location.href = PAGES[p] || 'index.html';
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function toast(m) {
  const c = document.getElementById('tc');
  if (!c) return;
  const t = document.createElement('div');
  t.className = 'tst';
  t.textContent = m;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3100);
}

// ─── BADGE ────────────────────────────────────────────────────────────────────
function bdg() {
  const cc = Object.values(cart).reduce((s, i) => s + i.q, 0);
  const wc = wlC.reduce((s, c) => s + (wl[c] || []).length, 0);
  const cb = document.getElementById('cb'), wb = document.getElementById('wb');
  if (cb) cc > 0 ? (cb.classList.remove('hidden'), cb.textContent = cc) : cb.classList.add('hidden');
  if (wb) wc > 0 ? (wb.classList.remove('hidden'), wb.textContent = wc) : wb.classList.add('hidden');
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
let pa = null;
function openLogin() { document.getElementById('lm').classList.remove('hidden'); }
function closeLogin() { document.getElementById('lm').classList.add('hidden'); }
function swL(t, el) {
  document.querySelectorAll('.lt').forEach(x => x.classList.remove('act')); el.classList.add('act');
  document.getElementById('lf').classList.toggle('hidden', t !== 'l');
  document.getElementById('rf').classList.toggle('hidden', t !== 'r');
}

async function doLogin() {
  const e = document.getElementById('le').value.trim(), p = document.getElementById('lp').value.trim();
  if (!e || !p) { toast('⚠️ Enter email and password.'); return; }
  try {
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email: e, password: p });
      if (error) throw error;
      setU(data.user.user_metadata?.name || e.split('@')[0]);
    } else {
      setU(e.split('@')[0]);
    }
    closeLogin(); toast('👋 Welcome back, ' + user + '!');
    if (pa) { pa(); pa = null; }
  } catch (err) {
    toast('❌ ' + (err.message || 'Login failed'));
  }
}

async function doReg() {
  const n = document.getElementById('rn').value.trim(), e = document.getElementById('re').value.trim(), p = document.getElementById('rp').value.trim();
  if (!n || !e || !p) { toast('⚠️ Fill all fields.'); return; }
  if (p.length < 6) { toast('⚠️ Password min. 6 chars.'); return; }
  try {
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({ email: e, password: p, options: { data: { name: n } } });
      if (error) throw error;
      setU(n.split(' ')[0]);
    } else {
      setU(n.split(' ')[0]);
    }
    closeLogin(); toast('🎉 Welcome, ' + user + '!');
    if (pa) { pa(); pa = null; }
  } catch (err) {
    toast('❌ ' + (err.message || 'Registration failed'));
  }
}

function setU(n) {
  user = n;
  localStorage.setItem('lumiere_user', n);
  const lbtn = document.getElementById('lbtn');
  const ud = document.getElementById('ud');
  const uname = document.getElementById('uname');
  if (lbtn) lbtn.classList.add('hidden');
  if (ud) { ud.classList.remove('hidden'); ud.style.display = 'flex'; }
  if (uname) uname.textContent = n;
}

function logout() {
  user = null;
  localStorage.removeItem('lumiere_user');
  if (supabase) supabase.auth.signOut();
  document.getElementById('lbtn')?.classList.remove('hidden');
  document.getElementById('ud')?.classList.add('hidden');
  toast('👋 Logged out!');
}

function need(fn) { user ? fn() : (pa = fn, openLogin()); }

function restoreUser() {
  const saved = localStorage.getItem('lumiere_user');
  if (saved) setU(saved);
}

// ─── CART ─────────────────────────────────────────────────────────────────────
function addCart(id) {
  need(() => {
    const p = P.find(x => x.id === id); if (!p) return;
    cart[id] ? cart[id].q++ : cart[id] = { p, q: 1 };
    saveState(); toast('🛒 "' + p.name + '" added!'); bdg();
  });
}
function remCart(id) { delete cart[id]; saveState(); bdg(); if (typeof rCart === 'function') rCart(); toast('✓ Removed.'); }
function updQ(id, d) {
  if (!cart[id]) return;
  cart[id].q = Math.max(1, cart[id].q + d);
  saveState(); if (typeof rCart === 'function') rCart(); bdg();
}

// ─── WISHLIST ─────────────────────────────────────────────────────────────────
function togWL(id) {
  need(() => {
    const p = P.find(x => x.id === id);
    if (!wl[wtab]) wl[wtab] = [];
    const i = wl[wtab].findIndex(x => x.id === id);
    if (i > -1) { wl[wtab].splice(i, 1); toast('💔 Removed from ' + wtab); }
    else { wl[wtab].push(p); toast('❤️ Added to ' + wtab + '!'); }
    saveState(); bdg();
    document.querySelectorAll('[data-w="' + id + '"]').forEach(b => {
      const on = isWL(id); b.classList.toggle('on', on);
      b.innerHTML = on ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
    });
    if (typeof rWL === 'function') rWL();
  });
}
function isWL(id) { return wlC.some(c => (wl[c] || []).some(p => p.id === id)); }
function remWL(id, t) { wl[t] = (wl[t] || []).filter(p => p.id !== id); saveState(); bdg(); if (typeof rWL === 'function') rWL(); toast('✓ Removed.'); }

// ─── PRODUCT CARD RENDERER ────────────────────────────────────────────────────
function card(p, isW = false, t = '') {
  const on = isWL(p.id);
  return `<div class="${isW ? 'wcw' : ''}">
    ${isW ? `<button class="wr" onclick="remWL(${p.id},'${t}')"><i class="fa-solid fa-xmark"></i></button>` : ''}
    <div class="pc">
      <div class="pimg">
        ${p.e}
        ${p.badge ? `<span class="pbdg">${p.badge}</span>` : ''}
      </div>
      <div class="pb">
        <div class="pct">${p.cat}</div>
        <div class="pn">${p.name}</div>
        <div class="pd">${p.desc.substring(0, 72)}…</div>
        <div class="ppr">
          <div class="pp">₹${p.price.toLocaleString('en-IN')}<span class="po">₹${p.orig.toLocaleString('en-IN')}</span></div>
          <div class="pst">${'★'.repeat(Math.floor(p.r))} <small style="color:var(--gray);font-size:0.7rem;">${p.r}</small></div>
        </div>
        <div class="pf">
          <button class="bd" onclick="openM(${p.id})">More Details</button>
          <button class="bw2 ${on ? 'on' : ''}" data-w="${p.id}" onclick="togWL(${p.id})">${on ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>'}</button>
          <button class="bc" onclick="addCart(${p.id})"><i class="fa-solid fa-cart-shopping"></i>Cart</button>
        </div>
      </div>
    </div>
  </div>`;
}

// ─── PRODUCT MODAL ────────────────────────────────────────────────────────────
function openM(id) {
  const p = P.find(x => x.id === id); if (!p) return;
  const on = isWL(p.id);
  document.getElementById('mc').innerHTML = `
    <div class="mim">${p.e}</div>
    <div class="min2">
      <div class="mca">${p.cat}</div>
      <div class="mna">${p.name}</div>
      <div class="mpr">₹${p.price.toLocaleString('en-IN')}<s>₹${p.orig.toLocaleString('en-IN')}</s></div>
      <div class="mde">${p.desc}</div>
      <div class="mme">
        <div class="mmr"><i class="fa-solid fa-ruler-combined"></i><span>${p.det}</span></div>
        <div class="mmr"><i class="fa-solid fa-truck-fast"></i><span>Free shipping above ₹2,999</span></div>
        <div class="mmr"><i class="fa-solid fa-rotate-left"></i><span>30-day hassle-free returns</span></div>
        <div class="mmr"><i class="fa-solid fa-star" style="color:#f59e0b;"></i><span>Rated ${p.r}/5 by customers</span></div>
      </div>
      <div class="mac">
        <button class="bpr" onclick="addCart(${p.id});document.getElementById('pm').classList.add('hidden')"><i class="fa-solid fa-cart-shopping"></i>Add to Cart</button>
        <button class="bw2 ${on ? 'on' : ''}" data-w="${p.id}" onclick="togWL(${p.id})" style="padding:11px 16px;border-radius:8px;font-size:1rem;">${on ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>'}</button>
      </div>
    </div>`;
  document.getElementById('pm').classList.remove('hidden');
}

// ─── RAZORPAY PAYMENT ─────────────────────────────────────────────────────────
async function initiateRazorpay(total, items) {
  if (!user) { openLogin(); return; }

  // Show loading overlay
  const overlay = document.createElement('div');
  overlay.className = 'rzp-loading';
  overlay.id = 'rzp-overlay';
  overlay.innerHTML = '<div class="rzp-spinner"></div><span>Connecting to Razorpay…</span>';
  document.body.appendChild(overlay);

  // Save order to Supabase before payment
  let orderId = 'ORD-' + Date.now();
  if (supabase) {
    try {
      const { data } = await supabase.from('orders').insert({
        order_id: orderId,
        user_name: user,
        items: JSON.stringify(items),
        total_amount: total,
        status: 'pending',
        created_at: new Date().toISOString()
      }).select();
      if (data && data[0]) orderId = data[0].order_id || orderId;
    } catch (e) { console.warn('Supabase order save failed:', e); }
  }

  document.getElementById('rzp-overlay')?.remove();

  const options = {
    key: RAZORPAY_KEY_ID,
    amount: total * 100, // paise
    currency: 'INR',
    name: 'LUMIÈRE',
    description: `Order #${orderId}`,
    image: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%232d6a4f"/><text y=".9em" x="50%" dominant-baseline="middle" text-anchor="middle" font-size="40" font-family="sans-serif" fill="white">L</text></svg>',
    handler: async function (response) {
      // Update order status in Supabase
      if (supabase) {
        try {
          await supabase.from('orders').update({
            status: 'paid',
            razorpay_payment_id: response.razorpay_payment_id,
            paid_at: new Date().toISOString()
          }).eq('order_id', orderId);
        } catch (e) { console.warn('Order update failed:', e); }
      }
      // Clear cart
      cart = {};
      saveState();
      // Show success
      showOrderSuccess(response.razorpay_payment_id, orderId);
    },
    prefill: {
      name: user,
      email: localStorage.getItem('lumiere_user_email') || '',
      contact: ''
    },
    theme: { color: '#2d6a4f' },
    modal: {
      ondismiss: function () { toast('⚠️ Payment cancelled.'); }
    }
  };

  if (typeof Razorpay === 'undefined') {
    toast('❌ Razorpay SDK not loaded. Check internet connection.');
    return;
  }

  const rzp = new Razorpay(options);
  rzp.on('payment.failed', async function (response) {
    toast('❌ Payment failed: ' + response.error.description);
    if (supabase) {
      await supabase.from('orders').update({ status: 'failed' }).eq('order_id', orderId);
    }
  });
  rzp.open();
}

function showOrderSuccess(paymentId, orderId) {
  const el = document.getElementById('crc');
  if (!el) return;
  el.innerHTML = `
    <div class="order-success" style="grid-column:1/-1;">
      <div class="check"><i class="fa-solid fa-check"></i></div>
      <h2>Order Placed Successfully! 🎉</h2>
      <p>Thank you, <strong>${user}</strong>! Your order <strong>#${orderId}</strong> has been confirmed.<br>
      Payment ID: <code style="background:var(--light);padding:2px 8px;border-radius:4px;font-size:0.8rem;">${paymentId}</code></p>
      <p style="color:var(--green);font-weight:500;">Expected delivery: 2–4 business days</p>
      <button class="bpr" onclick="go('shop')" style="margin:0 auto;"><i class="fa-solid fa-store"></i> Continue Shopping</button>
    </div>`;
}

// ─── CONTACT FORM → SUPABASE ──────────────────────────────────────────────────
async function submitContact(e) {
  e.preventDefault();
  const form = e.target;
  const data = {
    first_name: form.fname.value.trim(),
    last_name: form.lname.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    subject: form.subject.value.trim(),
    message: form.message.value.trim(),
    created_at: new Date().toISOString()
  };
  if (!data.first_name || !data.email || !data.message) { toast('⚠️ Please fill required fields.'); return; }
  try {
    if (supabase) await supabase.from('contact_messages').insert(data);
    toast('✉️ Message sent! We\'ll respond within 24 hours.'); form.reset();
  } catch { toast('❌ Failed to send. Please try again.'); }
}

// ─── MOBILE NAV ───────────────────────────────────────────────────────────────
function closeMob() { document.getElementById('mm')?.classList.remove('open'); }

// ─── PROMO CODE ───────────────────────────────────────────────────────────────
function applyP() {
  const code = document.getElementById('pc')?.value.trim().toUpperCase();
  if (code === 'LUMIERE10') toast('✅ 10% discount applied! (Coming soon)');
  else toast('❌ Invalid promo code.');
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSupabase();
  restoreUser();
  bdg();
  // Set active nav link
  const page = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
  const pageKey = page === 'index' ? 'home' : page;
  document.getElementById('nl-' + pageKey)?.classList.add('act');
});
