// 헤더 HTML
const headerHTML = `
<header>
    <div class="header-container">
        <a href="index.html" class="logo">
            <h1>구원<span>세무법인</span></h1>
        </a>
        <nav id="nav">
            <ul>
                <li><a href="index.html">홈</a></li>
                <li><a href="team.html">전문가 소개</a></li>
                <li><a href="services.html">서비스 안내</a></li>
                <li><a href="notice.html">공지사항</a></li>
                <li><a href="contact.html">오시는 길</a></li>
            </ul>
        </nav>
        <div class="mobile-menu-btn" id="mobileMenuBtn">
            <span></span>
            <span></span>
            <span></span>
        </div>
    </div>
</header>
`;

// 푸터 HTML
const footerHTML = `
<footer>
    <div class="footer-content">
        <div class="footer-info">
            <h3>구원<span>세무법인</span></h3>
            <p>고객의 성공이 곧 우리의 성공입니다.</p>
            <p>정직과 신뢰를 바탕으로 최상의 세무 서비스를 제공합니다.</p>
            <p style="margin-top: 20px;">
                <strong>사업자등록번호:</strong> 123-45-67890
            </p>
        </div>
        <div class="footer-links">
            <h4>바로가기</h4>
            <ul>
                <li><a href="index.html">홈</a></li>
                <li><a href="team.html">전문가 소개</a></li>
                <li><a href="services.html">서비스 안내</a></li>
                <li><a href="notice.html">공지사항</a></li>
                <li><a href="contact.html">오시는 길</a></li>
            </ul>
        </div>
        <div class="footer-contact">
            <h4>연락처</h4>
            <p>서울특별시 강남구 테헤란로 123</p>
            <p>구원빌딩 5층</p>
            <p style="margin-top: 15px;">
                <strong>TEL:</strong> 02-1234-5678
            </p>
            <p>
                <strong>FAX:</strong> 02-1234-5679
            </p>
            <p>
                <strong>EMAIL:</strong> info@guwontax.com
            </p>
        </div>
    </div>
    <div class="footer-bottom">
        <p>&copy; 2024 구원세무법인. All Rights Reserved.</p>
    </div>
</footer>
`;

// 페이지 로드 시 헤더와 푸터 삽입
document.addEventListener('DOMContentLoaded', function() {
    // 헤더 삽입
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = headerHTML;
    }

    // 푸터 삽입
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerHTML;
    }

    // 모바일 메뉴 토글
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('nav');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // 현재 페이지 메뉴 활성화
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.color = '#8B0000';
        }
    });

    // 스크롤 시 헤더 그림자 효과
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        }
    });
});

// 부드러운 스크롤 (내부 링크용)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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
