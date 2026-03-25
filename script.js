// 페이지 로드 시 애니메이션
document.addEventListener('DOMContentLoaded', () => {
    // 작은 별 효과 생성
    createStarEffect();
    
    // 스크롤 애니메이션
    observeElements();
});

// 별 효과 생성
function createStarEffect() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: white;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5 + 0.5};
            animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
        `;
        starsContainer.appendChild(star);
    }
}

// 애니메이션 정의
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);

// 스크롤 애니메이션(Intersection Observer)
function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // 섹션 요소들을 observe
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });
}

// 부드러운 스크롤 네비게이션
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 마우스 따라다니는 그래디언트 효과 (선택사항)
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    // 카드들에 빛 효과 추가
    const cards = document.querySelectorAll('.hobby-card, .interest-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardX = rect.left + rect.width / 2;
        const cardY = rect.top + rect.height / 2;
        
        const distance = Math.sqrt(
            Math.pow(e.clientX - cardX, 2) + 
            Math.pow(e.clientY - cardY, 2)
        );
        
        if (distance < 300) {
            const angle = Math.atan2(e.clientY - cardY, e.clientX - cardX);
            const intensity = (1 - distance / 300) * 0.5;
            card.style.boxShadow = `
                0 0 30px rgba(99, 102, 241, ${intensity}),
                0 4px 12px rgba(0, 0, 0, 0.1)
            `;
        } else {
            card.style.boxShadow = '';
        }
    });
});

// 네비게이션 바 스크롤 효과
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
    }
});
