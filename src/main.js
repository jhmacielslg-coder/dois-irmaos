// ============================================
// CARDÁPIO DIGITAL & DELIVERY — TEMPLATE BASE
// ============================================

// === FALLBACK DATA ===
const burgerAddons = [
  { name: "Hambúrguer 130g", price: 10.00 },
  { name: "Hambúrguer 56g", price: 6.00 },
  { name: "Bacon", price: 5.00 },
  { name: "Calabresa", price: 5.00 },
  { name: "Cheddar", price: 3.00 },
  { name: "Ovo", price: 3.00 },
  { name: "Mussarela", price: 5.00 },
  { name: "Cebola Roxa", price: 3.00 }
];

const friesAddons = [
  { name: "Bacon", price: 5.00 },
  { name: "Calabresa", price: 5.00 },
  { name: "Cheddar", price: 3.00 },
  { name: "Mussarela", price: 5.00 }
];

const defaultData = {
  config: {
    storeSlug: "dois_irmaos",
    storeName: "Dois Irmãos",
    storeTagline: "Burguers e Batata",
    description: "Burguers artesanais, industriais e batatas fritas caprichadas. Peça agora pelo nosso cardápio digital!",
    orderEmoji: "🍔",
    logo: "./images/logo.webp",
    address: "Na Praça do Laguinho do Vovô",
    pickupAddress: "Na Praça do Laguinho do Vovô",
    whatsapp: "5561996505248",
    whatsappDisplay: "(61) 99650-5248",
    deliveryFee: 5.00,
    deliveryTime: "40–60 min",
    pixKey: "61996505248",
    pixName: "Maycon Junior Pereira Sales",
    primaryColor: "#dc2626",
    instagram: "https://www.instagram.com/dois_irmaos.2/",
    facebook: "#"
  },
  heroSlides: [
    {
      id: 1,
      badge: "",
      title: "X-Duplo Artesanal 130g",
      subtitle: "",
      ctaText: "Pedir Agora • R$ 28,00",
      actionType: "product",
      actionTarget: 3,
      desktopImage: "/images/hero-1.webp",
      mobileImage: "/images/hero-1.webp",
      ctaOnly: true
    },
    {
      id: 2,
      badge: "",
      title: "Se o pedido atrasar, é porque o queijo ainda está derretendo.",
      subtitle: "",
      ctaText: "Ver X-Burguers",
      actionType: "category",
      actionTarget: "industriais",
      desktopImage: "/images/hero-2.webp",
      mobileImage: "/images/hero-2.webp",
      ctaOnly: true
    },
    {
      id: 3,
      badge: "",
      title: "A melhor batata que você vai comer na sua vida.",
      subtitle: "",
      ctaText: "Ver Batatas",
      actionType: "category",
      actionTarget: "batatas",
      desktopImage: "/images/hero-3.webp",
      mobileImage: "/images/hero-3.webp",
      ctaOnly: true
    }
  ],
  categories: [
    { id: "artesanais", name: "Burguers Artesanais", icon: "🍔" },
    { id: "industriais", name: "X-Burguer Industrial", icon: "🔥" },
    { id: "batatas", name: "Batata Frita", icon: "🍟" },
    { id: "bebidas", name: "Bebidas", icon: "🥤" }
  ],
  products: [
    {
      id: 1,
      name: "X-Bacon Artesanal",
      category: "artesanais",
      description: "Pão, Cheddar, Bacon, Mussarela, 1 Hambúrguer de 130g e Maionese Especial.",
      price: 25.00,
      image: "/images/x-bacon-artesanal.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 2,
      name: "X-Salada Artesanal",
      category: "artesanais",
      description: "Pão, Cheddar, Mussarela, Alface, 1 Hambúrguer 130g e Maionese Especial.",
      price: 20.00,
      image: "/images/x-salada-artesanal.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 3,
      name: "X-Duplo Artesanal",
      category: "artesanais",
      description: "Pão, Cheddar, Bacon, Mussarela, 2 Hambúrgueres de 130g e Maionese Especial.",
      price: 28.00,
      image: "/images/x-duplo-artesanal.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 4,
      name: "X-Trio Artesanal",
      category: "artesanais",
      description: "Pão, 3 Hambúrgueres de 130g, Queijo Cheddar e Maionese Especial.",
      price: 33.00,
      image: "/images/x-trio-artesanal.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 5,
      name: "X-Salada",
      category: "industriais",
      description: "Pão, Hambúrguer, Mussarela, Presunto, Ovo, Alface e Tomate.",
      price: 18.00,
      image: "/images/x-salada.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 6,
      name: "X-Bacon Barbecue",
      category: "industriais",
      description: "Pão, Hambúrguer, Mussarela, Presunto, Bacon, Barbecue, Catupiry, Cheddar, Alface e Tomate.",
      price: 23.00,
      image: "/images/x-bacon-barbecue.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 7,
      name: "X-Calabresa",
      category: "industriais",
      description: "Pão, Hambúrguer, Mussarela, Calabresa, Barbecue, Catupiry, Cheddar, Alface e Tomate.",
      price: 23.00,
      image: "/images/x-calabresa.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 8,
      name: "X-Búrguer",
      category: "industriais",
      description: "Pão, Hambúrguer, Mussarela, Presunto, Bacon, Cebola Roxa, Barbecue, Cheddar, Alface e Tomate.",
      price: 25.00,
      image: "/images/x-burguer.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 9,
      name: "X-Duplo Barbecue",
      category: "industriais",
      description: "Pão, 2 Hambúrgueres, Mussarela, Presunto, Bacon, Barbecue, Catupiry, Cheddar, Alface e Tomate.",
      price: 25.00,
      image: "/images/x-duplo-barbecue.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 10,
      name: "X-Trio Burguer",
      category: "industriais",
      description: "Pão, 3 Hambúrgueres, Mussarela, Ovo, Cheddar, Alface e Tomate.",
      price: 27.00,
      image: "/images/x-trio-burguer.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 11,
      name: "X-Tudão",
      category: "industriais",
      description: "Pão, 2 Hambúrgueres, Mussarela, Presunto, Bacon, Ovo, Cebola Roxa, Barbecue, Cheddar, Milho, Catupiry, Alface e Tomate.",
      price: 30.00,
      image: "/images/x-tudao.webp",
      badge: "",
      addons: burgerAddons
    },
    {
      id: 12,
      name: "Batata Frita Tradicional (Tamanho M)",
      category: "batatas",
      description: "Batata Frita e Mussarela — Porção Tamanho M.",
      price: 20.00,
      image: "/images/batata-frita-tradicional-m.webp",
      badge: "",
      addons: friesAddons
    },
    {
      id: 13,
      name: "Batata Frita Tradicional (Tamanho G)",
      category: "batatas",
      description: "Batata Frita e Mussarela — Porção Tamanho G.",
      price: 30.00,
      image: "/images/batata-frita-tradicional-g.webp",
      badge: "",
      addons: friesAddons
    },
    {
      id: 14,
      name: "Batata Frita Recheada (Tamanho M)",
      category: "batatas",
      description: "Batata Frita, Calabresa, Mussarela, Cheddar e Bacon — Porção Tamanho M.",
      price: 30.00,
      image: "/images/batata-frita-recheada-m.webp",
      badge: "",
      addons: friesAddons
    },
    {
      id: 15,
      name: "Batata Frita Recheada (Tamanho G)",
      category: "batatas",
      description: "Batata Frita, Calabresa, Mussarela, Cheddar e Bacon — Porção Tamanho G.",
      price: 40.00,
      image: "/images/batata-frita-recheada-g.webp",
      badge: "",
      addons: friesAddons
    },
    {
      id: 16,
      name: "Coca-Cola Lata",
      category: "bebidas",
      description: "Refrigerante Coca-Cola lata 350ml bem gelada.",
      price: 6.00,
      image: "/images/coca-cola-lata.webp",
      badge: "",
      addons: []
    },
    {
      id: 17,
      name: "Coca-Cola 1,5L",
      category: "bebidas",
      description: "Refrigerante Coca-Cola garrafa 1,5 litro gelada.",
      price: 13.00,
      image: "/images/coca-cola-1-5l.webp",
      badge: "",
      addons: []
    },
    {
      id: 18,
      name: "Guaraná 1,5L",
      category: "bebidas",
      description: "Refrigerante Guaraná garrafa 1,5 litro gelada.",
      price: 13.00,
      image: "/images/guarana-1-5l.webp",
      badge: "",
      addons: []
    }
  ]
};

