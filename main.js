/**
 * Puncak Inovasi - Interactive Elements
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add delay if specified
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Navigation Scroll Effect
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
            nav.style.padding = '0.8rem 5%';
        } else {
            nav.classList.remove('scrolled');
            nav.style.padding = '1.25rem 5%';
        }
    });

    // 3. Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = document.querySelector('.glass-nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    // 5. Mobile Menu Toggle
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    menuToggle.setAttribute('aria-label', 'Buka Menu');
    document.querySelector('nav').appendChild(menuToggle);

    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const isOpen = navLinks.classList.contains('active');
        menuToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        menuToggle.setAttribute('aria-label', isOpen ? 'Tutup Menu' : 'Buka Menu');
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // 6. Back to Top Button
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.setAttribute('aria-label', 'Kembali ke Atas');
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    // 7. Period Dropdown Toggle
    const periodDropdown = document.getElementById('periodDropdown');
    if (periodDropdown) {
        periodDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
            periodDropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            periodDropdown.classList.remove('active');
        });

        // Optional: Update text when item is selected
        const dropdownItems = periodDropdown.querySelectorAll('.dropdown-item');
        const periodText = periodDropdown.querySelector('span');

        dropdownItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                // Update active state
                dropdownItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                // Update display text
                periodText.textContent = `Masa Khidmat ${item.textContent}`;

                // Close dropdown
                periodDropdown.classList.remove('active');
            });
        });
    }
});

// Authentication Mode Switching
function switchAuthMode(mode) {
    // 1. Update Tabs State
    const tabs = document.querySelectorAll('.auth-tab-btn');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('onclick').includes(`'${mode}'`)) {
            tab.classList.add('active');
        }
    });

    // 2. Hide all sections
    const sections = document.querySelectorAll('.auth-form-section');
    sections.forEach(section => section.classList.remove('active'));

    // 3. Show target section
    const targetSection = document.getElementById(`${mode}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Mock OTP Timer
document.addEventListener('DOMContentLoaded', () => {
    const otpBtn = document.getElementById('send-otp');
    if (otpBtn) {
        otpBtn.addEventListener('click', () => {
            let timeLeft = 60;
            otpBtn.disabled = true;

            const timer = setInterval(() => {
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    otpBtn.disabled = false;
                    otpBtn.textContent = 'Kirim OTP';
                } else {
                    otpBtn.textContent = `Tunggu ${timeLeft}s`;
                    timeLeft--;
                }
            }, 1000);

            alert('Kode OTP simulasi telah dikirim ke nomor WhatsApp Anda!');
        });
    }
});

// Structure Page Tab Switching
function switchOrgTab(org) {
    // Update tabs
    document.querySelectorAll('.org-tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(`'${org}'`)) {
            btn.classList.add('active');
        }
    });

    // Update sections
    document.querySelectorAll('.org-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${org}-section`).classList.add('active');
}

/* =========================================================
   GLOBAL: Dev Banner — injected automatically on all pages
   ========================================================= */
(function injectDevBanner() {
    const banner = document.createElement('div');
    banner.className = 'dev-banner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-label', 'Website masih dalam pengembangan');

    const msg = `
        <span class="dev-banner-text"><i class="fas fa-tools"></i> Website sedang dalam pengembangan &nbsp;•&nbsp; Fitur mungkin belum lengkap &nbsp;•&nbsp; <i class="fas fa-code"></i></span>
        <span class="dev-banner-text"><i class="fas fa-wrench"></i> Puncak Inovasi — PAC IPNU IPPNU Ngrayun &nbsp;•&nbsp; Under Construction &nbsp;•&nbsp; <i class="fas fa-hard-hat"></i></span>
        <span class="dev-banner-text"><i class="fas fa-tools"></i> Website sedang dalam pengembangan &nbsp;•&nbsp; Fitur mungkin belum lengkap &nbsp;•&nbsp; <i class="fas fa-code"></i></span>
        <span class="dev-banner-text"><i class="fas fa-wrench"></i> Puncak Inovasi — PAC IPNU IPPNU Ngrayun &nbsp;•&nbsp; Under Construction &nbsp;•&nbsp; <i class="fas fa-hard-hat"></i></span>
    `;

    const track = document.createElement('div');
    track.className = 'dev-banner-track';
    track.innerHTML = msg;
    banner.appendChild(track);

    const header = document.querySelector('header');
    if (header) {
        header.insertAdjacentElement('afterend', banner);
        document.body.classList.add('has-dev-banner');
    }
})();

/* =========================================================
   GLOBAL: Hamburger / Mobile Nav Toggle
   ========================================================= */
(function initHamburger() {
    const nav = document.querySelector('.glass-nav nav');
    const navLinks = document.querySelector('.nav-links');
    if (!nav || !navLinks) return;

    // Create toggle button if not present
    if (!document.querySelector('.nav-toggle')) {
        const btn = document.createElement('button');
        btn.className = 'nav-toggle';
        btn.setAttribute('aria-label', 'Toggle navigation');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = '<i class="fas fa-bars"></i>';
        btn.style.cssText = `
            display: none;
            background: none;
            border: none;
            font-size: 1.4rem;
            cursor: pointer;
            color: var(--slate-700);
            padding: 6px;
            margin-left: auto;
        `;

        // Show only on mobile
        const mq = window.matchMedia('(max-width: 768px)');
        const toggleVisibility = (e) => { btn.style.display = e.matches ? 'flex' : 'none'; };
        mq.addEventListener('change', toggleVisibility);
        toggleVisibility(mq);

        nav.appendChild(btn);

        btn.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(isOpen));
            btn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on nav link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
                btn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            });
        });
    }
})();
