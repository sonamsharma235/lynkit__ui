document.addEventListener('DOMContentLoaded', function() {
    // Carousel functionality
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    let currentSlide = 0;
    let slideInterval;

    // Initialize carousel
    function initCarousel() {
        // Show first slide
        showSlide(currentSlide);
        
        // Start auto slide
        startAutoSlide();
        
        // Add event listeners
        prevBtn.addEventListener('click', showPrevSlide);
        nextBtn.addEventListener('click', showNextSlide);
        
        // Add event listeners to dots
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                showSlide(slideIndex);
                resetAutoSlide();
            });
        });
        
        // Pause auto slide on hover
        const carouselContainer = document.querySelector('.carousel-container');
        carouselContainer.addEventListener('mouseenter', pauseAutoSlide);
        carouselContainer.addEventListener('mouseleave', startAutoSlide);
    }
    
    // Show specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current slide and activate dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Show next slide
    function showNextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
        resetAutoSlide();
    }
    
    // Show previous slide
    function showPrevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
        resetAutoSlide();
    }
    
    // Start auto slide
    function startAutoSlide() {
        slideInterval = setInterval(showNextSlide, 5000); // Change slide every 5 seconds
    }
    
    // Pause auto slide
    function pauseAutoSlide() {
        clearInterval(slideInterval);
    }
    
    // Reset auto slide timer
    function resetAutoSlide() {
        pauseAutoSlide();
        startAutoSlide();
    }
    
    // Video handling
    const bgVideo = document.getElementById('bgVideo');
    
    // Ensure video plays automatically
    function initVideo() {
        if (bgVideo) {
            // Try to play video
            const playPromise = bgVideo.play();
            
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log("Video autoplay failed:", error);
                    // Fallback: Show static background
                    document.querySelector('.video-fallback').style.display = 'block';
                });
            }
            
            // Mute video for autoplay compliance
            bgVideo.muted = true;
        }
    }
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    function initMobileMenu() {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.main-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 992) {
                    mainNav.classList.remove('active');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }
    
    // Button event handlers
    function initButtons() {
        // Get Started button
        const getStartedBtn = document.querySelector('.header-actions .btn-primary');
        if (getStartedBtn) {
            getStartedBtn.addEventListener('click', function() {
                alert('This would navigate to the signup page.');
            });
        }
        
        // Login button
        const loginBtn = document.querySelector('.header-actions .btn-outline');
        if (loginBtn) {
            loginBtn.addEventListener('click', function() {
                alert('This would open the login modal/page.');
            });
        }
        
        // All CTA buttons in carousel
        const ctaButtons = document.querySelectorAll('.slide-actions .btn');
        ctaButtons.forEach(button => {
            button.addEventListener('click', function() {
                const buttonText = this.textContent.trim();
                alert(`This would perform action: ${buttonText}`);
            });
        });
    }
    
    // Animate stats on scroll
    function initStatsAnimation() {
        const statNumbers = document.querySelectorAll('.stat-number');
        const statsSection = document.querySelector('.stats-section');
        
        function animateStats() {
            const sectionPosition = statsSection.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (sectionPosition < screenPosition) {
                statNumbers.forEach(stat => {
                    const targetValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
                    const suffix = stat.textContent.replace(/[0-9]/g, '');
                    let currentValue = 0;
                    const increment = targetValue / 60; // Animate over 1 second (60 frames)
                    
                    const timer = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= targetValue) {
                            currentValue = targetValue;
                            clearInterval(timer);
                        }
                        stat.textContent = Math.floor(currentValue).toLocaleString() + suffix;
                    }, 16);
                });
                
                // Remove event listener after animation
                window.removeEventListener('scroll', animateStats);
            }
        }
        
        window.addEventListener('scroll', animateStats);
        // Initial check in case stats are already visible
        animateStats();
    }
    
    // Initialize everything
    initCarousel();
    initVideo();
    initMobileMenu();
    initButtons();
    initStatsAnimation();
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            mainNav.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        }
    });
    
    // Instructions for logo replacement
    console.log("To use your actual Lynkit logo:");
    console.log("1. Replace the placeholder image URL in both HTML files");
    console.log("2. Update the 'src' attribute of the logo-image to point to your actual logo file");
    console.log("3. Remove the 'filter' CSS property from .logo-image if your logo already has the correct colors");
});