function getStorageKey(suffix) {
  const slug = (DATA && DATA.config && DATA.config.storeSlug) ? DATA.config.storeSlug : 'dois_irmaos';
  return `${slug}_${suffix}`;
}

// === STATE ===
let DATA = defaultData;
let cart = [];
let activeCategory = 'all';
let currentProduct = null;
let modalQuantity = 1;
let selectedAddons = [];
let currentDeliveryType = 'entrega'; // 'entrega' | 'retirada'
let heroSlideIndex = 0;
let heroAutoplayTimer = null;

// === DOM REFS ===
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// === RESOLVE IMAGE URL ===
function resolveImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) return path;
  if (path.startsWith('./')) return path;
  if (path.startsWith('/')) return '.' + path;
  return './' + path;
}

// === INIT ===
async function init() {
  DATA = defaultData;

  // 1. Tenta carregar do arquivo products.json
  try {
    const res = await fetch('./data/products.json').catch(() => fetch('/public/data/products.json'));
    if (res && res.ok) {
      const fetched = await res.json();
      if (fetched && fetched.products && fetched.products.length > 0) {
        DATA = fetched;
      }
    }
  } catch (err) {
    console.warn('Usando dados locais de produtos:', err);
  }

  // 2. Se houver dados salvos no Painel Admin (localStorage isolado por storeSlug), sincroniza
  try {
    const adminProducts = localStorage.getItem(getStorageKey('products'));
    const adminCategories = localStorage.getItem(getStorageKey('categories'));
    const adminLogo = localStorage.getItem(getStorageKey('store_logo'));

    if (adminProducts) {
      const parsedProds = JSON.parse(adminProducts);
      if (Array.isArray(parsedProds) && parsedProds.length > 0) {
        DATA.products = parsedProds;
      }
    }
    if (adminCategories) {
      const parsedCats = JSON.parse(adminCategories);
      if (Array.isArray(parsedCats) && parsedCats.length > 0) {
        DATA.categories = parsedCats;
      }
    }

    const activeLogo = adminLogo || (DATA.config && resolveImageUrl(DATA.config.logo));
    if (activeLogo) {
      const headerLogo = $('#headerLogoImg');
      const footerLogo = $('#footerLogoImg');
      if (headerLogo) headerLogo.src = activeLogo;
      if (footerLogo) footerLogo.src = activeLogo;
    }
  } catch (e) {
    console.warn('Erro ao carregar dados do admin:', e);
  }

  // Update dynamic store info in header/hero/footer
  if (DATA && DATA.config) {
    const cfg = DATA.config;
    if (cfg.storeName) {
      document.title = `${cfg.storeName} | ${cfg.storeTagline || 'Delivery'}`;
    }
    if (cfg.primaryColor) {
      document.documentElement.style.setProperty('--primary', cfg.primaryColor);
    }
    const addrEl = $('#storeAddress');
    if (addrEl && cfg.address) addrEl.textContent = cfg.address;

    const footerAddrEl = $('#footerAddress');
    if (footerAddrEl && cfg.address) footerAddrEl.textContent = cfg.address;

    const pickupAddrEl = $('#pickupAddressText');
    if (pickupAddrEl && (cfg.pickupAddress || cfg.address)) {
      pickupAddrEl.textContent = cfg.pickupAddress || cfg.address;
    }

    const timeEl = $('#deliveryTime');
    if (timeEl && cfg.deliveryTime) timeEl.textContent = cfg.deliveryTime;

    const feeEl = $('#deliveryFeeDisplay');
    if (feeEl && cfg.deliveryFee !== undefined) feeEl.textContent = formatPrice(cfg.deliveryFee);

    const checkoutFeeEl = $('#checkoutDeliveryFee');
    if (checkoutFeeEl && cfg.deliveryFee !== undefined) checkoutFeeEl.textContent = formatPrice(cfg.deliveryFee);

    const pixDisplay = $('#pixKeyDisplay');
    if (pixDisplay && cfg.pixKey) pixDisplay.textContent = cfg.pixKey;

    const pixHolderDisplay = $('#pixHolderDisplay');
    if (pixHolderDisplay) {
      if (cfg.pixName) {
        pixHolderDisplay.textContent = `Favorecido: ${cfg.pixName}`;
        pixHolderDisplay.style.display = 'block';
      } else {
        pixHolderDisplay.style.display = 'none';
      }
    }

    const brandTitles = $$('.header__title, .footer__logo-text');
    brandTitles.forEach(el => el.textContent = cfg.storeName);

    const brandTaglines = $$('.header__tagline');
    brandTaglines.forEach(el => el.textContent = cfg.storeTagline);

    const footerDescEl = $('#footerBrandDesc');
    if (footerDescEl && cfg.description) footerDescEl.textContent = cfg.description;

    const footerCopyEl = $('#footerCopyright');
    if (footerCopyEl && cfg.storeName) {
      footerCopyEl.textContent = `© ${new Date().getFullYear()} ${cfg.storeName}. Todos os direitos reservados.`;
    }

    if (cfg.whatsapp) {
      const waUrl = `https://wa.me/${cfg.whatsapp}`;
      const floatWa = $('#whatsappFloat');
      const footerWaLink = $('#footerWhatsappLink');
      if (floatWa) floatWa.href = waUrl;
      if (footerWaLink) footerWaLink.href = waUrl;
    }

    const footerWaText = $('#footerWhatsappText');
    if (footerWaText && cfg.whatsappDisplay) footerWaText.textContent = cfg.whatsappDisplay;

    const footerInsta = $('#footerInstagramLink');
    if (footerInsta && cfg.instagram) footerInsta.href = cfg.instagram;

    const footerMenuLinks = $('#footerMenuLinks');
    if (footerMenuLinks && Array.isArray(DATA.categories)) {
      footerMenuLinks.innerHTML = DATA.categories
        .map(cat => `<li><a href="#${cat.id}">${cat.name}</a></li>`)
        .join('');
    }
  }

  renderHeroSlides();
  renderCategories();
  renderProducts();
  loadCustomerInfo();
  setupEventListeners();
  setupHeroSlider();
  setupScrollReveal();
  setupHeaderScroll();
}

