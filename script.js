const header = document.querySelector('.site-header');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-links a');

function onScroll() {
  if (window.scrollY > 24) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

onScroll();
window.addEventListener('scroll', onScroll);

menuToggle.addEventListener('click', function () {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal elements once when they enter the viewport.
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: '0px 0px -30px 0px'
  }
);

document.querySelectorAll('.fade-in').forEach(function (element, index) {
  element.style.transitionDelay = Math.min(index * 45, 320) + 'ms';
  observer.observe(element);
});
