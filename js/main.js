/* ════════════════════════════════════════
   MAIN.JS — Usman Tour & Travels
   Handles: Nav scroll, mobile menu,
   scroll reveal, vehicle filter, modal,
   form validation, active nav tracking
════════════════════════════════════════ */

'use strict';

/* ══════════════════════════
   1. NAV — scroll behaviour
══════════════════════════ */
(function initNav() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ══════════════════════════
   2. MOBILE MENU
══════════════════════════ */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose= document.getElementById('mobileClose');
  if (!hamburger || !mobileMenu) return;

  function openMenu()  { mobileMenu.classList.add('open');    document.body.style.overflow = 'hidden'; }
  function closeMenu() { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }

  hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // Close on Escape key
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
})();


/* ══════════════════════════
   3. SCROLL REVEAL
══════════════════════════ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
})();


/* ══════════════════════════
   4. ACTIVE NAV TRACKING
══════════════════════════ */
(function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;

  function updateActive() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();


/* ══════════════════════════
   5. VEHICLE FILTER
══════════════════════════ */
(function initVehicleFilter() {
  const tabContainer = document.getElementById('filterTabs');
  const grid         = document.getElementById('vehiclesGrid');
  if (!tabContainer || !grid) return;

  tabContainer.addEventListener('click', e => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;

    // Update active tab
    tabContainer.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    grid.querySelectorAll('.vehicle-card').forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;

      if (show) {
        card.style.display = '';
        // Trigger reflow for animation
        requestAnimationFrame(() => {
          card.style.opacity  = '0';
          card.style.transform= 'translateY(20px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity    = '1';
            card.style.transform  = 'translateY(0)';
          });
        });
      } else {
        card.style.display = 'none';
      }
    });
  });
})();


/* ══════════════════════════
   6. BOOKING MODAL
══════════════════════════ */
const Modal = (function() {
  const overlay = document.getElementById('modalOverlay');
  const formEl  = document.getElementById('modalForm');
  const successEl = document.getElementById('modalSuccess');
  const serviceInput = document.getElementById('mService');

  function open(serviceLabel) {
    if (!overlay) return;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Reset to form view
    if (formEl)    formEl.style.display   = '';
    if (successEl) successEl.style.display = 'none';
    // Pre-fill service field if provided
    if (serviceLabel && serviceInput) serviceInput.value = serviceLabel;
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function submit() {
    const name  = document.getElementById('mName')?.value.trim();
    const phone = document.getElementById('mPhone')?.value.trim();
    if (!name || !phone) {
      alert('Please enter your name and phone number to continue.');
      return;
    }
    if (formEl)    formEl.style.display    = 'none';
    if (successEl) successEl.style.display = 'block';
  }

  // Close on overlay click
  if (overlay) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) close();
    });
  }

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });

  // Expose globally so inline onclick can reach it
  return { open, close, submit };
})();

// Global aliases for inline onclick attributes
window.openModal  = (svc) => Modal.open(svc);
window.closeModal = ()    => Modal.close();
window.submitModal= ()    => Modal.submit();


/* ══════════════════════════
   7. CONTACT FORM
══════════════════════════ */
window.submitContactForm = function() {
  const name    = document.getElementById('fName')?.value.trim();
  const phone   = document.getElementById('fPhone')?.value.trim();
  const service = document.getElementById('fService')?.value;

  if (!name || !phone) {
    alert('Please enter your name and phone number.');
    return;
  }

  // Open modal pre-filled with contact form data
  Modal.open(service || '');

  // Mirror values to modal
  const mName  = document.getElementById('mName');
  const mPhone = document.getElementById('mPhone');
  if (mName && name)   mName.value  = name;
  if (mPhone && phone) mPhone.value = phone;
};


/* ══════════════════════════
   8. SEARCH BAR
══════════════════════════ */
(function initSearch() {
  const searchBtn = document.getElementById('searchBtn');
  if (!searchBtn) return;

  searchBtn.addEventListener('click', () => {
    const type = document.getElementById('searchType')?.value;
    const dest = document.getElementById('searchDest')?.value;
    const date = document.getElementById('searchDate')?.value;

    if (!type && !dest) {
      alert('Please select a trip type or destination to search.');
      return;
    }
    // Map trip type to section anchor
    const map = {
      'Vehicle Rental': '#vehicles',
      'Hotel Booking' : '#hotels',
      'Tour Package'  : '#tours',
      'Custom Tour'   : '#contact',
    };
    const target = (type && map[type]) || '#tours';
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  });
})();


/* ══════════════════════════
   9. SMOOTH SCROLL for anchor links
══════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ══════════════════════════
   10. LAZY LOAD IMAGES (if any real images added later)
══════════════════════════ */
(function initLazyLoad() {
  const lazyImgs = document.querySelectorAll('img[data-src]');
  if (!lazyImgs.length) return;

  const imgObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        obs.unobserve(img);
      }
    });
  });

  lazyImgs.forEach(img => imgObserver.observe(img));
})();
