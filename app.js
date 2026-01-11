document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('cta-button');
    const themeToggle = document.createElement('button');
    themeToggle.classList.add('theme-toggle');
    themeToggle.setAttribute('aria-label', 'Toggle dark mode');
    themeToggle.innerHTML = '<span class="icon">☀️</span>';  
    document.body.appendChild(themeToggle);

    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.querySelector('.sidebar');
    const faqItems = document.querySelectorAll('.faq-item h3');
    const teamGrid = document.querySelector('.team-grid');

    // Initialize theme based on system preference or saved preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    document.body.dataset.theme = initialTheme;
    // Switched: sun in dark mode, moon in light mode
    themeToggle.innerHTML = initialTheme === 'dark' ? '<span class="icon">☀️</span>' : '<span class="icon">🌙</span>';

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.dataset.theme;
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.dataset.theme = newTheme;
        // Switched: sun in dark mode, moon in light mode
        themeToggle.innerHTML = newTheme === 'dark' ? '<span class="icon">☀️</span>' : '<span class="icon">🌙</span>';
        localStorage.setItem('theme', newTheme);
    });

    // Enroll Now button modal
    const enrollModal = document.getElementById('enroll-modal');
    const enrollModalOkButton = document.getElementById('enroll-modal-ok-button');

    if (ctaButton && enrollModal && enrollModalOkButton) {
        ctaButton.addEventListener('click', () => {
            enrollModal.classList.add('show');
        });

        enrollModalOkButton.addEventListener('click', () => {
            enrollModal.classList.remove('show');
        });

        // Close modal when clicking outside of it
        enrollModal.addEventListener('click', (e) => {
            if (e.target === enrollModal) {
                enrollModal.classList.remove('show');
            }
        });
    }

    // Get Started Today button modal
    const getStartedButton = document.getElementById('get-started-button');
    const modal = document.getElementById('custom-modal');
    const modalOkButton = document.getElementById('modal-ok-button');

    if (getStartedButton && modal && modalOkButton) {
        getStartedButton.addEventListener('click', () => {
            modal.classList.add('show');
        });

        modalOkButton.addEventListener('click', () => {
            modal.classList.remove('show');
        });

        // Close modal when clicking outside of it
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

    if (hamburger && sidebar) {
        hamburger.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        sidebar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
            });
        });
    }

    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
            const answer = item.nextElementSibling;
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });

    // Team Carousel Navigation with Circular Loop and Dots
    const teamCarousel = document.getElementById('team-carousel');
    const teamCarouselLeft = document.getElementById('team-carousel-left');
    const teamCarouselRight = document.getElementById('team-carousel-right');
    const carouselDots = document.getElementById('carousel-dots');

    if (teamCarousel && teamCarouselLeft && teamCarouselRight && carouselDots) {
        const teamMembers = teamCarousel.querySelectorAll('.team-member');
        const totalMembers = teamMembers.length;
        let currentIndex = 0;

        // Create dots
        const dots = [];
        for (let i = 0; i < totalMembers; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to team member ${i + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(i);
                resetAutoSlide();
            });
            carouselDots.appendChild(dot);
            dots.push(dot);
        }

        const getScrollAmount = () => {
            return teamCarousel.clientWidth;
        };

        const goToSlide = (index) => {
            currentIndex = index;
            const scrollAmount = getScrollAmount() * index;
            teamCarousel.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
            updateDots();
        };

        const updateDots = () => {
            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };

        // Circular navigation - go to next
        const goToNext = () => {
            currentIndex = (currentIndex + 1) % totalMembers;
            goToSlide(currentIndex);
        };

        // Circular navigation - go to previous
        const goToPrevious = () => {
            currentIndex = (currentIndex - 1 + totalMembers) % totalMembers;
            goToSlide(currentIndex);
        };

        teamCarouselLeft.addEventListener('click', () => {
            goToPrevious();
            resetAutoSlide();
        });
        teamCarouselRight.addEventListener('click', () => {
            goToNext();
            resetAutoSlide();
        });

        // Update current index based on scroll position
        const updateCurrentIndex = () => {
            const scrollLeft = teamCarousel.scrollLeft;
            const itemWidth = getScrollAmount();
            const newIndex = Math.round(scrollLeft / itemWidth);
            
            if (newIndex !== currentIndex && newIndex >= 0 && newIndex < totalMembers) {
                currentIndex = newIndex;
                updateDots();
            }
        };

        // Update on scroll
        teamCarousel.addEventListener('scroll', updateCurrentIndex);

        // Update on window resize
        window.addEventListener('resize', () => {
            goToSlide(currentIndex);
        });

        // Auto-slide functionality
        let autoSlideInterval;
        const autoSlideDelay = 3000; // 3 seconds between slides (1.5s transition + 1.5s pause)

        const startAutoSlide = () => {
            autoSlideInterval = setInterval(() => {
                goToNext();
            }, autoSlideDelay);
        };

        const stopAutoSlide = () => {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
            }
        };

        const resetAutoSlide = () => {
            stopAutoSlide();
            startAutoSlide();
        };

        // Pause auto-slide on hover
        const carouselWrapper = teamCarousel.closest('.team-carousel-wrapper');
        if (carouselWrapper) {
            carouselWrapper.addEventListener('mouseenter', stopAutoSlide);
            carouselWrapper.addEventListener('mouseleave', startAutoSlide);
        }


        // Start auto-slide
        startAutoSlide();
    }
});