// Email form submission handler
function handleSubmit(event) {
    event.preventDefault();
    const email = event.target.querySelector('.email-input').value;
    
    // Simple email validation
    if (email && email.includes('@')) {
        alert(`Thank you for your interest! We'll notify you at ${email} when we launch.`);
        event.target.reset();
    }
}

// Add subtle parallax effect to background
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    document.body.style.backgroundPosition = `${50 + moveX}% ${50 + moveY}%`;
});

// Scroll animation observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Observe brand description
    const brandDescription = document.querySelector('.brand-description');
    if (brandDescription) observer.observe(brandDescription);

    // Observe royal divider
    const royalDivider = document.querySelector('.royal-divider');
    if (royalDivider) observer.observe(royalDivider);

    // Observe feature items with staggered delay
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(item);
    });

    // Observe contact section (email signup + social)
    const contactSection = document.querySelector('.contact-section');
    if (contactSection) observer.observe(contactSection);

    // Email form submission
    const emailForm = document.getElementById('emailForm');
    if (emailForm) {
        emailForm.addEventListener('submit', handleSubmit);
    }

    // Scroll indicator click handler
    const scrollIndicator = document.getElementById('scrollIndicator');
    const mainContent = document.getElementById('mainContent');
    
    if (scrollIndicator && mainContent) {
        scrollIndicator.addEventListener('click', () => {
            // Smooth scroll to main content
            mainContent.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            
            // Hide the scroll indicator
            scrollIndicator.classList.add('hidden');
        });
    }

    // Show/hide scroll indicator based on scroll position
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            if (scrollIndicator) {
                // Show indicator when near top (within first 100px), hide when scrolled down
                if (window.scrollY < 100) {
                    scrollIndicator.classList.remove('hidden');
                } else {
                    scrollIndicator.classList.add('hidden');
                }
            }
        }, 50);
    });
});