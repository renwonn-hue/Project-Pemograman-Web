// ============================================
// SMOOTH SCROLLING & ACTIVE NAV
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Update active nav link saat scroll
window.addEventListener('scroll', () => {
    updateActiveNav();
});

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// ============================================
// HERO SECTION ANIMATION ON SCROLL
// ============================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

// Observe semua project cards
document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
});

// Observe semua sidebar cards
document.querySelectorAll('.sidebar-card').forEach(card => {
    observer.observe(card);
});

// ============================================
// CTA BUTTON CLICK HANDLER
// ============================================

const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        showNotification('Terima kasih minat Anda! Mari kita mulai kolaborasi.');
        setTimeout(() => {
            const contactSection = document.querySelector('#kontak');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 1500);
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });

    // Auto close after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================

const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = progress + '%';
    });
};

createScrollProgress();

// ============================================
// PROJECT CARD HOVER EFFECTS
// ============================================

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// STATISTICS COUNTER ANIMATION
// ============================================

const animateCounter = (element, target, duration = 2000) => {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
};

// Trigger counter saat section stats terlihat
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent.replace(/\D/g, '');
                if (text) {
                    animateCounter(stat, parseInt(text));
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const sidebarCards = document.querySelectorAll('.sidebar-card');
if (sidebarCards.length > 0) {
    statsObserver.observe(sidebarCards[sidebarCards.length - 1]);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    // Scroll to top dengan Home key
    if (e.key === 'Home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Scroll to bottom dengan End key
    if (e.key === 'End') {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }

    // Navigate dengan arrow keys
    if (e.key === 'ArrowDown') {
        window.scrollBy({ top: 100, behavior: 'smooth' });
    }

    if (e.key === 'ArrowUp') {
        window.scrollBy({ top: -100, behavior: 'smooth' });
    }
});

// ============================================
// SECTION VISIBILITY CHECK
// ============================================

const sectionVisibilityObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('article > section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease';
    sectionVisibilityObserver.observe(section);
});

// ============================================
// THEME SWITCHER (BONUS)
// ============================================

const createThemeSwitcher = () => {
    const switcher = document.createElement('button');
    switcher.className = 'theme-switcher';
    switcher.innerHTML = '🌙';
    switcher.title = 'Toggle theme';
    document.body.appendChild(switcher);

    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        switcher.innerHTML = '☀️';
    }

    switcher.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        switcher.innerHTML = isDark ? '☀️' : '🌙';
    });
};

createThemeSwitcher();

// ============================================
// LOAD MORE FUNCTIONALITY (BONUS)
// ============================================

const addLoadMoreFunctionality = () => {
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 3) {
        projectCards.forEach((card, index) => {
            if (index >= 3) {
                card.style.display = 'none';
                card.classList.add('hidden-card');
            }
        });

        const projectsSection = document.querySelector('.projects-section');
        const loadMoreBtn = document.createElement('button');
        loadMoreBtn.className = 'load-more-btn';
        loadMoreBtn.textContent = 'Lihat Lebih Banyak';
        loadMoreBtn.addEventListener('click', () => {
            projectCards.forEach((card, index) => {
                if (index >= 3) {
                    card.style.display = 'grid';
                    card.classList.add('fade-in');
                }
            });
            loadMoreBtn.style.display = 'none';
            showNotification('Menampilkan semua proyek!');
        });

        const gridContainer = projectsSection.querySelector('.projects-grid');
        projectsSection.insertBefore(loadMoreBtn, gridContainer.nextSibling);
    }
};

addLoadMoreFunctionality();

// ============================================
// PAGE LOAD ANIMATION
// ============================================

window.addEventListener('load', () => {
    document.body.style.animation = 'fadeInPage 0.5s ease';
    console.log('Website loaded successfully! 🚀');
});

// ============================================
// UTILITY: Add CSS for animations
// ============================================

const style = document.createElement('style');
style.textContent = `
    /* Fade In Animation */
    @keyframes fadeInPage {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    .fade-in {
        animation: fadeInPage 0.6s ease forwards;
    }

    /* Notification Styles */
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideInNotification 0.3s ease;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    }

    .notification.show {
        transform: translateX(0);
    }

    @keyframes slideInNotification {
        from {
            transform: translateX(400px);
        }
        to {
            transform: translateX(0);
        }
    }

    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
    }

    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        transition: transform 0.2s ease;
    }

    .notification-close:hover {
        transform: scale(1.2);
    }

    /* Scroll Progress Bar */
    .scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #f093fb 0%, #f5576c 100%);
        width: 0%;
        z-index: 999;
        transition: width 0.1s ease;
    }

    /* Theme Switcher */
    .theme-switcher {
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        transition: all 0.3s ease;
        z-index: 500;
    }

    .theme-switcher:hover {
        transform: scale(1.1);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
    }

    /* Dark Mode */
    body.dark-mode {
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        color: #e0e0e0;
    }

    body.dark-mode header {
        background: linear-gradient(135deg, #0f3460 0%, #533483 100%);
    }

    body.dark-mode nav {
        background: linear-gradient(90deg, #0f3460 0%, #533483 50%, #0f3460 100%);
    }

    body.dark-mode footer {
        background: linear-gradient(135deg, #0f3460 0%, #533483 100%);
    }

    body.dark-mode .sidebar-card,
    body.dark-mode .about-section,
    body.dark-mode .projects-section,
    body.dark-mode .contact-section,
    body.dark-mode .project-card {
        background: #16213e;
        color: #e0e0e0;
    }

    body.dark-mode .project-card:hover img {
        filter: brightness(0.9);
    }

    body.dark-mode article h2,
    body.dark-mode article h3 {
        color: #bb86fc;
    }

    /* Load More Button */
    .load-more-btn {
        width: 100%;
        padding: 1rem;
        margin-top: 2rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 10px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .load-more-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }

    /* Active Nav Link */
    .nav-list a.active {
        background: rgba(255, 255, 255, 0.2);
    }

    /* Responsive untuk notification */
    @media screen and (max-width: 480px) {
        .notification {
            top: auto;
            bottom: 20px;
            right: 10px;
            left: 10px;
            width: auto;
        }

        .theme-switcher {
            bottom: 10px;
            right: 10px;
            width: 45px;
            height: 45px;
            font-size: 1.2rem;
        }
    }
`;

document.head.appendChild(style);

// ============================================
// INITIALIZATION LOG
// ============================================

console.log('%c✨ Website Loaded Successfully! ✨', 'font-size: 16px; color: #667eea; font-weight: bold;');
console.log('%cHovering, Scrolling, dan Interaksi lainnya sudah siap!', 'font-size: 12px; color: #764ba2;');
