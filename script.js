/* ==========================================
   AFFENCE CHESS ACADEMY - INTERACTIVE SCRIPT
   ========================================== */

// ==========================================
// NAVIGATION & HAMBURGER MENU
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // ==========================================
    // CHESS BOARD GENERATION
    // ==========================================
    
    const chessboard = document.getElementById('chessboard');
    
    if (chessboard) {
        // Chess starting position (standard board setup)
        const pieces = [
            // Row 0 (White back rank)
            '♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖',
            // Row 1 (White pawns)
            '♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙',
            // Rows 2-5 (Empty squares)
            '', '', '', '', '', '', '', '',
            '', '', '', '', '', '', '', '',
            '', '', '', '', '', '', '', '',
            '', '', '', '', '', '', '', '',
            // Row 6 (Black pawns)
            '♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟',
            // Row 7 (Black back rank)
            '♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'
        ];
        
        // Clear existing content
        chessboard.innerHTML = '';
        
        // Create 64 squares with pieces
        for (let i = 0; i < 64; i++) {
            const row = Math.floor(i / 8);
            const col = i % 8;
            const square = document.createElement('div');
            square.className = 'chess-square';
            
            // Alternate colors for checkerboard pattern
            if ((row + col) % 2 === 0) {
                square.classList.add('white');
            } else {
                square.classList.add('green');
            }
            
            // Place piece if exists
            if (pieces[i]) {
                const piece = document.createElement('span');
                piece.className = 'chess-piece';
                piece.textContent = pieces[i];
                piece.style.animationDelay = `${(i % 8) * 0.1}s`;
                square.appendChild(piece);
            }
            
            chessboard.appendChild(square);
        }
    }

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// ==========================================
// SMOOTH SCROLLING & ACTIVE NAV HIGHLIGHT
// ==========================================

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `${entry.target.dataset.animation || 'fadeIn'} 0.8s ease forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.course-card, .coach-card, .testimonial-card, .stat-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// ==========================================
// COURSE CARD INTERACTIONS
// ==========================================

const enrollButtons = document.querySelectorAll('.enroll-btn');

enrollButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        // Show enrollment modal
        const courseName = this.parentElement.querySelector('h3').textContent;
        showEnrollmentModal(courseName);
    });
});

function showEnrollmentModal(courseName) {
    alert(`Great choice! You've selected: ${courseName}\n\nPlease fill out the contact form below to complete your enrollment.`);
    
    // Scroll to contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Focus on first input
        const firstInput = contactForm.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 500);
        }
    }
}

// ==========================================
// CTA BUTTON INTERACTIONS
// ==========================================

const ctaButtons = document.querySelectorAll('.cta-button, .cta-button-large');

ctaButtons.forEach(button => {
    button.addEventListener('mouseover', function() {
        this.style.transform = 'translateY(-3px)';
    });

    button.addEventListener('mouseout', function() {
        this.style.transform = 'translateY(0)';
    });

    button.addEventListener('click', function(e) {
        e.preventDefault();
        const coursesSection = document.querySelector('#courses');
        if (coursesSection) {
            coursesSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==========================================
// CONTACT FORM HANDLING
// ==========================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: this.querySelector('input[type="text"]').value,
            email: this.querySelector('input[type="email"]').value,
            phone: this.querySelector('input[type="tel"]').value,
            course: this.querySelector('select').value,
            message: this.querySelector('textarea').value
        };

        // Validate form
        if (!formData.name || !formData.email || !formData.course || !formData.message) {
            showNotification('Please fill in all required fields!', 'error');
            return;
        }

        // Validate email
        if (!isValidEmail(formData.email)) {
            showNotification('Please enter a valid email address!', 'error');
            return;
        }

        // Show success message
        showNotification('Thank you! Your inquiry has been sent successfully. We will contact you soon!', 'success');

        // Log form data (in real application, would send to server)
        console.log('Form submitted with data:', formData);

        // Reset form
        this.reset();

        // Simulate form submission
        setTimeout(() => {
            this.reset();
        }, 100);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInFromTop 0.5s ease;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutToTop 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// ==========================================
// STATISTICS COUNTER ANIMATION
// ==========================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

const statObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            const numbers = entry.target.querySelectorAll('.stat-number');
            numbers.forEach(num => {
                const target = parseInt(num.textContent);
                animateCounter(num, target);
            });
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statObserver.observe(statsSection);
}

// ==========================================
// PARALLAX SCROLLING EFFECT
// ==========================================

window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// ==========================================
// MOUSE MOVE EFFECT ON COURSE CARDS
// ==========================================

const courseCards = document.querySelectorAll('.course-card');

courseCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate rotation based on mouse position
        const rotateX = (y - rect.height / 2) * 0.01;
        const rotateY = (x - rect.width / 2) * -0.01;

        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// ==========================================
// ADD ANIMATION KEYFRAMES DYNAMICALLY
// ==========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInFromTop {
        from {
            transform: translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideOutToTop {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(-20px);
            opacity: 0;
        }
    }

    .enroll-btn:active {
        transform: scale(0.98);
    }
`;
document.head.appendChild(style);

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #1a6e3d, #2ecc71);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
    font-weight: bold;
`;

document.body.appendChild(scrollTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseover', function() {
    this.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseout', function() {
    this.style.transform = 'scale(1)';
});

// ==========================================
// LAZY LOADING SIMULATION
// ==========================================

function lazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    
    images.forEach(img => {
        if (img.getBoundingClientRect().top < window.innerHeight) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    });
}

window.addEventListener('scroll', lazyLoad);
window.addEventListener('load', lazyLoad);

// ==========================================
// FORM INPUT FOCUS EFFECTS
// ==========================================

const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#1a6e3d';
        this.style.boxShadow = '0 0 10px rgba(30, 110, 61, 0.3)';
    });

    input.addEventListener('blur', function() {
        this.style.borderColor = '#2ecc71';
        this.style.boxShadow = 'none';
    });
});

// ==========================================
// INITIALIZE ON PAGE LOAD
// ==========================================

window.addEventListener('load', function() {
    // Add fade-in animation to body
    document.body.style.animation = 'fadeIn 0.5s ease';

    // Log initialization
    console.log('Affence Chess Academy website loaded successfully!');
});

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + / to show shortcuts
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        alert(`
Keyboard Shortcuts:
Home: Go to top
End: Go to bottom
H: Scroll to home section
A: Scroll to about section
C: Scroll to courses
K: Scroll to coaches
T: Scroll to testimonials
X: Scroll to contact
        `);
    }

    // Custom navigation shortcuts
    const shortcuts = {
        'h': '#home',
        'a': '#about',
        'c': '#courses',
        'k': '#coaches',
        't': '#testimonials',
        'x': '#contact'
    };

    if (shortcuts[e.key]) {
        const element = document.querySelector(shortcuts[e.key]);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ==========================================
// PERFORMANCE MONITORING
// ==========================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    });
}

console.log('All interactive features loaded successfully!');
