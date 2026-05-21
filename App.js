// ============================================
//  STRYD — Premium Footwear | app.js
// ============================================

// ===== DATABASE =====
const DB = {
  products: [
    {
      id: 1, name: "DD Air One", category: "running",
      price: 189, oldPrice: null,
      badge: "new",
      rating: 4.9, reviews: 312,
      desc: "Engineered for elite performance with our proprietary AirFlex sole. Ultra-responsive cushioning meets featherlight construction.",
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
        "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=700&q=80",
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&q=80",
      ],
      colors: ["#e8c97a","#1a1a2e","#ff6b35"],
      sizes: [7,7.5,8,8.5,9,9.5,10,10.5,11,12],
      inStock: true
    },
    {
      id: 2, name: "DD Velo Pro", category: "running",
      price: 149, oldPrice: 199,
      badge: "sale",
      rating: 4.7, reviews: 189,
      desc: "Built for the long haul. Dual-density foam midsole with carbon fiber plate delivers unmatched energy return.",
      images: [
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
        "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=700&q=80",
      ],
      colors: ["#c0392b","#2c3e50","#ffffff"],
      sizes: [6,6.5,7,7.5,8,8.5,9,9.5,10,11],
      inStock: true
    },
    {
      id: 3, name: "Urban Drift Low", category: "casual",
      price: 119, oldPrice: null,
      badge: "hot",
      rating: 4.8, reviews: 542,
      desc: "Where street meets sophistication. Clean lines, premium leather upper, and a vulcanized sole that commands any room.",
      images: [
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&q=80",
      ],
      colors: ["#f5f5f0","#1a1a1a","#8B6914"],
      sizes: [6,7,8,9,10,11,12],
      inStock: true
    },
    {
      id: 4, name: "Nocturne Chelsea", category: "luxury",
      price: 349, oldPrice: null,
      badge: null,
      rating: 5.0, reviews: 88,
      desc: "Italian full-grain leather Chelsea boot. Hand-stitched Goodyear welt construction. An heirloom piece made to last decades.",
      images: [
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&q=80",
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80",
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80",
      ],
      colors: ["#1a0a00","#3d2b1f","#8B6914"],
      sizes: [7,7.5,8,8.5,9,9.5,10,10.5,11],
      inStock: true
    },
    {
      id: 5, name: "Phantom X-3", category: "limited",
      price: 599, oldPrice: null,
      badge: "limited",
      rating: 4.9, reviews: 47,
      desc: "Only 500 pairs worldwide. Collaboration with artist Yuki Tanaka. 3D-printed midsole, iridescent upper, signed & numbered.",
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
        "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=700&q=80",
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80",
      ],
      colors: ["#9b59b6","#3498db","#e8c97a"],
      sizes: [7,8,9,10,11],
      inStock: true
    },
    {
      id: 6, name: "Meridian Slip-On", category: "casual",
      price: 89, oldPrice: 110,
      badge: "sale",
      rating: 4.6, reviews: 228,
      desc: "Effortless everyday comfort. Stretch-knit upper, memory foam insole, and zero-tie convenience.",
      images: [
        "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=700&q=80",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&q=80",
      ],
      colors: ["#27ae60","#e74c3c","#2980b9"],
      sizes: [6,7,8,9,10,11,12,13],
      inStock: true
    },
    {
      id: 7, name: "DD Trail XT", category: "running",
      price: 219, oldPrice: null,
      badge: "new",
      rating: 4.8, reviews: 156,
      desc: "Conquer any terrain. Aggressive rubber outsole with Vibram® compound, waterproof membrane, and reinforced toe cap.",
      images: [
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&q=80",
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
      ],
      colors: ["#e67e22","#2c3e50","#7f8c8d"],
      sizes: [7,8,9,10,11,12],
      inStock: true
    },
    {
      id: 8, name: "Velvet Monaco", category: "luxury",
      price: 479, oldPrice: null,
      badge: null,
      rating: 4.9, reviews: 62,
      desc: "Opulent velvet upper with gold-plated hardware. Handcrafted in our Milan atelier by Master artisans with 30+ years experience.",
      images: [
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80",
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&q=80",
        "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=700&q=80",
      ],
      colors: ["#8e44ad","#1a1a2e","#e8c97a"],
      sizes: [6.5,7,7.5,8,8.5,9,9.5,10],
      inStock: true
    }
  ],

  testimonials: [
    {
      name: "Sarah Mitchell",
      title: "Marathon Runner",
      text: "The DD Air One completely transformed my training. I shaved 4 minutes off my marathon PR. The cushioning is unreal—feels like running on clouds.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b547?w=100&q=80"
    },
    {
      name: "James Okafor",
      title: "Sneaker Enthusiast",
      text: "I own over 60 pairs of shoes. Designer Deck's quality is genuinely on another level. The stitching, the materials, the packaging — every detail is considered.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
    },
    {
      name: "Yuki Tanaka",
      title: "Fashion Designer",
      text: "The Nocturne Chelsea is the only leather boot I've worn for 3 years straight. They only get better with age. Worth every penny.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
    },
    {
      name: "Carlos Rivera",
      title: "Personal Trainer",
      text: "Recommend Designer Deck to all my clients. The support and energy return is unlike anything else on the market at this price point.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
    },
    {
      name: "Emma Thompson",
      title: "Interior Architect",
      text: "I got the Phantom X-3 as a birthday gift to myself. Wore them to an art gallery opening and received more compliments than anything else I've ever worn.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80"
    }
  ],

  reelImages: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80",
    "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&q=80",
    "https://images.unsplash.com/photo-1556906781-9a412961a28c?w=400&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80",
  ]
};

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('dd_cart') || '[]');
let wishlist = new Set(JSON.parse(localStorage.getItem('dd_wishlist') || '[]'));
let currentFilter = 'all';
let visibleCount = 8;
let testimonialIndex = 0;
let heroSlide = 0;
let currentModalProduct = null;
let selectedSize = null;
let selectedColor = 0;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNavbar();
  renderProducts();
  renderReel();
  renderTestimonials();
  initFilters();
  initStats();
  initHeroRotation();
  updateCartUI();
});

