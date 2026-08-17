'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     NAVBAR — SCROLL SHADOW
     ============================================================ */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }


  /* ============================================================
     NAVBAR — HAMBURGER / MOBILE MENU
     ============================================================ */
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileMenu = document.querySelector('.navbar__mobile');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('.navbar__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (
        mobileMenu.classList.contains('open') &&
        !mobileMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }


  /* ============================================================
     NAVBAR — ACTIVE LINK HIGHLIGHT
     ============================================================ */
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.navbar__link, .navbar__mobile-link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (
      href === currentFile ||
      (currentFile === '' && href === 'index.html') ||
      (currentFile === 'index.html' && href === 'index.html')
    ) {
      link.classList.add('active');
    }
  });


  /* ============================================================
     FAQ ACCORDION
     ============================================================ */
  document.querySelectorAll('.faq-item').forEach(item => {
    const trigger = item.querySelector('.faq-item__trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all
      document.querySelectorAll('.faq-item.is-open').forEach(openItem => {
        openItem.classList.remove('is-open');
      });

      // Open current if it was closed
      if (!isOpen) {
        item.classList.add('is-open');
      }
    });
  });

  // Open first FAQ by default
  const firstFaq = document.querySelector('.faq-item');
  if (firstFaq && !firstFaq.classList.contains('is-open')) {
    firstFaq.classList.add('is-open');
  }


  /* ============================================================
     FILTER TABS (Barche page)
     ============================================================ */
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const bar = tab.closest('.filter-bar');
      if (bar) {
        bar.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      }
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      const grid = document.querySelector('.boats-grid');
      if (!grid) return;

      grid.querySelectorAll('.boat-card').forEach(card => {
        const capacity = card.dataset.capacity;
        if (filter === 'all' || !filter || capacity === filter) {
          card.closest('.boat-card') && (card.style.display = '');
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  /* ============================================================
     BOOKING FORM VALIDATION
     ============================================================ */
  const bookingForm = document.querySelector('#booking-form');

  if (bookingForm) {
    const validateField = (field) => {
      const errorEl = field.parentElement.querySelector('.form-error-msg');
      const isEmpty = !field.value.trim();

      if (isEmpty) {
        field.classList.add('is-error');
        if (errorEl) errorEl.classList.add('visible');
        return false;
      }

      if (field.type === 'email') {
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        if (!valid) {
          field.classList.add('is-error');
          if (errorEl) errorEl.classList.add('visible');
          return false;
        }
      }

      field.classList.remove('is-error');
      if (errorEl) errorEl.classList.remove('visible');
      return true;
    };

    // Live validation
    bookingForm.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('is-error')) validateField(field);
      });
    });

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let allValid = true;
      bookingForm.querySelectorAll('[required]').forEach(field => {
        if (!validateField(field)) allValid = false;
      });

      if (allValid) {
        const successMsg = document.querySelector('.success-msg');
        if (successMsg) {
          bookingForm.reset();
          successMsg.classList.add('visible');
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  }


  /* ============================================================
     SMOOTH SCROLL FOR IN-PAGE ANCHORS
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
        10
      ) || 72;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navH - 16,
        behavior: 'smooth'
      });
    });
  });


  /* ============================================================
     REVEAL ON SCROLL (subtle fade-in)
     ============================================================ */
  if ('IntersectionObserver' in window) {
    const style = document.createElement('style');
    style.textContent = `
      .reveal { opacity: 0; transform: translateY(16px); transition: opacity 0.5s ease, transform 0.5s ease; }
      .reveal.is-visible { opacity: 1; transform: none; }
    `;
    document.head.appendChild(style);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll(
      '.boat-card, .review-card, .exp-card, .exp-detail, .num-step, .step-simple, .included-full-item, .info-card'
    ).forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

});
