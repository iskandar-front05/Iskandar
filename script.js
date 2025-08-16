// Simplified and more compatible JavaScript
(function() {
    'use strict';
    
    // Wait for DOM to be ready
    function ready(fn) {
        if (document.readyState !== 'loading') {
            fn();
        } else {
            document.addEventListener('DOMContentLoaded', fn);
        }
    }
    
    ready(function() {
        // Get DOM elements safely
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const themeToggle = document.getElementById('theme-toggle');
        const contactForm = document.getElementById('contact-form');
        const viewWorkBtn = document.getElementById('view-work-btn');
        const contactBtn = document.getElementById('contact-btn');
        const navLinks = document.querySelectorAll('.nav-link');
        const projectCards = document.querySelectorAll('.project-card');
        
        // Mobile Navigation Toggle
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                
                // Animate hamburger
                const spans = hamburger.querySelectorAll('span');
                if (navMenu.classList.contains('active')) {
                    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        }
        
        // Close mobile menu when clicking on a link
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
                if (hamburger) {
                    const spans = hamburger.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
        
        // Theme Toggle
        let isDarkMode = localStorage.getItem('darkMode') === 'true';
        
        function updateTheme() {
            const body = document.body;
            if (isDarkMode) {
                body.classList.add('dark-theme');
                if (themeToggle) themeToggle.textContent = '☀️';
                localStorage.setItem('darkMode', 'true');
            } else {
                body.classList.remove('dark-theme');
                if (themeToggle) themeToggle.textContent = '🌙';
                localStorage.setItem('darkMode', 'false');
            }
        }
        
        // Initialize theme
        updateTheme();
        
        if (themeToggle) {
            themeToggle.addEventListener('click', function() {
                isDarkMode = !isDarkMode;
                updateTheme();
            });
        }
        
        // Smooth Scrolling for Navigation Links
        navLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = 80; // Fixed height instead of calculating
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Hero Button Actions
        if (viewWorkBtn) {
            viewWorkBtn.addEventListener('click', function() {
                const projectsSection = document.getElementById('projects');
                if (projectsSection) {
                    const headerHeight = 80;
                    const targetPosition = projectsSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
        
        if (contactBtn) {
            contactBtn.addEventListener('click', function() {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    const headerHeight = 80;
                    const targetPosition = contactSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
        
        // Project Cards Interactions
        projectCards.forEach(function(card) {
            card.addEventListener('click', function() {
                alert('Project details: ' + card.querySelector('h3').textContent);
            });
            
            card.addEventListener('mouseenter', function() {
                card.style.transform = 'translateY(-10px)';
            });
            
            card.addEventListener('mouseleave', function() {
                card.style.transform = 'translateY(0)';
            });
        });
        
        // Contact Form
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(function() {
                    alert('Message sent successfully! I\'ll get back to you soon.');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });
        }
        
        // Header background change on scroll
        window.addEventListener('scroll', function() {
            const header = document.querySelector('.header');
            if (header) {
                if (window.pageYOffset > 100) {
                    header.style.background = isDarkMode ? 
                        'rgba(15, 23, 42, 0.98)' : 
                        'rgba(255, 255, 255, 0.98)';
                } else {
                    header.style.background = isDarkMode ? 
                        'rgba(15, 23, 42, 0.95)' : 
                        'rgba(255, 255, 255, 0.95)';
                }
            }
        });
        
        console.log('✅ Website loaded successfully!');
    });
})();
