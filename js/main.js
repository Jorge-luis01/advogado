document.addEventListener('DOMContentLoaded', () => {
    // Menu Mobile
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const header = document.getElementById('header');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        if (hamburger.classList.contains('active')) {
            header.style.backgroundColor = 'var(--white)';
            document.querySelectorAll('.bar').forEach(b => b.style.backgroundColor = 'var(--primary-color)');
            document.querySelector('.logo').style.color = 'var(--primary-color)';
        } else if (window.scrollY === 0) {
            header.style.backgroundColor = 'transparent';
            document.querySelectorAll('.bar').forEach(b => b.style.backgroundColor = 'var(--white)');
            document.querySelector('.logo').style.color = 'var(--white)';
        }
    });

    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
            if(!hamburger.classList.contains('active')) {
                document.querySelectorAll('.bar').forEach(b => b.style.backgroundColor = 'var(--white)');
            }
        }
    });

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // observer.unobserve(entry.target); // Descomente para animar apenas uma vez
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up, .fade-left, .fade-right, .zoom-in').forEach((el) => {
        observer.observe(el);
    });

    // Depoimentos Slider Automático
    const wrapper = document.getElementById('slider-wrapper');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    const totalSlides = dots.length;

    function goToSlide(index) {
        wrapper.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        currentIndex = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });

    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        goToSlide(currentIndex);
    }, 5000);

    // Efeito Ripple nos botões
    const buttons = document.querySelectorAll('.ripple');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;
            
            let ripple = document.createElement('span');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});
