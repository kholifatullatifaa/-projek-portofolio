// ============================================
// 1. TYPING EFFECT
// ============================================
const words = ['Student', 'Web Developer', 'Designer'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedText = document.getElementById('typed-text');

function typeEffect() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    typedText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentWord.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 500;
  }

  setTimeout(typeEffect, typeSpeed);
}

typeEffect();

// ============================================
// 2. NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================================
// 3. ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ============================================
// 4. HAMBURGER MENU
// ============================================
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  });
});

// ============================================
// 5. SCROLL REVEAL ANIMATION
// ============================================
const revealElements = document.querySelectorAll(
  '.hero-text, .hero-image, .about-container, .skills-container, .project-card, .contact-wrapper'
);

function revealOnScroll() {
  revealElements.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}

// Set initial state
revealElements.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = 'all 0.8s ease';
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ============================================
// 6. PROGRESS CIRCLES ANIMATION
// ============================================
const circleItems = document.querySelectorAll('.circle-item');

function animateCircles() {
  circleItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const percent = item.getAttribute('data-percent');
    const circle = item.querySelector('.circle-progress');
    const circumference = 2 * Math.PI * 50; // r = 50
    const offset = circumference - (percent / 100) * circumference;

    if (rect.top < window.innerHeight - 100) {
      circle.style.strokeDashoffset = offset;
    }
  });
}

window.addEventListener('scroll', animateCircles);
window.addEventListener('load', animateCircles);

// ============================================
// 7. RECOUNT TEXT BUTTON
// ============================================
function revealText() {
  const extraText = document.getElementById('extraText');
  extraText.classList.toggle('show');
}

// ============================================
// 8. CONTACT FORM SUBMISSION
// ============================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get form values
  const formData = new FormData(contactForm);
  const inputs = contactForm.querySelectorAll('input, textarea');

  // Simple validation visual feedback
  let isValid = true;
  inputs.forEach((input) => {
    if (input.hasAttribute('required') && !input.value.trim()) {
      input.style.boxShadow = '0 0 0 2px #e74c3c';
      isValid = false;
    } else {
      input.style.boxShadow = '0 0 0 2px #2ecc71';
    }
  });

  if (isValid) {
    // Show success message
    const btn = contactForm.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#2ecc71';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      contactForm.reset();
      inputs.forEach((input) => {
        input.style.boxShadow = '';
      });
    }, 3000);
  }
});

// ============================================
// 9. SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});

// ============================================
// 10. PROJECT CARD HOVER TILT EFFECT
// ============================================
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});