// === HERO SLIDER ===
function renderHeroSlides() {
  const track = $('#heroTrack');
  const dotsContainer = $('#heroDots');
  if (!track || !dotsContainer) return;

  const slides = (DATA && Array.isArray(DATA.heroSlides) && DATA.heroSlides.length > 0)
    ? DATA.heroSlides
    : defaultData.heroSlides;

  track.innerHTML = '';
  dotsContainer.innerHTML = '';

  slides.forEach((slide, idx) => {
    const el = document.createElement('div');
    const isCtaOnly = Boolean(slide.ctaOnly);
    el.className = `hero-slide${idx === 0 ? ' is-active' : ''}${slide.hideOverlay ? ' hero-slide--no-overlay' : ''}${isCtaOnly ? ' hero-slide--cta-only' : ''}`;
    el.dataset.index = idx;

    const desktopSrc = resolveImageUrl(slide.desktopImage || slide.mobileImage);
    const mobileSrc = resolveImageUrl(slide.mobileImage || slide.desktopImage);

    let contentMarkup = '';
    if (!slide.hideOverlay) {
      if (isCtaOnly) {
        contentMarkup = slide.ctaText
          ? `<div class="hero-slide__content"><span class="hero-slide__cta">${slide.ctaText} →</span></div>`
          : '';
      } else {
        contentMarkup = `
          <div class="hero-slide__content">
            ${slide.badge ? `<span class="hero-slide__badge">${slide.badge}</span>` : ''}
            <h2 class="hero-slide__title">${slide.title}</h2>
            ${slide.subtitle ? `<p class="hero-slide__subtitle">${slide.subtitle}</p>` : ''}
            ${slide.ctaText ? `<span class="hero-slide__cta">${slide.ctaText} →</span>` : ''}
          </div>`;
      }
    }

    el.innerHTML = `
      <picture class="hero-slide__media">
        <source media="(max-width: 640px)" srcset="${mobileSrc}" />
        <img class="hero-slide__img" src="${desktopSrc}" alt="${slide.title}" loading="${idx === 0 ? 'eager' : 'lazy'}" />
      </picture>
      <div class="hero-slide__overlay"></div>
      ${contentMarkup}
    `;

    el.addEventListener('click', () => handleHeroSlideAction(slide));
    track.appendChild(el);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `hero-slider__dot${idx === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Ir para slide ${idx + 1}`);
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      goToHeroSlide(idx);
      restartHeroAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  heroSlideIndex = 0;
  updateHeroSliderUI();
}

function handleHeroSlideAction(slide) {
  if (!slide) return;
  if (slide.actionType === 'product' && slide.actionTarget != null) {
    const prod = (DATA.products || []).find((p) => String(p.id) === String(slide.actionTarget));
    if (prod) {
      openProductModal(prod);
      return;
    }
  }
  if (slide.actionType === 'category' && slide.actionTarget) {
    activeCategory = slide.actionTarget;
    $$('.category-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.category === activeCategory);
    });
    renderProducts($('#searchInput') ? $('#searchInput').value : '');
    const productsSection = $('#productsSection');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

function updateHeroSliderUI() {
  const track = $('#heroTrack');
  if (!track) return;
  const total = track.children.length;
  if (total === 0) return;

  heroSlideIndex = ((heroSlideIndex % total) + total) % total;
  track.style.transform = `translateX(-${heroSlideIndex * 100}%)`;

  Array.from(track.children).forEach((slide, i) => {
    slide.classList.toggle('is-active', i === heroSlideIndex);
  });
  $$('.hero-slider__dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === heroSlideIndex);
  });
}

function goToHeroSlide(index) {
  heroSlideIndex = index;
  updateHeroSliderUI();
}

function restartHeroAutoplay() {
  if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
  const track = $('#heroTrack');
  if (!track || track.children.length <= 1) return;
  heroAutoplayTimer = setInterval(() => {
    heroSlideIndex++;
    updateHeroSliderUI();
  }, 5000);
}

function setupHeroSlider() {
  const slider = $('#heroSlider');
  const prevBtn = $('#heroPrevBtn');
  const nextBtn = $('#heroNextBtn');
  if (!slider) return;

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      heroSlideIndex--;
      updateHeroSliderUI();
      restartHeroAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      heroSlideIndex++;
      updateHeroSliderUI();
      restartHeroAutoplay();
    });
  }

  slider.addEventListener('mouseenter', () => {
    if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
  });
  slider.addEventListener('mouseleave', restartHeroAutoplay);

  let touchStartX = 0;
  let touchEndX = 0;
  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) heroSlideIndex++;
      else heroSlideIndex--;
      updateHeroSliderUI();
    }
    restartHeroAutoplay();
  }, { passive: true });

  restartHeroAutoplay();
}

