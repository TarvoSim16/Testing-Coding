document.addEventListener('DOMContentLoaded', () => {
  // ===== Mobile Nav Toggle =====
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  // Close nav on link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  // ===== Navbar Scroll Shadow =====
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== Active Nav Link (IntersectionObserver) =====
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => {
          item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(section => observer.observe(section));

  // ===== Plan Card Expand/Collapse =====
  document.querySelectorAll('.plan-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const details = btn.closest('.plan-card').querySelector('.plan-details');
      const isOpen = details.classList.toggle('open');
      btn.textContent = isOpen ? 'Show Less' : 'Learn More';
    });
  });

  // ===== Testimonial Carousel =====
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  let currentSlide = 0;
  let autoPlay;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function startAutoPlay() {
    autoPlay = setInterval(() => showSlide(currentSlide + 1), 5000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlay);
  }

  if (slides.length > 0) {
    prevBtn.addEventListener('click', () => { stopAutoPlay(); showSlide(currentSlide - 1); startAutoPlay(); });
    nextBtn.addEventListener('click', () => { stopAutoPlay(); showSlide(currentSlide + 1); startAutoPlay(); });
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { stopAutoPlay(); showSlide(i); startAutoPlay(); });
    });

    const wrapper = document.querySelector('.testimonials-wrapper');
    wrapper.addEventListener('mouseenter', stopAutoPlay);
    wrapper.addEventListener('mouseleave', startAutoPlay);

    startAutoPlay();
  }

  // ===== Contact Form =====
  const form = document.getElementById('contact-form');
  const formSuccess = document.querySelector('.form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      form.style.display = 'none';
      formSuccess.classList.add('show');
    });
  }
});
