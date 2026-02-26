// ========================================
// 다크모드 토글 기능
// ========================================

// 페이지 로드 시 저장된 테마 설정 복원
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');

    // 시스템 설정 또는 저장된 설정에 따라 초기 테마 설정
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    // 토글 버튼 클릭 이벤트
    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');

        // localStorage에 현재 테마 저장
        const isDark = document.documentElement.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
});

// ========================================
// 모바일 메뉴 토글
// ========================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// 메뉴 링크 클릭 시 메뉴 닫기
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// ========================================
// 부드러운 스크롤 네비게이션
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // # 만 있는 경우 제외
        if (href === '#') return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (target) {
            // 네비게이션 바 높이 고려
            const navHeight = document.querySelector('nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Intersection Observer를 이용한 스크롤 애니메이션
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            // 한 번 애니메이션이 실행된 후 observer 제거 (성능 최적화)
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 철학 카드, 포트폴리오 카드, 경력 카드, 학력 카드, 자격증 카드, 기술 배지에 애니메이션 적용
document.querySelectorAll('.philosophy-card').forEach(card => {
    card.classList.add('opacity-0');
    observer.observe(card);
});

document.querySelectorAll('.portfolio-card').forEach(card => {
    card.classList.add('opacity-0');
    observer.observe(card);
});

document.querySelectorAll('.experience-card').forEach(card => {
    card.classList.add('opacity-0');
    observer.observe(card);
});

document.querySelectorAll('.education-card').forEach(card => {
    card.classList.add('opacity-0');
    observer.observe(card);
});

document.querySelectorAll('.certification-card').forEach(card => {
    card.classList.add('opacity-0');
    observer.observe(card);
});

document.querySelectorAll('.skill-badge').forEach(badge => {
    badge.classList.add('opacity-0');
    observer.observe(badge);
});

// ========================================
// 기술 배지 호버 효과
// ========================================

document.querySelectorAll('.skill-badge').forEach(badge => {
    badge.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
    });

    badge.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// ========================================
// 헤더 스크롤 효과
// ========================================

const nav = document.querySelector('nav');
let lastScrollPosition = 0;

window.addEventListener('scroll', () => {
    const currentScrollPosition = window.pageYOffset;

    // 스크롤 시 네비게이션 바에 추가 그림자 효과
    if (currentScrollPosition > 0) {
        nav.classList.add('shadow-lg');
    } else {
        nav.classList.remove('shadow-lg');
    }

    lastScrollPosition = currentScrollPosition;
});

// ========================================
// 페이지 로드 시 스크롤 위치 초기화
// ========================================

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// ========================================
// 스크롤 진행률 표시 (선택적)
// ========================================

window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.pageYOffset / scrollHeight;

    // 필요시 스크롤 진행률을 활용한 효과 추가 가능
});

// ========================================
// 성능 최적화: 스크롤 이벤트 debounce
// ========================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Resize 이벤트에 debounce 적용
window.addEventListener('resize', debounce(() => {
    // 필요한 resize 핸들러 추가
}, 250));

// ========================================
// 연락 폼 처리
// ========================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // 폼 데이터 수집
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // 폼 검증
        if (!name || !email || !subject || !message) {
            showErrorMessage('모든 필드를 입력해주세요.');
            return;
        }

        // 이메일 형식 검증
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showErrorMessage('올바른 이메일 형식을 입력해주세요.');
            return;
        }

        // 전송 버튼 비활성화
        const submitBtn = document.getElementById('submitBtn');
        const submitText = document.getElementById('submitText');
        const originalText = submitText.textContent;
        submitBtn.disabled = true;
        submitText.textContent = '전송 중...';

        try {
            // FormSubmit.co 서비스 사용
            // 주의: pix4338@naver.com을 실제 이메일 주소로 변경해야 합니다
            const response = await fetch('https://formsubmit.co/ajax/pix4338@naver.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message,
                    _captcha: false,
                })
            });

            if (response.ok) {
                // 성공
                showSuccessMessage();
                contactForm.reset();
            } else {
                // 실패
                throw new Error('전송 실패');
            }
        } catch (error) {
            console.error('폼 전송 오류:', error);

            // FormSubmit이 작동하지 않는 경우 대체 방법: 이메일 클라이언트 열기
            const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(`[${name}] ${subject}`)}&body=${encodeURIComponent(`이름: ${name}\n이메일: ${email}\n\n메시지:\n${message}`)}`;
            window.location.href = mailtoLink;

            showSuccessMessage();
            contactForm.reset();
        } finally {
            // 전송 버튼 활성화
            submitBtn.disabled = false;
            submitText.textContent = originalText;
        }
    });
}

// 성공 메시지 표시
function showSuccessMessage() {
    const successMsg = document.getElementById('successMessage');
    const errorMsg = document.getElementById('errorMessage');

    successMsg.classList.remove('hidden');
    errorMsg.classList.add('hidden');

    // 5초 후 메시지 숨기기
    setTimeout(() => {
        successMsg.classList.add('hidden');
    }, 5000);
}

// 오류 메시지 표시
function showErrorMessage(message) {
    const errorMsg = document.getElementById('errorMessage');
    const successMsg = document.getElementById('successMessage');

    // 메시지 수정
    if (message) {
        errorMsg.textContent = '✗ ' + message;
    }

    errorMsg.classList.remove('hidden');
    successMsg.classList.add('hidden');

    // 5초 후 메시지 숨기기
    setTimeout(() => {
        errorMsg.classList.add('hidden');
    }, 5000);
}

console.log('포트폴리오 페이지가 로드되었습니다!');
