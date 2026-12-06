document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MOBILE NAVIGATION TOGGLE
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
            });
        });
    }

    // ==========================================
    // 2. SCROLL SLIDE-IN ANIMATION OBSERVER
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 3. ANIMATED METRIC BARS & COUNTERS
    // ==========================================
    const metricsBox = document.getElementById('metrics-box');
    let metricsAnimated = false;

    if (metricsBox) {
        const metricsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !metricsAnimated) {
                    metricsAnimated = true;

                    // Animate progress bar widths
                    document.querySelectorAll('.progress-fill').forEach(bar => {
                        bar.style.width = bar.getAttribute('data-width');
                    });

                    // Animate number counters from 0% to target%
                    document.querySelectorAll('.metric-percent').forEach(counter => {
                        const target = parseInt(counter.getAttribute('data-target'), 10);
                        let current = 0;
                        const increment = Math.ceil(target / 40);

                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                counter.textContent = `${target}%`;
                                clearInterval(timer);
                            } else {
                                counter.textContent = `${current}%`;
                            }
                        }, 30);
                    });
                }
            });
        }, { threshold: 0.3 });

        metricsObserver.observe(metricsBox);
    }

    // ==========================================
    // 4. CONTACT FORM SUBMISSION
    // ==========================================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert(`Thank you, ${name}! Your message has been sent.`);
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }
});