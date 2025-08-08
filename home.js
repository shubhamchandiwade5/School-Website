// Toggle the mobile navigation menu
function toggleMenu() {
    const navLinks = document.getElementById('nav-links');
    navLinks.classList.toggle('show');
}

// Smooth scroll for all nav links and the testimonial slider
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    // Auto-close menu on mobile
                    const mobileMenu = document.getElementById('nav-links');
                    if (mobileMenu.classList.contains('show')) {
                        mobileMenu.classList.remove('show');
                    }
                }
            }
        });
    });

    // Automatic testimonial slider
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    let currentIndex = 0;

    function showNextTestimonial() {
        testimonialCards.forEach(card => card.classList.remove('active'));
        currentIndex = (currentIndex + 1) % testimonialCards.length;
        testimonialCards[currentIndex].classList.add('active');
    }

    // Show the first testimonial on page load
    if (testimonialCards.length > 0) {
        testimonialCards[0].classList.add('active');
    }

    setInterval(showNextTestimonial, 3000); // Change testimonial every 3 seconds
});