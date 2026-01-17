// Sticky Navbar
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        navbar.style.padding = '1rem 5%';
    } else {
        navbar.style.boxShadow = 'none';
        navbar.style.padding = '1.5rem 5%';
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Cart Interaction (Dummy)
const cartBtns = document.querySelectorAll('.btn-add');
const cartCount = document.querySelector('.cart-count');
let count = 0;

cartBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        count++;
        cartCount.textContent = count;
        
        // Button Animation
        const originalText = this.textContent;
        this.textContent = 'Added!';
        this.style.background = '#FEB800'; // Accent color
        this.style.color = '#1F1D2B';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
            this.style.color = '';
        }, 1500);

        // Cart Bump Animation
        const cartIcon = document.querySelector('.cart-icon');
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 200);
    });
});

// Scroll Reveal Animation (Simple intersection observer)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.pizza-card, .story-content, .hero-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    observer.observe(el);
});
