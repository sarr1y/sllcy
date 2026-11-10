// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('py-1', 'shadow-xl', 'bg-dark-bg/95');
    navbar.classList.remove('bg-dark-bg/80');
  } else {
    navbar.classList.remove('py-1', 'shadow-xl', 'bg-dark-bg/95');
    navbar.classList.add('bg-dark-bg/80');
  }
});

// Project Category Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Update active button state
    filterButtons.forEach(btn => {
      btn.classList.remove('bg-brand-600', 'text-white', 'active');
      btn.classList.add('bg-white/5', 'text-slate-300');
    });
    button.classList.add('bg-brand-600', 'text-white', 'active');
    button.classList.remove('bg-white/5', 'text-slate-300');

    const filter = button.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Modal Logic
const demoModal = document.getElementById('demo-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');

function openDemoModal(title, description) {
  if (modalTitle && modalDescription && demoModal) {
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    demoModal.classList.remove('hidden');
    // slight delay for animation
    setTimeout(() => {
      demoModal.classList.add('active');
    }, 10);
  }
}

function closeDemoModal() {
  if (demoModal) {
    demoModal.classList.remove('active');
    setTimeout(() => {
      demoModal.classList.add('hidden');
    }, 300);
  }
}

// Close modal on click outside
window.addEventListener('click', (e) => {
  if (e.target === demoModal) {
    closeDemoModal();
  }
});

// Toast Notification
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  if (toast && toastText) {
    toastText.textContent = message;
    toast.classList.add('active');
    setTimeout(() => {
      toast.classList.remove('active');
    }, 3500);
  }
}

// Copy to Clipboard Helper
function copyToClipboard(text, successMsg = 'Скопировано в буфер!') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg);
    }).catch(() => {
      prompt('Скопируйте вручную:', text);
    });
  } else {
    prompt('Скопируйте вручную:', text);
  }
}

// Scroll to Top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Contact Form Submission Handling
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const contact = document.getElementById('contact-input').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !contact || !message) {
      showToast('Пожалуйста, заполните все обязательные поля');
      return;
    }

    // Button loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Отправка заявки...</span>
    `;

    // Simulate sending to Telegram/Backend
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      contactForm.reset();
      showToast('Спасибо за заявку! Я свяжусь с вами в ближайшее время.');
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }, 1200);
  });
}