// === FORMAT CURRENCY ===
function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// === RENDER CATEGORIES ===
function renderCategories() {
  const container = $('#categoriesList');
  if (!container || !DATA || !DATA.categories) return;
  container.innerHTML = '';

  const allChip = document.createElement('button');
  allChip.className = 'category-chip active';
  allChip.dataset.category = 'all';
  allChip.innerHTML = `<span class="category-chip__icon">📋</span> Todos`;
  container.appendChild(allChip);

  DATA.categories.forEach((cat) => {
    const chip = document.createElement('button');
    chip.className = 'category-chip';
    chip.dataset.category = cat.id;
    chip.innerHTML = `<span class="category-chip__icon">${cat.icon}</span> ${cat.name}`;
    container.appendChild(chip);
  });
}

// === RENDER PRODUCTS ===
function renderProducts(searchTerm = '') {
  const container = $('#productsContainer');
  container.innerHTML = '';

  const term = searchTerm.toLowerCase().trim();
  let filteredProducts = DATA.products;

  if (term) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    );
  }

  if (activeCategory !== 'all') {
    filteredProducts = filteredProducts.filter((p) => p.category === activeCategory);
  }

  if (filteredProducts.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results__icon">🔍</div>
        <p class="no-results__text">Nenhum produto encontrado</p>
      </div>
    `;
    return;
  }

  // Group by category
  const grouped = {};
  filteredProducts.forEach((p) => {
    if (!grouped[p.category]) grouped[p.category] = [];
    grouped[p.category].push(p);
  });

  const categoryOrder = DATA.categories.map((c) => c.id);

  categoryOrder.forEach((catId) => {
    if (!grouped[catId]) return;
    const cat = DATA.categories.find((c) => c.id === catId);
    const group = document.createElement('section');
    group.className = 'category-group reveal';
    group.id = catId;
    group.innerHTML = `
      <h2 class="category-group__title">
        <span class="category-group__title-icon">${cat.icon}</span>
        ${cat.name}
      </h2>
      <div class="products-grid"></div>
    `;
    const grid = group.querySelector('.products-grid');

    grouped[catId].forEach((product) => {
      grid.appendChild(createProductCard(product));
    });

    container.appendChild(group);
  });

  // Re-apply scroll reveal
  setupScrollReveal();
}

// === HELPER: PRODUCT DISPLAY PRICE ===
function getProductPriceDisplay(product) {
  if (product.price > 0) return formatPrice(product.price);
  if (product.badge === 'Consultar Valor') return 'A consultar';
  if (product.addons && product.addons.length > 0) {
    const prices = product.addons.map((a) => a.price).filter((p) => p > 0);
    if (prices.length > 0) {
      const minPrice = Math.min(...prices);
      return `A partir de ${formatPrice(minPrice)}`;
    }
  }
  return formatPrice(product.price);
}

// === CREATE PRODUCT CARD ===
function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.productId = product.id;
  const imgSrc = resolveImageUrl(product.image);
  card.innerHTML = `
    <div class="product-card__image-wrapper">
      <img class="product-card__image" src="${imgSrc}" alt="${product.name}" loading="lazy" />
      ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ''}
    </div>
    <div class="product-card__body">
      <h3 class="product-card__name">${product.name}</h3>
      <p class="product-card__desc">${product.description}</p>
      <div class="product-card__footer">
        <span class="product-card__price">${getProductPriceDisplay(product)}</span>
        <button class="product-card__add-btn" aria-label="Adicionar ${product.name}">+</button>
      </div>
    </div>
  `;

  card.addEventListener('click', (e) => {
    e.stopPropagation();
    openProductModal(product);
  });

  return card;
}

// === PRODUCT MODAL ===
function openProductModal(product) {
  currentProduct = product;
  modalQuantity = 1;
  selectedAddons = [];

  $('#modalImage').src = resolveImageUrl(product.image);
  $('#modalImage').alt = product.name;
  $('#modalTitle').textContent = product.name;
  $('#modalDescription').textContent = product.description;
  $('#modalQtyValue').textContent = '1';
  $('#modalObs').value = '';

  if (product.price > 0) {
    $('#modalPrice').textContent = formatPrice(product.price);
  } else if (product.badge === 'Consultar Valor') {
    $('#modalPrice').textContent = 'A consultar';
  } else if (product.addons && product.addons.length > 0) {
    const prices = product.addons.map((a) => a.price).filter((p) => p > 0);
    const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
    $('#modalPrice').textContent = `A partir de ${formatPrice(minPrice)}`;
    selectedAddons = [0]; // Seleciona a primeira opção por padrão
  } else {
    $('#modalPrice').textContent = formatPrice(product.price);
  }

  // Badge
  const badge = $('#modalBadge');
  if (product.badge) {
    badge.textContent = product.badge;
    badge.style.display = 'block';
  } else {
    badge.style.display = 'none';
  }

  // Addons
  const addonsSection = $('#addonsSection');
  const addonsList = $('#addonsList');
  addonsList.innerHTML = '';
  if (product.addons && product.addons.length > 0) {
    addonsSection.style.display = 'block';
    const titleEl = addonsSection.querySelector('.modal__section-title');
    if (titleEl) {
      titleEl.textContent = (product.price === 0) ? 'Escolha a Opção' : 'Adicionais';
    }
    product.addons.forEach((addon, i) => {
      const isSelected = selectedAddons.includes(i);
      const opt = createOptionElement(addon.name, addon.price > 0 ? `+ ${formatPrice(addon.price)}` : 'Grátis', 'addon', i);
      if (isSelected) opt.classList.add('selected');
      addonsList.appendChild(opt);
    });
  } else {
    addonsSection.style.display = 'none';
  }

  updateModalTotal();
  $('#productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function createOptionElement(name, priceText, type, index) {
  const opt = document.createElement('div');
  opt.className = 'modal__option';
  opt.dataset.type = type;
  opt.dataset.index = index;
  opt.innerHTML = `
    <span class="modal__option-checkbox">✓</span>
    <span class="modal__option-name">${name}</span>
    ${priceText ? `<span class="modal__option-price">${priceText}</span>` : ''}
  `;
  opt.addEventListener('click', () => toggleOption(opt, type, index));
  return opt;
}

function toggleOption(el, type, index) {
  if (type === 'addon') {
    // Para produtos onde o preço base é 0 e há opções de sabor, comporta-se como seleção única
    if (currentProduct && currentProduct.price === 0) {
      const allOptions = $$('.modal__option[data-type="addon"]');
      allOptions.forEach((opt) => opt.classList.remove('selected'));
      el.classList.add('selected');
      selectedAddons = [index];
      updateModalTotal();
      return;
    }
    el.classList.toggle('selected');
    if (el.classList.contains('selected')) {
      selectedAddons.push(index);
    } else {
      selectedAddons = selectedAddons.filter((i) => i !== index);
    }
  }
  updateModalTotal();
}

function updateModalTotal() {
  if (!currentProduct) return;
  let total = currentProduct.price;
  selectedAddons.forEach((i) => {
    if (currentProduct.addons && currentProduct.addons[i]) {
      total += currentProduct.addons[i].price;
    }
  });
  total *= modalQuantity;
  if (total === 0 && currentProduct.badge === 'Consultar Valor') {
    $('#modalTotalPrice').textContent = 'A consultar';
  } else {
    $('#modalTotalPrice').textContent = formatPrice(total);
  }
}

function closeProductModal() {
  $('#productModal').classList.remove('open');
  document.body.style.overflow = '';
  currentProduct = null;
}

// === CART LOGIC ===
function addToCart() {
  if (!currentProduct) return;

  if (currentProduct.price === 0 && currentProduct.addons && currentProduct.addons.length > 0 && selectedAddons.length === 0) {
    showToast('Por favor, selecione uma opção antes de adicionar!');
    return;
  }

  const addons = (currentProduct.addons && selectedAddons.length > 0)
    ? selectedAddons.map((i) => currentProduct.addons[i]).filter(Boolean)
    : [];
  const obs = $('#modalObs').value.trim();

  let itemPrice = currentProduct.price;
  addons.forEach((a) => { if (a && a.price) itemPrice += a.price; });

  // Merge identical items (same product, same addons, same observation)
  const addonsKey = addons.map((a) => a.name).sort().join('|');
  const existingIndex = cart.findIndex(
    (item) => item.productId === currentProduct.id &&
              item.obs === obs &&
              (item.addons || []).map((a) => a.name).sort().join('|') === addonsKey
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += modalQuantity;
  } else {
    const cartItem = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      productId: currentProduct.id,
      name: currentProduct.name,
      image: currentProduct.image,
      basePrice: currentProduct.price,
      unitPrice: itemPrice,
      quantity: modalQuantity,
      addons: addons,
      obs: obs,
    };
    cart.push(cartItem);
  }

  updateCartUI();
  closeProductModal();
  showToast(`✓ ${modalQuantity > 1 ? modalQuantity + 'x ' : ''}${currentProduct.name} adicionado ao pedido!`);
  // Permanece na página do cardápio para facilitar escolher mais itens!
}

function removeFromCart(cartItemId) {
  cart = cart.filter((item) => item.id !== cartItemId);
  updateCartUI();
  if (cart.length === 0) {
    closeCart();
  }
}

function updateCartItemQty(cartItemId, delta) {
  const item = cart.find((i) => i.id === cartItemId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(cartItemId);
  } else {
    updateCartUI();
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartUI() {
  // Badge
  const count = getCartCount();
  const badge = $('#cartBadge');
  badge.textContent = count;
  if (count > 0) {
    badge.classList.add('active');
  } else {
    badge.classList.remove('active');
  }

  // Floating Cart Bar (permite ver o pedido e abrir a qualquer momento sem prender na tela)
  const floatingBar = $('#floatingCartBar');
  const floatingBadge = $('#floatingCartBadge');
  const floatingTotal = $('#floatingCartTotal');
  const subtotal = getCartTotal();

  if (floatingBar) {
    if (count > 0 && !$('#cartSidebar').classList.contains('open')) {
      floatingBar.style.display = 'block';
      if (floatingBadge) floatingBadge.textContent = count;
      if (floatingTotal) floatingTotal.textContent = formatPrice(subtotal);
    } else {
      floatingBar.style.display = 'none';
    }
  }

  // Cart items
  const container = $('#cartItems');
  const emptyEl = $('#cartEmpty');
  const checkoutEl = $('#cartCheckout');

  if (cart.length === 0) {
    container.innerHTML = '';
    if (emptyEl) {
      container.appendChild(emptyEl);
      emptyEl.style.display = 'block';
    }
    if (checkoutEl) checkoutEl.style.display = 'none';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (checkoutEl) checkoutEl.style.display = 'block';
  container.innerHTML = '';

  // Render cart items with reliable thumbnails
  cart.forEach((item) => {
    const el = document.createElement('div');
    el.className = 'cart-item';

    let details = '';
    if (item.addons && item.addons.length > 0) {
      details += item.addons.map((a) => `+ ${a.name}`).join(', ');
    }
    if (item.obs) {
      if (details) details += ' | ';
      details += `Obs: ${item.obs}`;
    }

    const itemImg = resolveImageUrl(item.image);

    el.innerHTML = `
      <img class="cart-item__image" src="${itemImg}" alt="${item.name}" loading="eager" onerror="this.onerror=null; this.src='./images/logo.webp';" />
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        ${details ? `<div class="cart-item__details">${details}</div>` : ''}
        <div class="cart-item__bottom">
          <span class="cart-item__price">${formatPrice(item.unitPrice * item.quantity)}</span>
          <div class="cart-item__controls">
            <button class="cart-item__qty-btn ${item.quantity === 1 ? 'cart-item__qty-btn--remove' : ''}" data-action="minus" data-id="${item.id}" aria-label="Diminuir">${item.quantity === 1 ? '🗑' : '−'}</button>
            <span class="cart-item__qty">${item.quantity}</span>
            <button class="cart-item__qty-btn" data-action="plus" data-id="${item.id}" aria-label="Aumentar">+</button>
          </div>
        </div>
      </div>
    `;

    // Event delegation for quantity buttons
    el.querySelectorAll('.cart-item__qty-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.id);
        const action = btn.dataset.action;
        if (action === 'plus') updateCartItemQty(id, 1);
        else updateCartItemQty(id, -1);
      });
    });

    container.appendChild(el);
  });

  // Update checkout totals
  const isDelivery = currentDeliveryType === 'entrega';
  const deliveryFee = isDelivery ? DATA.config.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  $('#checkoutSubtotal').textContent = formatPrice(subtotal);
  $('#checkoutDeliveryFee').textContent = isDelivery ? formatPrice(deliveryFee) : 'Grátis (Balcão)';
  $('#checkoutTotal').textContent = formatPrice(total);
  updateChangeCalculation();
}

// === DELIVERY TYPE ===
function setDeliveryType(type) {
  currentDeliveryType = type;
  const isDelivery = type === 'entrega';

  const btnEntrega = $('#btnTypeEntrega');
  const btnRetirada = $('#btnTypeRetirada');
  if (btnEntrega) btnEntrega.classList.toggle('active', isDelivery);
  if (btnRetirada) btnRetirada.classList.toggle('active', !isDelivery);

  const addressFields = $('#deliveryAddressFields');
  if (addressFields) addressFields.style.display = isDelivery ? 'block' : 'none';

  const pickupNotice = $('#pickupNotice');
  if (pickupNotice) pickupNotice.style.display = isDelivery ? 'none' : 'flex';

  const formTitle = $('#checkoutFormTitle');
  if (formTitle) formTitle.textContent = isDelivery ? 'Dados para entrega' : 'Dados do Cliente';

  const optDinheiro = $('#optDinheiro');
  if (optDinheiro) {
    optDinheiro.textContent = isDelivery ? 'Dinheiro na entrega' : 'Dinheiro na retirada';
  }

  updateCartUI();
}

// === CHANGE CALCULATION (TROCO) ===
function updateChangeCalculation() {
  const changeBox = $('#changeBox');
  if (!changeBox || changeBox.style.display === 'none') return;

  const changeInput = $('#checkoutChangeInput');
  const feedback = $('#changeFeedback');
  if (!changeInput || !feedback) return;

  const subtotal = getCartTotal();
  const isDelivery = currentDeliveryType === 'entrega';
  const deliveryFee = isDelivery ? DATA.config.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  const raw = changeInput.value.replace(/[^\d.,]/g, '').replace(',', '.').trim();
  const val = parseFloat(raw);

  if (!raw || isNaN(val)) {
    feedback.innerHTML = `<span class="feedback--info">Se não precisar de troco, deixe em branco.</span>`;
    return;
  }

  const troco = val - total;
  if (troco > 0.001) {
    const actor = isDelivery ? 'O entregador levará' : 'Seu troco no balcão será de';
    feedback.innerHTML = `<span class="feedback--success">✅ ${actor} <strong>${formatPrice(troco)}</strong> de troco.</span>`;
  } else if (Math.abs(troco) <= 0.001) {
    feedback.innerHTML = `<span class="feedback--success">✅ Valor exato! Não precisa de troco.</span>`;
  } else {
    feedback.innerHTML = `<span class="feedback--warning">⚠️ Valor menor que o total do pedido (${formatPrice(total)}).</span>`;
  }
}

// === CART SIDEBAR ===
function openCart() {
  $('#cartSidebar').classList.add('open');
  $('#cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  const floatingBar = $('#floatingCartBar');
  if (floatingBar) floatingBar.style.display = 'none';
  updateCartUI();
}

function closeCart() {
  $('#cartSidebar').classList.remove('open');
  $('#cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
  const floatingBar = $('#floatingCartBar');
  if (floatingBar && cart.length > 0) {
    floatingBar.style.display = 'block';
  }
}

// === TOAST ===
function showToast(message) {
  const toast = $('#toast');
  $('#toastMessage').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// === CHECKOUT / WHATSAPP ===
function submitOrder() {
  if (cart.length === 0) return;

  const isDelivery = currentDeliveryType === 'entrega';
  const name = $('#checkoutName').value.trim();
  const address = $('#checkoutAddress').value.trim();
  const setor = $('#checkoutSetor').value.trim();
  const reference = $('#checkoutReference') ? $('#checkoutReference').value.trim() : '';
  const payment = $('#checkoutPayment').value;

  let hasError = false;

  // Remove previous errors
  $$('.checkout__field input, .checkout__field select').forEach((el) => el.classList.remove('error'));

  if (!name) { $('#checkoutName').classList.add('error'); hasError = true; }
  if (isDelivery) {
    if (!address) { $('#checkoutAddress').classList.add('error'); hasError = true; }
    if (!setor) { $('#checkoutSetor').classList.add('error'); hasError = true; }
  }
  if (!payment) { $('#checkoutPayment').classList.add('error'); hasError = true; }

  if (hasError) {
    showToast('Preencha todos os campos obrigatórios');
    return;
  }

  const subtotal = getCartTotal();
  const deliveryFee = isDelivery ? DATA.config.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  let changeInfo = '';
  if (payment === 'dinheiro') {
    const rawChange = $('#checkoutChangeInput').value.replace(/[^\d.,]/g, '').replace(',', '.').trim();
    const changeVal = parseFloat(rawChange);
    if (rawChange && !isNaN(changeVal)) {
      if (changeVal < total) {
        $('#checkoutChangeInput').focus();
        showToast(`O valor para troco deve ser maior ou igual a ${formatPrice(total)}`);
        return;
      }
      const troco = changeVal - total;
      if (troco > 0.001) {
        changeInfo = `\n💰 *Pagar com:* ${formatPrice(changeVal)}\n🪙 *Troco:* ${formatPrice(troco)}`;
      } else {
        changeInfo = `\n🪙 *Troco:* Não precisa de troco (valor exato)`;
      }
    } else {
      changeInfo = `\n🪙 *Troco:* Não precisa de troco (valor exato)`;
    }
  }

  // Build message
  const orderEmoji = (DATA.config && DATA.config.orderEmoji) ? DATA.config.orderEmoji : '🍔';
  let msg = `${orderEmoji} *PEDIDO — ${DATA.config.storeName || 'LOJA'}*\n`;
  msg += `━━━━━━━━━━━━━━━━━━\n\n`;

  cart.forEach((item, i) => {
    msg += `*${i + 1}. ${item.name}*\n`;
    msg += `   Qtd: ${item.quantity} × ${formatPrice(item.unitPrice)}\n`;
    if (item.addons && item.addons.length > 0) {
      msg += `   Adicionais: ${item.addons.map((a) => `${a.name} (+${formatPrice(a.price)})`).join(', ')}\n`;
    }
    if (item.obs) {
      msg += `   Obs: ${item.obs}\n`;
    }
    msg += `   Subtotal: *${formatPrice(item.unitPrice * item.quantity)}*\n\n`;
  });

  msg += `━━━━━━━━━━━━━━━━━━\n`;
  msg += `📦 Subtotal: ${formatPrice(subtotal)}\n`;
  if (isDelivery) {
    msg += `🚚 Taxa de entrega: ${formatPrice(deliveryFee)}\n`;
  } else {
    msg += `🏪 Retirada no balcão: Grátis\n`;
  }
  msg += `💰 *TOTAL: ${formatPrice(total)}*\n`;
  msg += `━━━━━━━━━━━━━━━━━━\n\n`;

  if (isDelivery) {
    msg += `🛵 *Tipo:* Entrega\n`;
    msg += `📍 *Dados de Entrega:*\n`;
    msg += `Nome: ${name}\n`;
    msg += `Endereço: ${address}\n`;
    msg += `Setor: ${setor}\n`;
    if (reference) {
      msg += `Ponto de Referência: ${reference}\n`;
    }
  } else {
    msg += `🏪 *Tipo:* Retirada no Balcão\n`;
    msg += `📍 *Local:* ${DATA.config.pickupAddress || DATA.config.address || 'Endereço da loja'}\n`;
    msg += `👤 *Cliente:* ${name}\n`;
  }
  msg += `\n`;

  let paymentLabel = '';
  if (payment === 'pix') paymentLabel = 'PIX';
  else if (payment === 'credito') paymentLabel = 'Cartão de Crédito';
  else if (payment === 'debito') paymentLabel = 'Cartão de Débito';
  else if (payment === 'dinheiro') paymentLabel = isDelivery ? 'Dinheiro na entrega' : 'Dinheiro na retirada';
  else paymentLabel = payment;

  msg += `💳 *Forma de Pagamento:* ${paymentLabel}${changeInfo}\n`;

  if (payment === 'pix') {
    msg += `🔑 Chave Pix: ${DATA.config.pixKey}\n`;
    if (DATA.config.pixName) {
      msg += `👤 Favorecido: ${DATA.config.pixName}\n`;
    }
  }

  msg += `\n⏰ Tempo estimado: ${isDelivery ? DATA.config.deliveryTime : '20–30 minutos'}\n`;
  msg += `\n_Pedido enviado pelo cardápio digital ${DATA.config.storeName || ''}_`;

  const encoded = encodeURIComponent(msg);
  const url = `https://wa.me/${DATA.config.whatsapp}?text=${encoded}`;
  window.open(url, '_blank');

  saveCustomerInfo();
  resetOrderState();
  openOrderSuccessModal();
}