// ===== LOADER =====
function initLoader() {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
  }, 2000);
}

// ===== CURSOR =====
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  document.querySelectorAll('a, button, .product-card, .cat-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-expand'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-expand'));
  });

  (function animateFollower() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animateFollower);
  })();
}

// ===== NAVBAR =====
function initNavbar() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
  });

  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
  document.getElementById('cartBtn').addEventListener('click', toggleCart);
  document.getElementById('searchBtn').addEventListener('click', toggleSearch);
}

function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ===== HERO ROTATION =====
function initHeroRotation() {
  setInterval(() => {
    heroSlide = (heroSlide + 1) % 3;
    changeSlide(heroSlide);
  }, 5000);
}

function changeSlide(idx) {
  heroSlide = idx;
  document.querySelectorAll('.hero-slide').forEach((s, i) => {
    s.classList.toggle('active', i === idx);
  });
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
}

// ===== PRODUCTS =====
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? DB.products : DB.products.filter(p => p.category === filter);
  const visible = filtered.slice(0, visibleCount);

  grid.innerHTML = visible.map(p => productCard(p)).join('');

  document.getElementById('loadMoreBtn').style.display =
    visible.length < filtered.length ? 'inline-flex' : 'none';

  // animate in
  grid.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s, transform 0.5s';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 80);
  });
}

