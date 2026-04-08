document.addEventListener('DOMContentLoaded', () => {
            
    // 1. PRELOADER
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 500); // Small delay to show smooth animation
    });

    // 2. THEME TOGGLE (Dark/Light Mode)
    const themeToggleBtn = document.getElementById('themeToggle');
    const icon = themeToggleBtn.querySelector('i');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('nova-theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        icon.classList.replace('ph-sun', 'ph-moon');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        
        if (isLight) {
            icon.classList.replace('ph-sun', 'ph-moon');
            localStorage.setItem('nova-theme', 'light');
        } else {
            icon.classList.replace('ph-moon', 'ph-sun');
            localStorage.setItem('nova-theme', 'dark');
        }
    });

    // 3. STICKY NAVBAR SCROLL EFFECT
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-glass)';
            header.style.padding = '5px 0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = '0';
        }
    });

    // 4. MOBILE MENU TOGGLE
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('nav');
    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        const i = mobileMenuBtn.querySelector('i');
        if (nav.classList.contains('active')) {
            i.classList.replace('ph-list', 'ph-x');
        } else {
            i.classList.replace('ph-x', 'ph-list');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.replace('ph-x', 'ph-list');
        });
    });

    // 5. INTERACTIVE FEATURE CARDS (Mouse Hover Gradient Effect)
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 6. PRICING TOGGLE (Monthly/Yearly)
    const pricingToggleBtn = document.getElementById('pricingToggleBtn');
    const priceVals = document.querySelectorAll('.price-val');
    const monthlyLabel = document.getElementById('monthlyLabel');
    const yearlyLabel = document.getElementById('yearlyLabel');

    pricingToggleBtn.addEventListener('change', (e) => {
        const isYearly = e.target.checked;
        
        if(isYearly) {
            monthlyLabel.classList.remove('active');
            yearlyLabel.classList.add('active');
        } else {
            monthlyLabel.classList.add('active');
            yearlyLabel.classList.remove('active');
        }

        priceVals.forEach(price => {
            // Smooth counter effect
            const targetVal = isYearly ? price.getAttribute('data-yearly') : price.getAttribute('data-monthly');
            animateValue(price, parseInt(price.innerText), parseInt(targetVal), 300);
        });
    });

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // 7. TESTIMONIAL SLIDER LOGIC
    const slider = document.getElementById('testiSlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let slideIndex = 0;
    const cardWidth = 424; // min-width 400 + 24 gap
    
    function updateSliderPosition() {
        // Determine max slides based on window width to prevent empty spaces
        const visibleCards = Math.floor(slider.parentElement.offsetWidth / cardWidth) || 1;
        const maxIndex = slider.children.length - visibleCards;
        
        if (slideIndex > maxIndex) slideIndex = maxIndex;
        if (slideIndex < 0) slideIndex = 0;
        
        slider.style.transform = `translateX(-${slideIndex * cardWidth}px)`;
    }

    nextBtn.addEventListener('click', () => {
        slideIndex++;
        updateSliderPosition();
    });

    prevBtn.addEventListener('click', () => {
        slideIndex--;
        updateSliderPosition();
    });

    window.addEventListener('resize', updateSliderPosition);

    // 8. SCROLL REVEAL ANIMATION (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Hanya animasi sekali
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 9. FORM VALIDATION
    const form = document.getElementById('novaContactForm');
    const formStatus = document.getElementById('formStatus');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const name = document.getElementById('name').value;
        const message = document.getElementById('message').value;

        // Basic simple JS validation
        if (name.length < 2) {
            showFormStatus('Nama terlalu pendek.', 'error');
            return;
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            showFormStatus('Format email tidak valid.', 'error');
            return;
        }

        if (message.length < 10) {
            showFormStatus('Pesan terlalu singkat.', 'error');
            return;
        }

        // Simulate API call
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerHTML = '<i class="ph ph-spinner-gap" style="animation: spin 1s linear infinite;"></i> Mengirim...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            form.reset();
            showFormStatus('Pesan berhasil terkirim! Tim kami akan segera menghubungi Anda.', 'success');
        }, 1500);
    });

    function showFormStatus(msg, type) {
        formStatus.innerText = msg;
        formStatus.className = `form-status ${type}`;
        
        // Remove message after 5 seconds
        if(type === 'success'){
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }
    }
});