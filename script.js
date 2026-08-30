document.addEventListener("DOMContentLoaded", () => {
    // 1. Intersection Observer for Fade-Up Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up');
    animatedElements.forEach(el => observer.observe(el));


    // 2. Sticky Navigation Indicator & Active State
    const sections = document.querySelectorAll('.menu-section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const indicator = document.querySelector('.nav-indicator');
    
    function updateNavIndicator(activeLink) {
        if (!activeLink || !indicator) return;
        
        const isDesktop = window.innerWidth >= 1200;
        
        if (isDesktop) {
            // Vertical indicator
            indicator.style.width = '3px';
            indicator.style.height = `${activeLink.offsetHeight}px`;
            indicator.style.top = `${activeLink.offsetTop}px`;
            indicator.style.left = '0px';
        } else {
            // Horizontal indicator
            indicator.style.height = '3px';
            indicator.style.width = `${activeLink.offsetWidth}px`;
            indicator.style.left = `${activeLink.offsetLeft}px`;
            indicator.style.top = 'auto';
        }
    }

    function onScroll() {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSectionId) {
                link.classList.add('active');
                updateNavIndicator(link);
            }
        });
        
        // If at the very top, set active to first item
        if (window.scrollY < window.innerHeight / 2) {
             navLinks.forEach(l => l.classList.remove('active'));
             const firstLink = navLinks[0];
             if(firstLink) {
                 firstLink.classList.add('active');
                 updateNavIndicator(firstLink);
             }
        }
    }

    // Initialize indicator position
    setTimeout(() => {
        const activeLink = document.querySelector('.nav-links a.active') || navLinks[0];
        if (activeLink) {
            activeLink.classList.add('active');
            updateNavIndicator(activeLink);
        }
    }, 100);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-links a.active');
        if (activeLink) updateNavIndicator(activeLink);
    });

    // 3. Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});