function productCard(p) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  const isWishlisted = wishlist.has(p.id);
  const badge = p.badge ? `<div class="card-badge badge-${p.badge}">${p.badge === 'new' ? 'New' : p.badge === 'sale' ? 'Sale' : p.badge === 'hot' ? '🔥 Hot' : 'Limited'}</div>` : '';
  const oldPrice = p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : '';

  // Build 360 frames — we simulate rotation by pre-generating angled CSS transforms
  // Real app would use 36 actual photo frames; here we simulate with CSS perspective
  const frameCount = 12;
  let frames = '';
  for (let i = 0; i < frameCount; i++) {
    frames += `<img class="img-frame${i === 0 ? ' active-frame' : ''}" 
      src="${p.images[i % p.images.length]}" 
      alt="${p.name} view ${i+1}" 
      data-frame="${i}"
      style="filter: brightness(${0.7 + (Math.abs(i - frameCount/2) / (frameCount/2)) * 0.45}) saturate(${0.85 + (i/frameCount)*0.3});"
      loading="lazy" />`;
  }

  return `
    <div class="product-card" data-id="${p.id}" onclick="handleCardClick(event, ${p.id})">
      <div class="card-img-wrap" 
           onmouseenter="start360(this, ${p.id})" 
           onmouseleave="stop360(this)"
           onmousemove="drag360(event, this)"
           onmousedown="startDrag360(event, this)"
           onmouseup="stopDrag360(this)">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
        ${frames}
        ${badge}
        <div class="badge-360">⟳ 360°</div>
        <div class="spin-ring">
          <svg viewBox="0 0 32 32"><circle class="spin-ring-track" cx="16" cy="16" r="14"/><circle class="spin-ring-fill" cx="16" cy="16" r="14"/></svg>
        </div>
        <button class="card-wishlist ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlistCard(${p.id}, this)" title="Wishlist">
          ${isWishlisted ? '♥' : '♡'}
        </button>
        <div class="card-quick-add">
          <button class="quick-add-btn" onclick="event.stopPropagation(); quickAdd(${p.id})">Quick Add</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-footer">
          <div class="card-rating">${stars} <span style="color:var(--muted)">(${p.reviews})</span></div>
          <div class="card-price">
            ${oldPrice}
            <span class="price-current">$${p.price}</span>
          </div>
        </div>
      </div>
    </div>`;
}

// ===== FILTERS =====
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      visibleCount = 8;
      renderProducts(currentFilter);
    });
  });

  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    visibleCount += 4;
    renderProducts(currentFilter);
  });
}

// ===== REEL =====
function renderReel() {
  const track = document.getElementById('reelTrack');
  const imgs = [...DB.reelImages, ...DB.reelImages];
  track.innerHTML = imgs.map(src => `
    <div class="reel-item">
      <img src="${src}" alt="Shoe" loading="lazy" />
    </div>`).join('');
}

// ===== TESTIMONIALS =====
function renderTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  track.innerHTML = DB.testimonials.map(t => `
    <div class="testimonial-card">
      <div class="t-stars">${'★'.repeat(t.stars)}</div>
      <p class="t-text">"${t.text}"</p>
      <div class="t-author">
        <div class="t-avatar"><img src="${t.avatar}" alt="${t.name}" /></div>
        <div>
          <div class="t-name">${t.name}</div>
          <div class="t-title">${t.title}</div>
        </div>
      </div>
    </div>`).join('');
}

function nextTestimonial() {
  const track = document.getElementById('testimonialsTrack');
  const cardWidth = 384;
  testimonialIndex = Math.min(testimonialIndex + 1, DB.testimonials.length - 1);
  track.style.transform = `translateX(-${testimonialIndex * cardWidth}px)`;
}

function prevTestimonial() {
  const track = document.getElementById('testimonialsTrack');
  const cardWidth = 384;
  testimonialIndex = Math.max(testimonialIndex - 1, 0);
  track.style.transform = `translateX(-${testimonialIndex * cardWidth}px)`;
}

// ===== STATS COUNTER =====
function initStats() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num').forEach(el => {
          const target = +el.dataset.target;
          let count = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            count = Math.min(count + step, target);
            el.textContent = count >= 1000 ? (count / 1000).toFixed(0) + 'K+' : Math.floor(count) + (el.dataset.target === '98' ? '%' : '+');
            if (count >= target) clearInterval(timer);
          }, 20);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const section = document.querySelector('.stats-section');
  if (section) observer.observe(section);
}

// ===== CARD CLICK (ignore drag) =====
let _wasDragging = false;
function handleCardClick(e, id) {
  if (_wasDragging) { _wasDragging = false; return; }
  openModal(id);
}

// ===== 360° ROTATION ENGINE =====
const _360state = {};

