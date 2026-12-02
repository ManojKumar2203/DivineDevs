/* ===== LUMIÈRE — Shared Nav & Footer ===== */

function renderNav() {
  document.getElementById('nav-placeholder').innerHTML = `
  <nav>
    <div class="nw">
      <div class="logo" onclick="go('home')">LUMI<span>È</span>RE</div>
      <div class="nl">
        <a href="index.html"  id="nl-home">Home</a>
        <a href="about.html"  id="nl-about">About</a>
        <a href="shop.html"   id="nl-shop">Shop</a>
        <a href="contact.html" id="nl-contact">Contact</a>
      </div>
      <div class="nr">
        <button class="ib" onclick="go('wishlist')" title="Wishlist">
          <i class="fa-regular fa-heart"></i>
          <span id="wb" class="bdg hidden"></span>
        </button>
        <button class="ib" onclick="go('cart')" title="Cart">
          <i class="fa-solid fa-cart-shopping"></i><span>Cart</span>
          <span id="cb" class="bdg hidden"></span>
        </button>
        <div id="ud" class="hidden" style="display:flex;align-items:center;gap:8px;font-size:0.8rem;color:var(--green);font-weight:500;">
          <i class="fa-regular fa-circle-user"></i>
          <span id="uname"></span>
          <button onclick="logout()" style="font-size:0.72rem;color:var(--gray);background:none;border:none;cursor:pointer;">Logout</button>
        </div>
        <button class="btn-ln" id="lbtn" onclick="openLogin()">Login</button>
      </div>
      <button class="ham" onclick="document.getElementById('mm').classList.toggle('open')">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="mm" id="mm">
      <a href="index.html"   onclick="closeMob()">🏠 Home</a>
      <a href="about.html"   onclick="closeMob()">ℹ️ About</a>
      <a href="shop.html"    onclick="closeMob()">🛍️ Shop</a>
      <a href="contact.html" onclick="closeMob()">✉️ Contact</a>
      <a href="wishlist.html" onclick="closeMob()">❤️ Wishlist</a>
      <a href="cart.html"    onclick="closeMob()">🛒 Cart</a>
      <button onclick="openLogin();closeMob()" id="mlb">🔑 Login / Register</button>
    </div>
  </nav>`;
}

function renderFooter() {
  document.getElementById('footer-placeholder').innerHTML = `
  <footer>
    <div class="fg">
      <div>
        <div class="flo">LUMI<span>È</span>RE</div>
        <p>Elevating everyday living through exceptional design. Your home, beautifully curated.</p>
        <div class="fsoc">
          <a href="https://instagram.com" target="_blank" class="fs"><i class="fa-brands fa-instagram"></i></a>
          <a href="https://facebook.com" target="_blank" class="fs"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="https://twitter.com" target="_blank" class="fs"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="https://pinterest.com" target="_blank" class="fs"><i class="fa-brands fa-pinterest-p"></i></a>
          <a href="https://youtube.com" target="_blank" class="fs"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="shop.html">Shop</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="wishlist.html">Wishlist</a></li>
          <li><a href="cart.html">Cart</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact Info</h4>
        <div class="fci"><i class="fa-solid fa-location-dot"></i><span>24, Anna Salai, Nungambakkam,<br>Chennai – 600 006, India</span></div>
        <div class="fci"><i class="fa-solid fa-phone"></i><span>+91 44 2345 6789</span></div>
        <div class="fci"><i class="fa-solid fa-envelope"></i><span>hello@lumiere.in</span></div>
        <div class="fci"><i class="fa-solid fa-clock"></i><span>Mon–Sat 9AM–8PM</span></div>
      </div>
      <div>
        <h4>Location</h4>
        <div class="fmap" onclick="window.open('https://maps.google.com/?q=24+Anna+Salai+Nungambakkam+Chennai','_blank')">
          <div class="fmb"><i class="fa-solid fa-map-location-dot"></i><span>View on Google Maps</span><span style="font-size:0.7rem;">Chennai, Tamil Nadu</span></div>
        </div>
        <div class="fci" style="margin-top:14px;"><i class="fa-solid fa-truck-fast"></i><span>Free shipping above ₹2,999</span></div>
      </div>
    </div>
    <div class="fbot">© 2025 LUMIÈRE. All rights reserved. Made with <i class="fa-solid fa-heart" style="color:var(--orange);"></i> in Chennai, India</div>
  </footer>`;
}

function renderModals() {
  document.getElementById('modals-placeholder').innerHTML = `
  <!-- LOGIN MODAL -->
  <div class="ov hidden" id="lm" onclick="if(event.target===this)closeLogin()">
    <div class="lb" onclick="event.stopPropagation()">
      <button class="mcl" onclick="closeLogin()"><i class="fa-solid fa-xmark"></i></button>
      <div style="text-align:center;font-size:1.2rem;font-weight:700;color:var(--green);margin-bottom:4px;">LUMI<span style="color:var(--orange);">È</span>RE</div>
      <p class="lsb">Sign in to access wishlist, cart & offers</p>
      <div class="lts">
        <div class="lt act" onclick="swL('l',this)">Sign In</div>
        <div class="lt" onclick="swL('r',this)">Register</div>
      </div>
      <div id="lf">
        <div class="fgi"><label>Email</label><input type="email" id="le" placeholder="you@example.com"/></div>
        <div class="fgi"><label>Password</label><input type="password" id="lp" placeholder="••••••••"/></div>
        <button class="fsb" onclick="doLogin()">Sign In <i class="fa-solid fa-arrow-right"></i></button>
        <p class="la">No account? <a onclick="swL('r',document.querySelectorAll('.lt')[1])">Register</a></p>
      </div>
      <div id="rf" class="hidden">
        <div class="fgi"><label>Full Name</label><input type="text" id="rn" placeholder="Your name"/></div>
        <div class="fgi"><label>Email</label><input type="email" id="re" placeholder="you@example.com"/></div>
        <div class="fgi"><label>Password</label><input type="password" id="rp" placeholder="Min. 6 chars"/></div>
        <button class="fsb" onclick="doReg()">Create Account <i class="fa-solid fa-arrow-right"></i></button>
        <p class="la">Have account? <a onclick="swL('l',document.querySelectorAll('.lt')[0])">Sign in</a></p>
      </div>
    </div>
  </div>

  <!-- PRODUCT MODAL -->
  <div class="ov hidden" id="pm" onclick="if(event.target===this)this.classList.add('hidden')">
    <div class="mb" onclick="event.stopPropagation()">
      <button class="mcl" onclick="document.getElementById('pm').classList.add('hidden')"><i class="fa-solid fa-xmark"></i></button>
      <div class="mct" id="mc"></div>
    </div>
  </div>

  <!-- WISHLIST CAT MODAL -->
  <div class="ov hidden" id="catm" onclick="if(event.target===this)this.classList.add('hidden')">
    <div class="catb" onclick="event.stopPropagation()">
      <button class="mcl" onclick="document.getElementById('catm').classList.add('hidden')"><i class="fa-solid fa-xmark"></i></button>
      <h3>Create New Wishlist</h3>
      <div class="fgi"><label>List Name</label><input type="text" id="cin" placeholder="e.g. For Living Room"/></div>
      <button class="fsb" onclick="addCat()">Create List</button>
    </div>
  </div>`;
}
