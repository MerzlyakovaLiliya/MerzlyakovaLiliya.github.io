// СНЕЖИНКИ
const snowContainer = document.getElementById('snowflakes');
if (snowContainer) {
    const symbols = ['❄', '❅', '❆', '✦', '✧'];
    for (let i = 0; i < 25; i++) {
        const f = document.createElement('div');
        f.className = 'snowflake';
        f.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        f.style.left = Math.random() * 100 + '%';
        f.style.animationDuration = (Math.random() * 10 + 8) + 's';
        f.style.animationDelay = Math.random() * 15 + 's';
        f.style.fontSize = (Math.random() * 12 + 10) + 'px';
        snowContainer.appendChild(f);
    }
}

// МОБИЛЬНОЕ МЕНЮ
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    document.querySelectorAll('.nav-link').forEach(l => 
        l.addEventListener('click', () => navLinks.classList.remove('open'))
    );
}

// СЧЁТЧИКИ
const statNumbers = document.querySelectorAll('.stat-number');
const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const isDecimal = target % 1 !== 0;
    const duration = 2000;
    const startTime = performance.now();
    function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = target * ease;
        el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = isDecimal ? target.toFixed(1) : target;
    }
    requestAnimationFrame(update);
};
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            animateCounter(e.target);
            statsObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.5 });
statNumbers.forEach(n => statsObserver.observe(n));

// ПЛАВНОЕ ПОЯВЛЕНИЕ
const cards = document.querySelectorAll('.reason-card, .fact-card, .track-item, .timeline-item, .quick-card, .hit-card, .stat-card');
const cardObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => {
                e.target.style.opacity = "1";
                e.target.style.transform = "translateY(0)";
            }, i * 80);
            cardObs.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });
cards.forEach(c => {
    c.style.opacity = "0";
    c.style.transform = "translateY(30px)";
    c.style.transition = "opacity 0.6s, transform 0.6s";
    cardObs.observe(c);
});

// ЛАЙТБОКС
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbCap = document.getElementById('lightboxCaption');
const lbClose = document.getElementById('lightboxClose');
if (lb) {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.gallery-img');
            const title = item.dataset.title || item.querySelector('.gallery-overlay h4')?.textContent || '';
            if (img && img.src) {
                lbImg.src = img.src;
                lbCap.textContent = title;
                lb.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    const close = () => {
        lb.classList.remove('active');
        document.body.style.overflow = '';
    };
    lbClose.addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && lb.classList.contains('active')) close();
    });
}

// ПАСХАЛКА
window.addEventListener('load', () => {
    console.log("%c 🐱 Мяу! Добро пожаловать в digital.castle", "color:#ffb347; font-size:16px; font-weight:bold;");
    const a = document.querySelector('.avatar-frame');
    if (a) {
        a.addEventListener('click', () => {
            a.style.transform = 'scale(1.2) rotate(360deg)';
            a.style.transition = 'transform 0.6s ease';
            setTimeout(() => { a.style.transform = ''; }, 600);
            console.log("%c nyan.mp3: мяу! 🔥", "color:#ff6b9d; font-size:14px;");
        });
    }
});
