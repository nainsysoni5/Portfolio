/* ============================================
   Portfolio JavaScript
   Handles: Custom cursor, scroll animations, 
   navigation, form submission, mobile menu
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    /* ============================================
       Custom Cursor
       ============================================ */
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Immediate cursor movement
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });
        
        // Smooth follower movement
        const updateFollower = () => {
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            
            cursorFollower.style.left = followerX - 20 + 'px';
            cursorFollower.style.top = followerY - 20 + 'px';
            
            requestAnimationFrame(updateFollower);
        };
        updateFollower();
        
        // Cursor hover effects on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, .skill-tag, .project-card, .certificate-card, .timeline-content');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.background = 'rgba(108, 99, 255, 0.2)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'transparent';
            });
        });
    }
    
    /* ============================================
       Navbar Scroll Effect
       ============================================ */
    const navbar = document.querySelector('.navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 80) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    /* ============================================
       Smooth Scroll for Navigation Links
       ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const navHeight = navbar?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    /* ============================================
       Active Nav Link on Scroll
       ============================================ */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    const updateActiveNav = () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial check
    
    /* ============================================
       Scroll Reveal Animations
       Uses Intersection Observer API
       ============================================ */
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                entry.target.classList.remove('reveal-hidden');
                
                // Animate stats numbers when about section is revealed
                if (entry.target.closest('#about')) {
                    animateNumbers();
                }
                
                // Stop observing once revealed
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    // Observe all elements with .reveal class
    document.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('reveal-hidden');
        revealObserver.observe(el);
    });
    
    // Also observe skill categories, project cards, certificate cards, timeline items
    const animateElements = document.querySelectorAll(
        '.skill-category, .project-card, .certificate-card, .timeline-item, .contact-item'
    );
    
    animateElements.forEach((el, index) => {
        el.classList.add('reveal-hidden');
        el.style.transitionDelay = `${index * 0.1}s`;
        revealObserver.observe(el);
    });
    
    /* ============================================
       Number Counter Animation
       ============================================ */
    let numbersAnimated = false;
    
    function animateNumbers() {
        if (numbersAnimated) return;
        numbersAnimated = true;
        
        const numbers = document.querySelectorAll('.stat-number');
        
        numbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-count')) || 0;
            const duration = 2000;
            const startTime = performance.now();
            
            const updateNumber = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function (ease-out)
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(target * easeOut);
                
                num.textContent = current + '+';
                
                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    num.textContent = target + '+';
                }
            };
            
            requestAnimationFrame(updateNumber);
        });
    }
    
    /* ============================================
       Mobile Menu Toggle
       ============================================ */
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinksContainer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }
    
    /* ============================================
       Contact Form Submission
       ============================================ */
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = contactForm.querySelector('input[type="text"]')?.value || 'Guest';
            
            // Show success message
            alert(`Thank you, ${name}! Your message has been sent. I'll get back to you soon.`);
            
            // Reset form
            contactForm.reset();
        });
    }
    
    /* ============================================
       Project Card Tilt Effect (Subtle)
       ============================================ */
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    /* ============================================
       Page Load Animation
       Fade in body smoothly
       ============================================ */
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
    
    /* ============================================
       Scroll-based Parallax (Subtle)
       Hero section background
       ============================================ */
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroSection.style.backgroundPositionY = scrolled * 0.3 + 'px';
            }
        }, { passive: true });
    }
    
});

/* ============================================
   Ensure content visibility on load
   Fallback for any animation issues
   ============================================ */
window.addEventListener('load', () => {
    // Force reveal all content after a timeout
    setTimeout(() => {
        document.querySelectorAll('.reveal-hidden').forEach(el => {
            el.classList.add('reveal-visible');
            el.classList.remove('reveal-hidden');
        });
    }, 1500);
});

// Error handling - ensure content is visible
window.addEventListener('error', () => {
    // Remove all hiding classes on error
    document.querySelectorAll('[class*="reveal"]').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
});