const CUSTOMER_FIELD_MAP = [
  { key: 'name', id: 'checkoutName' },
  { key: 'address', id: 'checkoutAddress' },
  { key: 'setor', id: 'checkoutSetor' },
  { key: 'reference', id: 'checkoutReference' },
];

function updateClearCustomerBtnVisibility() {
  const clearBtn = $('#clearCustomerInfoBtn');
  if (!clearBtn) return;
  const hasAnyValue = CUSTOMER_FIELD_MAP.some(({ id }) => {
    const el = $(`#${id}`);
    return Boolean(el && el.value.trim());
  });
  clearBtn.style.display = hasAnyValue ? 'inline-flex' : 'none';
}

function saveCustomerInfo() {
  const data = {};
  let hasAnyValue = false;

  CUSTOMER_FIELD_MAP.forEach(({ key, id }) => {
    const el = $(`#${id}`);
    const val = el ? el.value.trim() : '';
    data[key] = val;
    if (val) hasAnyValue = true;
  });

  updateClearCustomerBtnVisibility();

  try {
    const storageKey = getStorageKey('customer_info');
    if (hasAnyValue) {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } else {
      localStorage.removeItem(storageKey);
    }
  } catch (e) {
    console.warn('Não foi possível salvar os dados do cliente:', e);
  }
}

