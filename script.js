// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const faqItems = document.querySelectorAll('.faq-item');
const productOptions = document.querySelectorAll('input[name="product"]');
const totalPrice = document.getElementById('total-price');
const purchaseForm = document.getElementById('purchase-form');
const modal = document.getElementById('modal');
const modalClose = document.querySelector('.modal-close');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// FAQ Accordion
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        // Toggle current item
        item.classList.toggle('active');
    });
});

// Price Update
function formatPrice(price) {
    return price.toLocaleString('ko-KR') + '원';
}

productOptions.forEach(option => {
    option.addEventListener('change', () => {
        const price = parseInt(option.dataset.price);
        totalPrice.textContent = formatPrice(price);
    });
});

// Form Submission
purchaseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(purchaseForm);
    const data = {
        product: formData.get('product'),
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address')
    };

    // Validate required fields
    if (!data.name || !data.email || !data.phone) {
        alert('필수 항목을 모두 입력해주세요.');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('올바른 이메일 주소를 입력해주세요.');
        return;
    }

    // Check terms agreement
    const termsAgreed = document.getElementById('agree-terms').checked;
    if (!termsAgreed) {
        alert('이용약관에 동의해주세요.');
        return;
    }

    // Log data (in production, send to server)
    console.log('Purchase data:', data);

    // Show success modal
    openModal();

    // Reset form
    purchaseForm.reset();

    // Reset price display
    document.querySelector('input[value="set"]').checked = true;
    totalPrice.textContent = '30,000원';
});

// Modal Functions
function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to sections
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Product card click handler (navigate to purchase section)
document.querySelectorAll('.product-card .btn').forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        // Select the corresponding option
        const values = ['vol1', 'set', 'vol2'];
        const option = document.querySelector(`input[value="${values[index]}"]`);
        if (option) {
            option.checked = true;
            const price = parseInt(option.dataset.price);
            totalPrice.textContent = formatPrice(price);
        }

        // Scroll to purchase section
        const purchaseSection = document.getElementById('purchase');
        const headerOffset = 80;
        const elementPosition = purchaseSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});
