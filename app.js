const MENU_DATA = {
  starters: [
    {
      name: 'Seared Hokkaido Scallop',
      price: '$28',
      desc: 'Noisette butter emulsion, roasted cauliflower veloute, preserved lemon oil.'
    },
    {
      name: 'Charred King Crab',
      price: '$36',
      desc: 'Warm saffron nage, shaved fennel, finger lime, delicate herb broth.'
    },
    {
      name: 'Heirloom Beetroot & Aged Goat Curd',
      price: '$22',
      desc: 'Salt-baked ruby beets, toasted hazelnut crumble, aged balsamic reduction.'
    },
    {
      name: 'Dry-Aged Beef Carpaccio',
      price: '$26',
      desc: 'Black truffle vinaigrette, pickled shallot, crisp sourdough shards.'
    }
  ],
  mains: [
    {
      name: 'Pan-Roasted Dover Sole',
      price: '$58',
      desc: 'Champagne beurre blanc, braised baby leeks, sea asparagus, capers.'
    },
    {
      name: 'Herb-Crusted Rack of Lamb',
      price: '$54',
      desc: 'Black garlic jus, smoked potato mousseline, charred spring onion.'
    },
    {
      name: 'Hand-Cut Truffle Tagliolini',
      price: '$44',
      desc: '36-month Parmigiano, cultured alpine butter, shaved seasonal black truffle.'
    },
    {
      name: 'Coal-Seared Prime Ribeye',
      price: '$68',
      desc: 'Bone marrow glaze, confit shallot, roasted maitake mushrooms.'
    }
  ],
  desserts: [
    {
      name: 'Dark Valrhona Chocolate Tart',
      price: '$18',
      desc: 'Roasted espresso ice cream, flaky sea salt, warm cocoa nib tuile.'
    },
    {
      name: 'Vanilla Bean Mille-Feuille',
      price: '$17',
      desc: 'Caramelized puff pastry, Tahitian diplomat cream, poached pear.'
    },
    {
      name: 'Saffron & Honey Panna Cotta',
      price: '$16',
      desc: 'Wildflower honey glaze, pistachio praline, blood orange segment.'
    }
  ],
  cellar: [
    {
      name: 'Sommelier Tasting Flight',
      price: '$85',
      desc: 'Five progressive pours spanning Burgundy, Piedmont, and small-grower Champagne.'
    },
    {
      name: 'Barolo Riserva, Piedmont',
      price: '$32 / glass',
      desc: 'Dried rose, sour cherry, leather, and finely structured tannins.'
    },
    {
      name: 'Chablis Premier Cru, Burgundy',
      price: '$24 / glass',
      desc: 'Crisp minerality, white peach, and subtle oyster-shell finish.'
    },
    {
      name: 'Aurelia Smoked Negroni',
      price: '$19',
      desc: 'Botanical gin, bitter aperitivo, sweet vermouth, cedarwood mist.'
    }
  ]
};

// Interactive Menu Tabs (safe on pages without #menuList)
const menuList = document.getElementById('menuList');
const menuTabs = document.querySelectorAll('.menu-tab');

if (menuList && menuTabs.length) {
  const renderMenu = (category) => {
    const items = MENU_DATA[category] || MENU_DATA.starters;
    menuList.innerHTML = items
      .map(
        (item, idx) => `
        <div class="menu-row" style="animation-delay: ${idx * 75}ms">
          <div class="menu-row-top">
            <h3 class="menu-dish-name">${item.name}</h3>
            <span class="menu-dish-price">${item.price}</span>
          </div>
          <p class="menu-dish-desc">${item.desc}</p>
        </div>`
      )
      .join('');
  };

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      menuTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderMenu(tab.dataset.category);
    });
  });

  renderMenu('starters');
}

// Header scroll backdrop
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  });
}

// Fullscreen navigation overlay
const menuToggle = document.getElementById('menuToggle');
const navOverlay = document.getElementById('navOverlay');

const closeNav = () => {
  if (!menuToggle || !navOverlay) return;
  menuToggle.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  navOverlay.classList.remove('is-open');
  navOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

if (menuToggle && navOverlay) {
  menuToggle.addEventListener('click', () => {
    if (navOverlay.classList.contains('is-open')) {
      closeNav();
    } else {
      menuToggle.classList.add('is-open');
      menuToggle.setAttribute('aria-expanded', 'true');
      navOverlay.classList.add('is-open');
      navOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });

  navOverlay.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });
}

// Smooth directional scroll reveals
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => observer.observe(el));
}

// Subtle continuous parallax drift
const parallaxLayers = document.querySelectorAll('[data-parallax]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && parallaxLayers.length) {
  let ticking = false;
  const updateParallax = () => {
    const vh = window.innerHeight;
    parallaxLayers.forEach((layer) => {
      const rect = layer.parentElement.getBoundingClientRect();
      const speed = parseFloat(layer.dataset.parallax) || 0.15;
      const offset = (rect.top - vh / 2) * -speed;
      layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
  updateParallax();
}

// Gallery lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

if (lightbox && lightboxImg && lightboxClose) {
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.dataset.src;
      lightboxImg.alt = item.querySelector('img')?.alt || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
}

// Gallery category filter (gallery.html)
const filterBtns = document.querySelectorAll('.filter-btn');
const filterItems = document.querySelectorAll('.gallery-item[data-group]');
if (filterBtns.length && filterItems.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const target = btn.dataset.filter;
      filterItems.forEach((item) => {
        const show = target === 'all' || item.dataset.group === target;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });
}

// Live Open / Closed status indicator (hours.html)
const openStatus = document.getElementById('openStatus');
if (openStatus) {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon...
  const hour = now.getHours() + now.getMinutes() / 60;
  let isOpen = false;
  if (day >= 2 && day <= 4) isOpen = hour >= 17 && hour < 22.5;
  if (day === 5 || day === 6) isOpen = hour >= 17 && hour < 23.5;
  if (day === 0) isOpen = hour >= 16 && hour < 21.5;
  openStatus.textContent = isOpen
    ? 'Open now for dinner service'
    : 'Currently closed · Opens at 5:00 PM (Tue–Sat) or 4:00 PM (Sun)';
}

// Pre-select occasion on booking.html from URL query string
const occasionSelect = document.querySelector('select[name="occasion"]');
if (occasionSelect) {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');
  if (type === 'banquet') occasionSelect.value = 'Banquet';
  if (type === 'catering') occasionSelect.value = 'Catering';
}

// Form submission handlers (booking.html & contact.html)
document.querySelectorAll('[data-editorial-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = form.querySelector('.form-feedback');
    const name = form.elements.name?.value.trim();
    const email = form.elements.email?.value.trim();
    if (!name || !email) {
      if (feedback) feedback.textContent = 'Please enter your name and email address.';
      return;
    }
    const kind = form.dataset.editorialForm;
    if (feedback) {
      feedback.textContent = `Thank you, ${name}. Your ${kind} inquiry has been received.`;
    }
    form.reset();
  });
});

// Highlight current page link in nav & footer
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-overlay a, .footer-links a').forEach((a) => {
  const href = a.getAttribute('href');
  if (href === currentPage) a.classList.add('is-current');
});