function loadCustomerInfo() {
  try {
    const raw = localStorage.getItem(getStorageKey('customer_info'));
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && typeof saved === 'object') {
        CUSTOMER_FIELD_MAP.forEach(({ key, id }) => {
          const el = $(`#${id}`);
          if (el && typeof saved[key] === 'string') {
            el.value = saved[key];
          }
        });
      }
    }
  } catch (e) {
    console.warn('Erro ao carregar dados salvos do cliente:', e);
  }
  updateClearCustomerBtnVisibility();
}

function clearCustomerInfo() {
  CUSTOMER_FIELD_MAP.forEach(({ id }) => {
    const el = $(`#${id}`);
    if (el) {
      el.value = '';
      el.classList.remove('error');
    }
  });

  try {
    localStorage.removeItem(getStorageKey('customer_info'));
  } catch (e) {
    console.warn('Erro ao limpar dados salvos do cliente:', e);
  }

  updateClearCustomerBtnVisibility();
  showToast('Dados de entrega limpos!');
}

function resetOrderState() {
  cart = [];

  $$('.checkout__field input, .checkout__field select').forEach((el) => el.classList.remove('error'));

  const transientFieldIds = ['checkoutPayment', 'checkoutChangeInput'];
  transientFieldIds.forEach((id) => {
    const el = $(`#${id}`);
    if (el) el.value = '';
  });

  const pixBox = $('#pixBox');
  if (pixBox) pixBox.style.display = 'none';

  const changeBox = $('#changeBox');
  if (changeBox) changeBox.style.display = 'none';

  const changeFeedback = $('#changeFeedback');
  if (changeFeedback) {
    changeFeedback.innerHTML = `<span class="feedback--info">Se não precisar de troco, deixe em branco.</span>`;
  }

  const searchInput = $('#searchInput');
  const searchClear = $('#searchClear');
  const hadSearch = Boolean(searchInput && searchInput.value);
  if (hadSearch) {
    searchInput.value = '';
    if (searchClear) searchClear.style.display = 'none';
  }

  const hadFilter = activeCategory !== 'all';
  if (hadFilter) {
    activeCategory = 'all';
    $$('.category-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.category === 'all');
    });
  }

  if (hadSearch || hadFilter) {
    renderProducts('');
  }

  setDeliveryType('entrega');
  closeCart();
}

