// Shrink navbar on scroll + show back-to-top
const navbar = document.getElementById('mainNav');
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    toTop.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    toTop.classList.remove('show');
  }
});

// Back to top
toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Close mobile menu after clicking a link
document.querySelectorAll('#navItems .nav-link, #navItems .btn').forEach(link => {
  link.addEventListener('click', () => {
    const collapse = document.getElementById('navItems');
    if (collapse.classList.contains('show')) {
      new bootstrap.Collapse(collapse).hide();
    }
  });
});

// Scroll reveal animation
const revealEls = document.querySelectorAll('.section-title, .menu-card, .stat, .gallery-img, .section-label');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// Reservation form
const form = document.getElementById('reserveForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  const name = document.getElementById('name').value.trim();
  msg.textContent = `Thank you, ${name}! Your table request has been received. We'll confirm by email shortly.`;
  msg.classList.remove('d-none');
  form.reset();
  form.classList.remove('was-validated');
  setTimeout(() => msg.classList.add('d-none'), 6000);
});
