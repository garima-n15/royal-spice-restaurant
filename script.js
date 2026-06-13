/**
 * Royal Spice — Fine Dining Website
 * Interactive functionality
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');
  const reservationForm = document.getElementById('reservationForm');
  const newsletterForm = document.getElementById('newsletterForm');
  const toast = document.getElementById('toast');
  const revealElements = document.querySelectorAll('.reveal');
  const sections = document.querySelectorAll('section[id]');

  /* --- Sticky Header on Scroll --- */
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* --- Active Nav Link Highlighting --- */
  function highlightNavLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* --- Mobile Navigation Toggle --- */
  function toggleNav() {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeNav() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* --- Smooth Scroll for Anchor Links --- */
  function smoothScroll(e) {
    const href = this.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    closeNav();

    const offset = header.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  /* --- Scroll Reveal Animation --- */
  function initReveal() {
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- Toast Notification --- */
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 4000);
  }

  /* --- Reservation Form --- */
  function handleReservation(e) {
    e.preventDefault();

    const formData = new FormData(reservationForm);
    const name = formData.get('name');
    const date = formData.get('date');
    const time = formData.get('time');
    const guests = formData.get('guests');

    const selectedDate = new Date(date + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      showToast('Please select a future date for your reservation.');
      return;
    }

    const timeLabel = reservationForm.querySelector('#time option:checked').textContent;

    showToast(
      'Thank you, ' + name + '! Your table for ' + guests +
      ' guest(s) on ' + formatDate(selectedDate) + ' at ' + timeLabel +
      ' has been requested. We will confirm shortly.'
    );

    reservationForm.reset();
  }

  /* --- Newsletter Form --- */
  function handleNewsletter(e) {
    e.preventDefault();
    showToast('Welcome to Royal Spice! You have been subscribed to our newsletter.');
    newsletterForm.reset();
  }

  /* --- Date Input Minimum (Today) --- */
  function setMinDate() {
    const dateInput = document.getElementById('date');
    if (!dateInput) return;

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
  }

  /* --- Utility: Format Date --- */
  function formatDate(date) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /* --- Throttle Helper --- */
  function throttle(fn, delay) {
    let last = 0;
    return function () {
      const now = Date.now();
      if (now - last >= delay) {
        last = now;
        fn();
      }
    };
  }

  /* --- Event Listeners --- */
  window.addEventListener('scroll', throttle(function () {
    handleScroll();
    highlightNavLink();
  }, 100));

  navToggle.addEventListener('click', toggleNav);

  navLinks.forEach(function (link) {
    link.addEventListener('click', smoothScroll);
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    if (!anchor.classList.contains('nav__link')) {
      anchor.addEventListener('click', smoothScroll);
    }
  });

  navMenu.addEventListener('click', function (e) {
    if (e.target.classList.contains('nav__link')) {
      closeNav();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeNav();
    }
  });

  if (reservationForm) {
    reservationForm.addEventListener('submit', handleReservation);
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletter);
  }

  /* --- Initialize --- */
  handleScroll();
  initReveal();
  setMinDate();
})();