function openOrderSuccessModal() {
  const modal = $('#orderSuccessModal');
  if (!modal) return;
  const brand = $('#orderSuccessBrand');
  if (brand && DATA.config && DATA.config.storeName) {
    brand.textContent = DATA.config.storeName;
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeOrderSuccessModal() {
  const modal = $('#orderSuccessModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// === EVENT LISTENERS ===
function setupEventListeners() {
  // Category chips
  $('#categoriesList').addEventListener('click', (e) => {
    const chip = e.target.closest('.category-chip');
    if (!chip) return;
    $$('.category-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    activeCategory = chip.dataset.category;
    renderProducts($('#searchInput').value);
  });

  // Search
  const searchInput = $('#searchInput');
  const searchClear = $('#searchClear');
  let searchTimeout;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchClear.style.display = searchInput.value ? 'flex' : 'none';
    searchTimeout = setTimeout(() => {
      renderProducts(searchInput.value);
    }, 250);
  });
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.style.display = 'none';
    renderProducts();
    searchInput.focus();
  });

  // Modal close
  $('#modalClose').addEventListener('click', closeProductModal);
  $('#productModal').addEventListener('click', (e) => {
    if (e.target === $('#productModal')) closeProductModal();
  });

  // Modal quantity
  $('#modalQtyMinus').addEventListener('click', () => {
    if (modalQuantity > 1) {
      modalQuantity--;
      $('#modalQtyValue').textContent = modalQuantity;
      updateModalTotal();
    }
  });
  $('#modalQtyPlus').addEventListener('click', () => {
    modalQuantity++;
    $('#modalQtyValue').textContent = modalQuantity;
    updateModalTotal();
  });

  // Modal add to cart
  $('#modalAddBtn').addEventListener('click', addToCart);

  // Cart toggle
  $('#cartToggleBtn').addEventListener('click', openCart);
  $('#cartCloseBtn').addEventListener('click', closeCart);
  $('#cartOverlay').addEventListener('click', closeCart);

  // Return to menu buttons
  const continueBtn = $('#cartContinueShoppingBtn');
  if (continueBtn) continueBtn.addEventListener('click', closeCart);

  const emptyBackBtn = $('#cartEmptyBackBtn');
  if (emptyBackBtn) emptyBackBtn.addEventListener('click', closeCart);

  const floatingBar = $('#floatingCartBar');
  if (floatingBar) floatingBar.addEventListener('click', openCart);

  // Delivery toggle
  const btnEntrega = $('#btnTypeEntrega');
  const btnRetirada = $('#btnTypeRetirada');
  if (btnEntrega) btnEntrega.addEventListener('click', () => setDeliveryType('entrega'));
  if (btnRetirada) btnRetirada.addEventListener('click', () => setDeliveryType('retirada'));

  // Payment select - show/hide pix and change box
  $('#checkoutPayment').addEventListener('change', (e) => {
    const pixBox = $('#pixBox');
    const changeBox = $('#changeBox');
    const method = e.target.value;

    if (pixBox) pixBox.style.display = method === 'pix' ? 'block' : 'none';
    if (changeBox) {
      changeBox.style.display = method === 'dinheiro' ? 'block' : 'none';
      if (method === 'dinheiro') {
        updateChangeCalculation();
        const input = $('#checkoutChangeInput');
        if (input) input.focus();
      }
    }
  });

  // Change input listener
  const changeInput = $('#checkoutChangeInput');
  if (changeInput) {
    changeInput.addEventListener('input', updateChangeCalculation);
  }

  // Persist customer info inputs
  CUSTOMER_FIELD_MAP.forEach(({ id }) => {
    const el = $(`#${id}`);
    if (el) {
      el.addEventListener('input', saveCustomerInfo);
    }
  });

  const clearCustomerBtn = $('#clearCustomerInfoBtn');
  if (clearCustomerBtn) {
    clearCustomerBtn.addEventListener('click', clearCustomerInfo);
  }

  // Pix copy
  $('#pixCopyBtn').addEventListener('click', () => {
    const pixKey = DATA.config.pixKey;
    navigator.clipboard.writeText(pixKey).then(() => {
      showToast('Chave Pix copiada!');
      $('#pixCopyBtn').textContent = '✓ Copiado!';
      setTimeout(() => {
        $('#pixCopyBtn').textContent = '📋 Copie para PAGAR AGORA';
      }, 2000);
    }).catch(() => {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = pixKey;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToast('Chave Pix copiada!');
    });
  });

  // Checkout submit
  $('#checkoutSubmitBtn').addEventListener('click', submitOrder);

  // Order success modal
  const orderSuccessModal = $('#orderSuccessModal');
  const orderSuccessClose = $('#orderSuccessClose');
  const orderSuccessBackBtn = $('#orderSuccessBackBtn');
  if (orderSuccessClose) orderSuccessClose.addEventListener('click', closeOrderSuccessModal);
  if (orderSuccessBackBtn) orderSuccessBackBtn.addEventListener('click', closeOrderSuccessModal);
  if (orderSuccessModal) {
    orderSuccessModal.addEventListener('click', (e) => {
      if (e.target === orderSuccessModal) closeOrderSuccessModal();
    });
  }

  // Keyboard: Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ($('#orderSuccessModal') && $('#orderSuccessModal').classList.contains('open')) closeOrderSuccessModal();
      else if ($('#productModal').classList.contains('open')) closeProductModal();
      else if ($('#cartSidebar').classList.contains('open')) closeCart();
    }
  });
}

// === SCROLL REVEAL ===
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal').forEach((el) => {
    if (!el.classList.contains('visible')) {
      observer.observe(el);
    }
  });
}

// === HEADER SCROLL EFFECT ===
function setupHeaderScroll() {
  const header = $('#header');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 10);
        ticking = false;
      });
      ticking = true;
    }
  });
}

// === START ===
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
