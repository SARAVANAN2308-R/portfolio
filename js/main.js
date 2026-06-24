/**
 * ============================================================
 *  MAIN.JS — Portfolio Orchestrator
 * ============================================================
 */

let chatbot; // Make it globally accessible for quick reply buttons

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Renderer and render all components
  const renderer = new PortfolioRenderer(portfolioData);
  renderer.renderAll();

  // 2. Initialize Particles
  const particles = new ParticleSystem('particle-canvas');

  // 3. Initialize Chatbot
  chatbot = new PortfolioChatbot(portfolioData);
  window.chatbot = chatbot; // Bind to window so inline onclick works

  // 4. Dark / Light Theme System
  initThemeSystem();

  // 5. Scroll Spy & Navbar Shadow Toggle
  initScrollSpy();

  // 6. Mobile Menu System
  initMobileMenu();

  // 7. Scroll Reveal & Skill Progress Trigger
  initScrollReveal();
});

/**
 * ── Theme Toggle System ──────────────────────────────────────
 */
function initThemeSystem() {
  const toggleBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  // Set initial theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  toggleBtn?.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;
  
  if (theme === 'light') {
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
    toggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
  } else {
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    `;
    toggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
  }
}

/**
 * ── Scroll Spy and Header Behavior ───────────────────────────
 */
function initScrollSpy() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // Navbar class change
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Active link selection
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        currentSection = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * ── Mobile Toggle Menu ────────────────────────────────────────
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinksList = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-links a');

  menuToggle?.addEventListener('click', () => {
    navLinksList?.classList.toggle('active');
    
    // Animate hamburger to close symbol
    const active = navLinksList?.classList.contains('active');
    menuToggle.innerHTML = active 
      ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinksList?.classList.remove('active');
      menuToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });
  });
}

/**
 * ── Scroll Reveal & Skill Progress ────────────────────────────
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(r => revealObserver.observe(r));

  // Skill Bar filler observer
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = `${width}%`;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.1 });

  skillBars.forEach(bar => skillObserver.observe(bar));
}

/**
 * ── Contact Form Handling ────────────────────────────────────
 */
function handleContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contactName')?.value;
  const email = document.getElementById('contactEmail')?.value;
  const subject = document.getElementById('contactSubject')?.value;
  const message = document.getElementById('contactMessage')?.value;

  // Since we are setting up a client-only static deployment initially:
  // Show a gorgeous confirmation dialog or toast
  showToast(`Thank you, ${name}! Your message has been simulated. I will connect with you via email shortly!`, 'success');

  // Reset form
  document.getElementById('contactForm')?.reset();
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;
  
  // Basic styles for toast if not in CSS
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '2rem',
    left: '2rem',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--accent-cyan)',
    boxShadow: 'var(--shadow-glow)',
    color: 'var(--text-primary)',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    zIndex: '100000',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    maxWidth: '380px',
    animation: 'slideUp 0.3s ease forwards'
  });

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 6000);
}

// Add CSS keyframe dynamically for slideUp
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
`;
document.head.appendChild(styleSheet);
window.handleContactForm = handleContactForm;
