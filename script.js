/* ====================================================
   HAFIN PAROKKOT PORTFOLIO – script.js
   All interactions, animations & dynamic behavior
   ==================================================== */

const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

(function () {
  'use strict';

  /* ---- Custom Cursor ---- */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (cursor && follower && window.matchMedia('(hover: hover)').matches) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    document.querySelectorAll('a, button, .skill-tag, .cert-card, .project-card').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        follower.style.width = '60px';
        follower.style.height = '60px';
        follower.style.opacity = '0.5';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.width = '36px';
        follower.style.height = '36px';
        follower.style.opacity = '1';
      });
    });
  }

  /* ---- Navbar: scroll class + active link ---- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Scrolled class
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button
    const btt = document.getElementById('backToTop');
    if (window.scrollY > 500) {
      btt.classList.add('visible');
    } else {
      btt.classList.remove('visible');
    }

    // Active nav link
    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile Menu ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (hamburger && mobileMenu) {
    hamburger.setAttribute('aria-controls', 'mobileMenu');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  function setMobileMenuOpen(isOpen) {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.toggle('open', isOpen);
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => {
    setMobileMenuOpen(!mobileMenu.classList.contains('open'));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu?.classList.contains('open')) {
      setMobileMenuOpen(false);
      hamburger.focus();
    }
  });

  /* ---- Back to top ---- */
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---- Particles ---- */
  function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const palette = getComputedStyle(document.documentElement);
    const colors = ['--accent-primary', '--accent-secondary', '--accent-blue']
      .map((token) => palette.getPropertyValue(token).trim())
      .filter(Boolean);
    const count = window.matchMedia('(max-width: 700px)').matches ? 8 : 18;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');

      const size = Math.random() * 2.5 + 1.2;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100;
      const delay = Math.random() * 15;
      const duration = Math.random() * 14 + 12;

      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        left: ${left}%;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
        box-shadow: 0 0 ${size * 3}px ${color};
      `;

      container.appendChild(p);
    }
  }

  if (!prefersReducedMotion) createParticles();

  /* ---- Hero Orb Animation ---- */
  const heroOrb = document.getElementById('heroOrb');
  const heroSection = document.getElementById('home');
  
  if (heroOrb && heroSection && window.matchMedia('(hover: hover)').matches && !prefersReducedMotion) {
    let orbX = window.innerWidth / 2;
    let orbY = window.innerHeight / 2;
    let targetX = orbX;
    let targetY = orbY;

    heroSection.addEventListener('mousemove', (e) => {
      targetX = e.pageX;
      targetY = e.pageY;
      heroOrb.classList.add('active');
    });

    heroSection.addEventListener('mouseleave', () => {
      heroOrb.classList.remove('active');
    });

    function animateOrb() {
      orbX += (targetX - orbX) * 0.05;
      orbY += (targetY - orbY) * 0.05;
      heroOrb.style.left = orbX + 'px';
      heroOrb.style.top = orbY + 'px';
      requestAnimationFrame(animateOrb);
    }
    animateOrb();
  }


  /* ---- Counter Animation ---- */
  function animateCounter(el) {
    const target = Number.parseInt(el.dataset.target, 10);
    if (!Number.isFinite(target)) return;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const duration = 1800;
    const start = performance.now();
    el.textContent = '0';

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  /* ---- Intersection Observer for Animations ---- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal-up').forEach((el) => {
    revealObserver.observe(el);
  });

  // Timeline items
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.index || 0) * 120;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          timelineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.timeline-item').forEach((el) => {
    timelineObserver.observe(el);
  });

  // Counters
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) counterObserver.observe(heroStats);

  // Edu cards, cert cards, project cards, skill categories
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll(
            '.edu-card, .cert-card, .project-card, .skill-category, .org-card, .ach-item, .lang-item, .testimonial-card'
          );
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, i * 80);
          });
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
  );

  // Initially hide cards for animation
  [
    '.edu-card',
    '.cert-card',
    '.project-card',
    '.skill-category',
    '.org-card',
    '.ach-item',
    '.lang-item',
    '.testimonial-card',
  ].forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s, box-shadow 0.3s, background 0.3s';
    });
  });

  [
    '.edu-grid',
    '.certs-grid',
    '.projects-grid',
    '.skills-grid',
    '.org-list',
    '.ach-list',
    '.lang-grid',
    '.testimonials-grid',
  ].forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      cardObserver.observe(el);
    });
  });

  /* ---- Contact Form (EmailJS v4) ---- */
  // ⚙️  REPLACE these three values with your own EmailJS credentials:
  const EMAILJS_PUBLIC_KEY  = 'cH8XIgAVO7nNV5Lh_';
  const EMAILJS_SERVICE_ID  = 'service_9dylheq';
  const EMAILJS_TEMPLATE_ID = 'template_n3j7lrm';

  // Initialise EmailJS with your public key
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const errorMsg   = document.getElementById('formError');

  if (form) {
    let lastSubmitTime = 0;
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Prevent rapid re-submissions (30s cooldown)
      const now = Date.now();
      if (now - lastSubmitTime < 30000) {
        alert('Please wait a few moments before sending another message.');
        return;
      }

      // Honeypot check – abort silently if a bot filled the hidden field
      if (document.getElementById('_honey').value) return;

      const btn = document.getElementById('form-submit-btn');
      const originalBtnHTML = btn.innerHTML;

      // Loading state
      btn.innerHTML = '<span>Sending…</span>';
      btn.disabled  = true;
      btn.style.opacity = '0.7';

      // Hide any previous status messages
      successMsg.style.display = 'none';
      errorMsg.style.display   = 'none';

      // Collect form values into the template params EmailJS will use
      const templateParams = {
        from_name : document.getElementById('cf-name').value.trim(),
        from_email: document.getElementById('cf-email').value.trim(),
        subject   : document.getElementById('cf-subject').value.trim() || '(No subject)',
        message   : document.getElementById('cf-message').value.trim(),
        reply_to  : document.getElementById('cf-email').value.trim(),
      };

      emailjs
        .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(() => {
          // ✅ Success
          lastSubmitTime = Date.now();
          successMsg.style.display = 'block';
          form.reset();
          setTimeout(() => { successMsg.style.display = 'none'; }, 6000);
        })
        .catch((err) => {
          // ❌ Failure – show error and let user try again
          console.error('EmailJS error:', err);
          errorMsg.style.display = 'block';
          setTimeout(() => { errorMsg.style.display = 'none'; }, 8000);
        })
        .finally(() => {
          // Re-enable button regardless of outcome
          btn.innerHTML    = originalBtnHTML;
          btn.disabled     = false;
          btn.style.opacity = '1';
        });
    });
  }

  /* ---- Preloader & Smooth hero reveal on load ---- */
  const preloader = document.getElementById('preloader');
  const preloaderProgress = document.querySelector('.preloader-circle-progress');
  const preloaderPercentage = document.querySelector('.preloader-percentage');

  if (preloader && preloaderProgress && preloaderPercentage) {
    let progress = 0;
    const circumference = 283;

    // Fake progress animation
    const progressInterval = prefersReducedMotion ? null : setInterval(() => {
      progress += Math.random() * 15;
      if (progress > 100) progress = 100;

      const offset = circumference - (progress / 100) * circumference;
      preloaderProgress.style.strokeDashoffset = offset;
      preloaderPercentage.textContent = Math.round(progress) + '%';

      if (progress === 100) {
        clearInterval(progressInterval);
      }
    }, 100);

    window.addEventListener('load', () => {
      // Ensure it completes to 100% on load
      if (progressInterval !== null) clearInterval(progressInterval);
      if (prefersReducedMotion) {
        preloader.style.display = 'none';
        document.querySelectorAll('.hero .reveal-up').forEach((el) => el.classList.add('visible'));
        return;
      }
      preloaderProgress.style.strokeDashoffset = 0;
      preloaderPercentage.textContent = '100%';

      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
          preloader.style.display = 'none';
          document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
            setTimeout(() => {
              el.classList.add('visible');
            }, 100 + i * 150);
          });
        }, 500); // Wait for fade-out CSS transition
      }, 400); // Small delay after hitting 100%
    });
  } else {
    window.addEventListener('load', () => {
      document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('visible');
        }, 200 + i * 150);
      });
    });
  }

  /* ---- Navbar highlight on click ---- */
  navLinks.forEach((link) => {
    link.addEventListener('click', function () {
      navLinks.forEach((l) => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* ---- Magnetic effect on primary buttons ---- */
  document.querySelectorAll('.btn-primary, .btn-hire').forEach((btn) => {
    if (prefersReducedMotion) return;
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.07}px, ${y * 0.07}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ---- Tilt effect on edu cards & project cards ---- */
  function addTilt(selector) {
    if (prefersReducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll(selector).forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -2.5;
        const rotateY = ((x - centerX) / centerX) * 2.5;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  addTilt('.edu-card');
  addTilt('.project-card');

  /* ---- Glowing background orbs (subtle parallax) ---- */
  document.addEventListener('mousemove', (e) => {
    if (prefersReducedMotion) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    const overlay = document.querySelector('.hero-overlay');
    if (overlay) {
      overlay.style.backgroundPosition = `${50 + x * 0.2}% ${50 + y * 0.2}%`;
    }
  });

  /* ---- Scroll progress indicator (thin line at top) ---- */
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
    z-index: 9999;
    transition: width 0.1s linear;
    width: 0%;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    progressBar.style.width = progress + '%';
  }, { passive: true });

  /* ---- Dark / Light Theme Toggle ---- */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('hp-theme') || 'dark';
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(savedTheme === 'light'));
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', savedTheme === 'light' ? '#f7f4ed' : '#0b1210');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('hp-theme', next);
      themeToggle.setAttribute('aria-pressed', String(next === 'light'));
      // Update theme-color meta
      if (themeMeta) {
        themeMeta.setAttribute('content', next === 'light' ? '#f7f4ed' : '#0b1210');
      }
    });
  }

  /* ---- Typewriter Cycling Animation ---- */
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl && !prefersReducedMotion) {
    const phrases = [
      'Snack Product Developer',
      'Snacks Manufacturing Specialist',
      'R&D & Product Innovator',
      'Food Technologist'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 80;
    const deletingSpeed = 45;
    const pauseBetween = 1800;

    function typeEffect() {
      const current = phrases[phraseIndex];
      if (!isDeleting) {
        typewriterEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(typeEffect, pauseBetween);
          return;
        }
      } else {
        typewriterEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(typeEffect, isDeleting ? deletingSpeed : typingSpeed);
    }

    // Start after hero load animation
    setTimeout(typeEffect, 1200);
  }

  /* ---- Certificate Filter ---- */
  const certFilters = document.querySelectorAll('.cert-filter');
  const certCards = document.querySelectorAll('.cert-card[data-filter-group]');

  certFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      certFilters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      certCards.forEach((card) => {
        if (filter === 'all' || card.dataset.filterGroup === filter) {
          card.classList.remove('cert-hidden');
          // Re-trigger entrance animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 30);
          });
        } else {
          card.classList.add('cert-hidden');
        }
      });
    });
  });

  /* ---- Experience Photo Modals ---- */
  const photoModalOverlays = document.querySelectorAll('.photo-modal-overlay');
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  // Helper: open a modal
  function openModal(modalId) {
    const overlay = document.getElementById(modalId);
    if (!overlay) return;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    // Focus trap: focus the close button
    const closeBtn = overlay.querySelector('[data-close-modal]');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
  }

  // Helper: close a modal
  function closeModal(overlay) {
    if (!overlay) return;
    overlay.classList.remove('active');
    // Only restore scroll if no other modals are open
    const anyOpen = document.querySelector('.photo-modal-overlay.active');
    if (!anyOpen && !lightbox.classList.contains('active')) {
      document.body.style.overflow = '';
    }
  }

  // Helper: open lightbox
  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => lightboxClose.focus(), 50);
  }

  // Helper: close lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    lightboxImg.src = '';
    const anyOpen = document.querySelector('.photo-modal-overlay.active');
    if (!anyOpen) document.body.style.overflow = '';
  }

  // Wire "View Photos" buttons
  document.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });

  // Wire close buttons inside modals
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const overlay = btn.closest('.photo-modal-overlay');
      closeModal(overlay);
    });
  });

  // Click overlay backdrop to close
  photoModalOverlays.forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  // Gallery items → open lightbox
  document.querySelectorAll('.gallery-item, .photo-lightbox-trigger').forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.dataset.src || item.querySelector('img')?.src || item.src;
      const alt = item.querySelector('img')?.alt || item.alt || '';
      if (src) openLightbox(src, alt);
    });
  });

  // Lightbox close button
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  // Click lightbox backdrop to close
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Keyboard: Escape closes modals / lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lightbox && lightbox.classList.contains('active')) {
      closeLightbox();
      return;
    }
    const openOverlay = document.querySelector('.photo-modal-overlay.active');
    if (openOverlay) closeModal(openOverlay);
  });

  /* ---- 3D Tilt Effect & Spotlight for Glass Cards ---- */
  const tiltCards = document.querySelectorAll('.project-card, .cert-card, .edu-card, .info-card, .testimonial-card, .contact-card, .org-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768 || prefersReducedMotion) return; // Disable on mobile and for reduced motion
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      card.style.transition = 'none';
      
      // Update spotlight coordinates
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform var(--transition), box-shadow var(--transition), border-color var(--transition)';
    });
  });

})();

/* ---- Enhanced Image Protection (Right-Click, Drag & Save-as Shortcuts) ---- */
document.addEventListener('contextmenu', function(e) {
  if (
    e.target.tagName === 'IMG' ||
    e.target.tagName === 'VIDEO' ||
    e.target.closest('img, video, .gallery-item, .gallery-card, .photo-modal, .photo-lightbox, .hero-slide, .avatar-wrapper, .cert-card, .project-card')
  ) {
    e.preventDefault();
  }
});

// Prevent dragging images to desktop or new tab
document.addEventListener('dragstart', function(e) {
  if (
    e.target.tagName === 'IMG' ||
    e.target.closest('img, video, .gallery-item, .gallery-card, .hero-slide, .photo-lightbox')
  ) {
    e.preventDefault();
  }
});

// Intercept Ctrl+S / Cmd+S save shortcuts to prevent dumping page assets
document.addEventListener('keydown', function(e) {
  if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
    e.preventDefault();
  }
});

/* ---- Hero Background Slider ---- */
const heroSlides = document.querySelectorAll('.hero-slide');
let currentSlideIndex = 0;

if (heroSlides.length > 0 && !prefersReducedMotion) {
  setInterval(() => {
    heroSlides[currentSlideIndex].classList.remove('active');
    currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
    heroSlides[currentSlideIndex].classList.add('active');
  }, 5000);
}

/* ========================================================
   PAGE LENGTH & UX OPTIMIZATIONS (Tabs, Timeline, Gallery, Dock)
   ======================================================== */

/* ---- 1. Specialization Tabs (Spectrum & Lifecycle) ---- */
const specTabBtns = document.querySelectorAll('.spec-tab-btn');
const specTabPanels = document.querySelectorAll('.spec-tab-panel');

if (specTabBtns.length > 0) {
  specTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabTarget = btn.dataset.specTab;
      
      specTabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      specTabPanels.forEach((panel) => {
        panel.classList.remove('active');
      });

      if (tabTarget === 'products') {
        const p = document.getElementById('specTabProducts');
        if (p) p.classList.add('active');
      } else if (tabTarget === 'pipeline') {
        const p = document.getElementById('specTabPipeline');
        if (p) p.classList.add('active');
      }
    });
  });

  // Handle URL hash on load or hash change
  function checkSpecHash() {
    if (window.location.hash === '#lifecycle') {
      const pipelineBtn = document.querySelector('.spec-tab-btn[data-spec-tab="pipeline"]');
      if (pipelineBtn) pipelineBtn.click();
    } else if (window.location.hash === '#spectrum') {
      const productsBtn = document.querySelector('.spec-tab-btn[data-spec-tab="products"]');
      if (productsBtn) productsBtn.click();
    }
  }
  window.addEventListener('hashchange', checkSpecHash);
  checkSpecHash();
}

/* ---- 2. Collapsible Timeline (Earlier Internships) ---- */
const btnToggleTimeline = document.getElementById('btnToggleTimeline');
const timelineEarlier = document.getElementById('timelineEarlier');
const timelineToggleWrap = document.querySelector('.timeline-toggle-wrapper');

if (btnToggleTimeline && timelineEarlier) {
  btnToggleTimeline.addEventListener('click', () => {
    const isExpanded = btnToggleTimeline.getAttribute('aria-expanded') === 'true';

    if (!isExpanded) {
      timelineEarlier.style.display = 'flex';
      timelineEarlier.querySelectorAll('.timeline-item').forEach((item) => {
        item.classList.add('visible');
      });
      btnToggleTimeline.setAttribute('aria-expanded', 'true');
      if (timelineToggleWrap) timelineToggleWrap.classList.add('expanded');
      const titleEl = btnToggleTimeline.querySelector('.timeline-toggle-title');
      if (titleEl) titleEl.textContent = 'Show Fewer Earlier Roles';
    } else {
      timelineEarlier.style.display = 'none';
      btnToggleTimeline.setAttribute('aria-expanded', 'false');
      if (timelineToggleWrap) timelineToggleWrap.classList.remove('expanded');
      const titleEl = btnToggleTimeline.querySelector('.timeline-toggle-title');
      if (titleEl) titleEl.textContent = 'View Earlier Industrial Internships (3)';

      // Smooth scroll back up to timeline if user is far down
      const rect = btnToggleTimeline.getBoundingClientRect();
      if (rect.top < 100) {
        btnToggleTimeline.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      }
    }
  });
}

/* ---- 3. Gallery Bento Filter & Pagination ---- */
const galleryFilters = document.querySelectorAll('.gallery-filter-btn');
const galleryCards = document.querySelectorAll('.gallery-card[data-category]');
const galleryGrid = document.getElementById('galleryGrid');
const btnToggleGallery = document.getElementById('btnToggleGallery');
const galleryToggleWrap = document.getElementById('galleryToggleWrap');

let isGalleryExpanded = false;

function updateGalleryDisplay(activeFilter) {
  if (activeFilter === 'all') {
    if (galleryToggleWrap) galleryToggleWrap.style.display = 'flex';

    galleryCards.forEach((card) => {
      const isExtra = card.classList.contains('gallery-item-extra');
      if (!isGalleryExpanded && isExtra) {
        card.style.display = 'none';
      } else {
        card.style.display = 'block';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }
    });

    if (galleryGrid) {
      if (isGalleryExpanded) {
        galleryGrid.classList.add('expanded');
      } else {
        galleryGrid.classList.remove('expanded');
      }
    }

    if (btnToggleGallery) {
      const labelEl = btnToggleGallery.querySelector('.gallery-toggle-label');
      if (labelEl) {
        labelEl.textContent = isGalleryExpanded
          ? 'Show Fewer Highlights'
          : 'Show All 21 Photos & Moments';
      }
      if (isGalleryExpanded) {
        btnToggleGallery.classList.add('expanded');
        btnToggleGallery.setAttribute('aria-expanded', 'true');
      } else {
        btnToggleGallery.classList.remove('expanded');
        btnToggleGallery.setAttribute('aria-expanded', 'false');
      }
    }
  } else {
    // Category filter active: show all items matching category
    if (galleryToggleWrap) galleryToggleWrap.style.display = 'none';

    galleryCards.forEach((card) => {
      if (card.dataset.category === activeFilter) {
        card.style.display = 'block';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        requestAnimationFrame(() => {
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        });
      } else {
        card.style.display = 'none';
      }
    });
  }
}

if (galleryFilters.length > 0) {
  galleryFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryFilters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.galleryFilter || 'all';
      updateGalleryDisplay(filter);
    });
  });
}

if (btnToggleGallery) {
  btnToggleGallery.addEventListener('click', () => {
    isGalleryExpanded = !isGalleryExpanded;
    updateGalleryDisplay('all');

    if (!isGalleryExpanded) {
      const secHeader = document.querySelector('.gallery-section .section-header');
      if (secHeader) {
        secHeader.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  });
}

// Initial gallery setup (show top 8, hide extra)
updateGalleryDisplay('all');

/* ---- Helper: expand a collapsed section containing an anchor target ---- */
function ensureSectionExpanded(target) {
  if (!target) return;
  const section = target.closest('main > section.section, body > section.section');
  const disclosure = section && section.querySelector('.section-disclosure');
  if (disclosure && disclosure.getAttribute('aria-expanded') !== 'true') {
    disclosure.click();
  }
}

/* ---- 4. Floating Quick-Dock Bar ---- */
const quickDock = document.getElementById('quickDock');
const dockButtons = document.querySelectorAll('.quick-dock-btn');
const dockSections = [
  { id: 'projects', el: document.getElementById('projects') },
  { id: 'about', el: document.getElementById('about') },
  { id: 'spectrum', el: document.getElementById('spectrum') },
  { id: 'experience', el: document.getElementById('experience') },
  { id: 'skills', el: document.getElementById('skills') },
  { id: 'gallery', el: document.getElementById('gallery') },
  { id: 'contact', el: document.getElementById('contact') }
];

function updateQuickDock() {
  if (!quickDock) return;

  // Show dock after scrolling past hero (400px)
  if (window.scrollY > 400) {
    quickDock.classList.add('visible');
  } else {
    quickDock.classList.remove('visible');
  }

  // Active section indicator
  let currentSecId = '';
  const scrollPos = window.scrollY + window.innerHeight * 0.4;

  dockSections.forEach(({ id, el }) => {
    if (el) {
      const top = el.offsetTop;
      const height = el.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSecId = id;
      }
    }
  });

  dockButtons.forEach((btn) => {
    if (btn.dataset.dock === currentSecId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Quick dock click handling
dockButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const targetId = btn.getAttribute('href');
    if (targetId && targetId.startsWith('#')) {
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        ensureSectionExpanded(targetEl);
        // If clicking on Products (#spectrum), ensure the Products tab is active
        if (targetId === '#spectrum') {
          const productsTab = document.querySelector('.spec-tab-btn[data-spec-tab="products"]');
          if (productsTab) productsTab.click();
        }
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        history.pushState(null, '', targetId);
      }
    }
  });
});

window.addEventListener('scroll', updateQuickDock, { passive: true });
updateQuickDock();


/* ---- Compact portfolio layout: core sections open, secondary details on demand ---- */
(() => {
  const hero = document.getElementById('home');
  const projects = document.getElementById('projects');

  // Ensure strongest proof is directly after the hero if DOM order differs.
  if (hero && projects && hero.nextElementSibling !== projects) {
    hero.after(projects);
  }

  const defaultExpandedSections = new Set(['projects', 'about', 'spectrum', 'experience', 'contact']);
  const sections = Array.from(document.querySelectorAll('main > section.section, body > section.section'));

  sections.forEach((section) => {
    const header = section.querySelector('.section-header');
    if (!header) return;

    header.classList.add('section-header-collapsible');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'section-disclosure';
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = `
      <span class="section-disclosure-label">Show details</span>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="m6 9 6 6 6-6"></path>
      </svg>`;
    header.appendChild(button);

    const originalHidden = new Map();
    const setExpanded = (expanded) => {
      section.classList.toggle('section-collapsed', !expanded);
      let current = header;

      // Hide every sibling between the section and its heading. This keeps
      // background media and content out of the compact state without moving
      // or deleting any of the original page content.
      while (current && current !== section) {
        const parent = current.parentElement;
        if (!parent) break;

        Array.from(parent.children).forEach((sibling) => {
          if (sibling === current) return;
          if (!originalHidden.has(sibling)) {
            originalHidden.set(sibling, sibling.hidden);
          }
          sibling.hidden = !expanded || originalHidden.get(sibling);
        });
        current = parent;
      }

      button.setAttribute('aria-expanded', String(expanded));
      button.querySelector('.section-disclosure-label').textContent =
        expanded ? 'Hide details' : 'Show details';
    };

    // Keep core sections (Projects, About, Spectrum, Experience, Contact) visible;
    // keep heavier secondary sections collapsed on initial load.
    setExpanded(defaultExpandedSections.has(section.id));

    button.addEventListener('click', () => {
      setExpanded(button.getAttribute('aria-expanded') !== 'true');
    });
  });

  const expandHashTarget = () => {
    if (!window.location.hash) return;
    let target;
    try {
      target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    } catch {
      return;
    }
    ensureSectionExpanded(target);
  };

  // Navbar, quick-dock, and direct in-page links continue to work with
  // collapsed sections, including browser back/forward navigation.
  document.addEventListener('click', (event) => {
    const link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link) return;
    const targetId = link.getAttribute('href').slice(1);
    let target;
    try {
      target = document.getElementById(decodeURIComponent(targetId));
    } catch {
      return;
    }
    ensureSectionExpanded(target);
  });

  window.addEventListener('hashchange', expandHashTarget);
  expandHashTarget();
})();