function start360(wrap, id) {
  const card = wrap.closest('.product-card');
  card.classList.add('rotating-active');
  _360state[id] = {
    frame: 0,
    frameCount: 12,
    autoTimer: null,
    isDragging: false,
    lastX: null,
    accum: 0
  };
  // Start gentle auto-spin
  const s = _360state[id];
  s.autoTimer = setInterval(() => {
    if (!s.isDragging) {
      s.accum += 1;
      if (s.accum >= 3) { // advance frame every ~3 ticks = smooth slow spin
        s.accum = 0;
        advanceFrame(wrap, id, 1);
      }
    }
  }, 40);
  updateRing(wrap, id);
}

function stop360(wrap) {
  const card = wrap.closest('.product-card');
  const id = parseInt(card.dataset.id);
  const s = _360state[id];
  if (!s) return;
  clearInterval(s.autoTimer);
  card.classList.remove('rotating-active');
  // Snap back to frame 0
  setFrame(wrap, id, 0);
  delete _360state[id];
}

function drag360(e, wrap) {
  const card = wrap.closest('.product-card');
  const id = parseInt(card.dataset.id);
  const s = _360state[id];
  if (!s || !s.isDragging) return;
  const dx = e.clientX - s.lastX;
  s.lastX = e.clientX;
  if (Math.abs(dx) > 2) {
    _wasDragging = true;
    const dir = dx > 0 ? 1 : -1;
    advanceFrame(wrap, id, dir);
  }
}

function startDrag360(e, wrap) {
  e.preventDefault();
  const card = wrap.closest('.product-card');
  const id = parseInt(card.dataset.id);
  const s = _360state[id];
  if (!s) return;
  s.isDragging = true;
  s.lastX = e.clientX;
  wrap.classList.add('is-dragging');
  wrap.style.cursor = 'grabbing';
}

function stopDrag360(wrap) {
  const card = wrap.closest('.product-card');
  const id = parseInt(card.dataset.id);
  const s = _360state[id];
  if (!s) return;
  s.isDragging = false;
  wrap.classList.remove('is-dragging');
  wrap.style.cursor = '';
  setTimeout(() => { _wasDragging = false; }, 50);
}

function advanceFrame(wrap, id, dir) {
  const s = _360state[id];
  if (!s) return;
  s.frame = ((s.frame + dir) + s.frameCount) % s.frameCount;
  setFrame(wrap, id, s.frame);
}

function setFrame(wrap, id, frameIdx) {
  const frames = wrap.querySelectorAll('.img-frame');
  frames.forEach((f, i) => f.classList.toggle('active-frame', i === frameIdx));
  updateRing(wrap, id);
}

function updateRing(wrap, id) {
  const s = _360state[id];
  if (!s) return;
  const ring = wrap.querySelector('.spin-ring-fill');
  if (!ring) return;
  const progress = (s.frame / s.frameCount);
  const circumference = 88;
  ring.style.strokeDashoffset = circumference - (circumference * progress);
}


function openModal(id) {
  const p = DB.products.find(x => x.id === id);
  if (!p) return;
  currentModalProduct = p;
  selectedSize = null;
  selectedColor = 0;

  document.getElementById('modalTag').textContent = p.category;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalRating').innerHTML = '★'.repeat(Math.floor(p.rating)) + ` <span style="color:var(--muted)">(${p.reviews} reviews)</span>`;
  document.getElementById('modalPrice').innerHTML = `
    <span class="price-current">$${p.price}</span>
    ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : ''}
  `;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalMainImg').src = p.images[0];

  // thumbs
  document.getElementById('modalThumbs').innerHTML = p.images.map((img, i) =>
    `<div class="modal-thumb ${i === 0 ? 'active' : ''}" onclick="switchModalImg('${img}', this)">
      <img src="${img}" alt="View ${i+1}" />
    </div>`
  ).join('');

  // sizes
  document.getElementById('sizeGrid').innerHTML = p.sizes.map(s =>
    `<button class="size-btn" onclick="selectSize(${s}, this)">${s}</button>`
  ).join('');

  // colors
  document.getElementById('colorDots').innerHTML = p.colors.map((c, i) =>
    `<div class="color-dot ${i === 0 ? 'active' : ''}" style="background:${c}" onclick="selectColor(${i}, this)" title="${c}"></div>`
  ).join('');

  document.getElementById('modalOverlay').classList.add('show');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

function switchModalImg(src, el) {
  document.getElementById('modalMainImg').src = src;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function selectSize(size, el) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function selectColor(idx, el) {
  selectedColor = idx;
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
}

function addToCartFromModal() {
  if (!currentModalProduct) return;
  if (!selectedSize) {
    showToast('⚠️ Please select a size');
    document.getElementById('sizeGrid').style.animation = 'shake 0.3s';
    setTimeout(() => document.getElementById('sizeGrid').style.animation = '', 400);
    return;
  }
  addToCart(currentModalProduct, selectedSize);
  closeModal();
}

// ===== CART =====
function addToCart(product, size = product.sizes[0]) {
  const existing = cart.find(i => i.id === product.id && i.size === size);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, size, qty: 1, img: product.images[0] });
  }
  saveCart();
  updateCartUI();
  showToast(`🛒 ${product.name} added to bag!`);
}

function quickAdd(id) {
  const p = DB.products.find(x => x.id === id);
  if (p) addToCart(p);
}

function removeFromCart(id, size) {
  cart = cart.filter(i => !(i.id === id && i.size === size));
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('dd_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const count = document.getElementById('cartCount');
  const headerCount = document.getElementById('cartHeaderCount');
  count.textContent = total;
  count.classList.toggle('visible', total > 0);
  headerCount.textContent = total;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">Your bag is empty. Start shopping!</div>';
    footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" /></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-size">Size ${item.size} · Qty ${item.qty}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id}, ${item.size})">✕</button>
      </div>`).join('');
    footerEl.style.display = 'flex';
    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('cartTotal').textContent = `$${sub.toFixed(2)}`;
  }
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const open = drawer.classList.toggle('open');
  overlay.classList.toggle('show', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function checkout() {
  showToast('🎉 Redirecting to checkout...');
  setTimeout(() => toggleCart(), 800);
}

// ===== WISHLIST =====
function toggleWishlistCard(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.classList.remove('active');
    btn.innerHTML = '♡';
    showToast('Removed from wishlist');
  } else {
    wishlist.add(id);
    btn.classList.add('active');
    btn.innerHTML = '♥';
    showToast('❤️ Added to wishlist');
  }
  localStorage.setItem('dd_wishlist', JSON.stringify([...wishlist]));
}

function toggleWishlist(btn) {
  btn.innerHTML = btn.innerHTML === '♡' ? '♥' : '♡';
  btn.style.color = btn.innerHTML === '♥' ? '#e84444' : '';
  showToast(btn.innerHTML === '♥' ? '❤️ Added to wishlist' : 'Removed from wishlist');
}

// ===== SEARCH =====
function toggleSearch() {
  const modal = document.getElementById('searchModal');
  const open = modal.classList.toggle('show');
  if (open) {
    setTimeout(() => document.getElementById('searchInput').focus(), 200);
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function doSearch(query) {
  const results = document.getElementById('searchResults');
  if (!query.trim()) { results.innerHTML = ''; return; }
  const matches = DB.products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.desc.toLowerCase().includes(query.toLowerCase())
  );
  if (matches.length === 0) {
    results.innerHTML = '<p style="color:var(--muted);text-align:center;padding:24px">No results found</p>';
    return;
  }
  results.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="toggleSearch(); openModal(${p.id})">
      <div class="search-result-img"><img src="${p.images[0]}" alt="${p.name}" /></div>
      <div>
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">$${p.price}</div>
      </div>
    </div>`).join('');
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = 'Subscribing...';
  setTimeout(() => {
    document.getElementById('nlForm').style.display = 'none';
    document.getElementById('nlSuccess').classList.add('show');
    showToast('🎉 Welcome to Designer Deck!');
  }, 1200);
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.textContent = 'Send Message';
    document.getElementById('formSuccess').classList.add('show');
    e.target.reset();
    showToast('✅ Message sent!');
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 4000);
  }, 1500);
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== KEYBOARD ESCAPE =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    toggleSearch();
    if (document.getElementById('cartDrawer').classList.contains('open')) toggleCart();
  }
});

// ===== SCROLL ANIMATIONS =====
const observerOpts = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOpts);

document.querySelectorAll('.cat-card, .stat-item, .af-item, .ci-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  scrollObserver.observe(el);
});