// ========== TYPEWRITER EFFECT ==========
const typewriterWords = [
    'Dreamer',
    'Visionary', 
    'Developer',
    'Builder',
    'Student',
    'Video Editor',
    'Photographer',
    'Yearner'
];

const typewriterElement = document.getElementById('typewriter-text');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 120;

function typeWriter() {
    if (!typewriterElement) return;
    
    const currentWord = typewriterWords[wordIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 60;
    } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 120;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 1800; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typewriterWords.length;
        typeSpeed = 400; // Pause before typing next word
    }
    
    setTimeout(typeWriter, typeSpeed);
}

// Start typewriter after initial load
if (typewriterElement) {
    setTimeout(typeWriter, 800);
}

// ========== DROPDOWN MENU ==========
const menuToggle = document.getElementById('menuToggle');
const dropdownNav = document.getElementById('dropdownNav');

if (menuToggle && dropdownNav) {
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownNav.classList.toggle('active');
    });

    // Close dropdown when clicking a link
    dropdownNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            dropdownNav.classList.remove('active');
        });
    });
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (dropdownNav && dropdownNav.classList.contains('active')) {
        if (!dropdownNav.contains(e.target) && e.target !== menuToggle && !menuToggle.contains(e.target)) {
            dropdownNav.classList.remove('active');
        }
    }
});

// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

function setTheme(theme, persist = true) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'block';
    } else {
        document.documentElement.removeAttribute('data-theme');
        if (sunIcon) sunIcon.style.display = 'block';
        if (moonIcon) moonIcon.style.display = 'none';
    }
    if (persist) {
        localStorage.setItem('portfolio-theme', theme);
    }
}

// Load saved theme (default to dark mode unless explicitly toggled to light)
const savedTheme = localStorage.getItem('portfolio-theme');
setTheme(savedTheme === 'light' ? 'light' : 'dark', false);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark', true);
    });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href) return;

        if (href === '#home' || href === '#') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== SECTION ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ========== HEADER SHADOW ON SCROLL ==========
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (!header) return;
    header.style.boxShadow = window.scrollY > 0 ? '0 25px 60px rgba(0, 0, 0, 0.08)' : 'none';
});


// ========== ABOUT ME EXPANDABLE DETAILS ==========
const learnMoreBtn = document.getElementById('learnMoreBtn');
const aboutDetails = document.getElementById('aboutDetails');

if (learnMoreBtn && aboutDetails) {
    const learnMoreLabel = learnMoreBtn.querySelector('.learn-more-label');

    learnMoreBtn.addEventListener('click', () => {
        const isOpen = aboutDetails.classList.toggle('is-open');
        learnMoreBtn.setAttribute('aria-expanded', String(isOpen));
        aboutDetails.setAttribute('aria-hidden', String(!isOpen));

        if (learnMoreLabel) {
            learnMoreLabel.textContent = isOpen ? 'SHOW LESS' : 'LEARN MORE';
        }
    });
}

// ========== CERTIFICATIONS FILTER, TOGGLE & LIGHTBOX MODAL ==========
const certCards = Array.from(document.querySelectorAll('.cert-card'));
const certFilterButtons = Array.from(document.querySelectorAll('.cert-filter-btn'));
const certToggleWrap = document.getElementById('certToggleWrap');
const certToggleBtn = document.getElementById('certToggleBtn');
const certModal = document.getElementById('certModal');
const certModalBackdrop = document.getElementById('certModalBackdrop');
const certModalClose = document.getElementById('certModalClose');
const certModalImage = document.getElementById('certModalImage');
const certModalCategory = document.getElementById('certModalCategory');
const certModalTitle = document.getElementById('certModalTitle');
const certModalIssuer = document.getElementById('certModalIssuer');

if (certCards.length > 0) {
    let activeCertFilter = 'all';
    let showAllCerts = false;
    let lastFocusedCertTrigger = null;

    const certToggleLabel = certToggleBtn ? certToggleBtn.querySelector('.cert-toggle-label') : null;

    function updateCertVisibility() {
        certCards.forEach(card => {
            const category = card.dataset.category;
            const isFlagship = card.dataset.flagship === 'true';

            const shouldShow =
                activeCertFilter === 'all'
                    ? showAllCerts || isFlagship
                    : category === activeCertFilter;

            card.classList.toggle('is-hidden', !shouldShow);
        });

        if (certToggleWrap) {
            certToggleWrap.classList.toggle('is-hidden', activeCertFilter !== 'all');
        }

        if (certToggleBtn) {
            certToggleBtn.setAttribute('aria-expanded', String(showAllCerts));
        }

        if (certToggleLabel) {
            certToggleLabel.textContent = showAllCerts
                ? 'SHOW FEWER CERTIFICATIONS'
                : 'SHOW ALL 12 CERTIFICATIONS';
        }
    }

    certFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activeCertFilter = btn.dataset.filter || 'all';
            certFilterButtons.forEach(other => {
                const isActive = other === btn;
                other.classList.toggle('is-active', isActive);
                other.setAttribute('aria-selected', String(isActive));
            });
            updateCertVisibility();
        });
    });

    if (certToggleBtn) {
        certToggleBtn.addEventListener('click', () => {
            showAllCerts = !showAllCerts;
            updateCertVisibility();
        });
    }

    function openCertModal(card) {
        if (!certModal || !certModalImage) return;

        lastFocusedCertTrigger = card.querySelector('.cert-view-btn') || card;
        certModalImage.src = card.dataset.certImg || '';
        certModalImage.alt = (card.dataset.certTitle || 'Certificate') + ' certificate preview';

        if (certModalCategory) {
            certModalCategory.textContent = card.dataset.certCategory || '';
        }
        if (certModalTitle) {
            certModalTitle.textContent = card.dataset.certTitle || '';
        }
        if (certModalIssuer) {
            certModalIssuer.textContent = card.dataset.certIssuer || '';
        }

        certModal.classList.add('is-open');
        certModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (certModalClose) {
            certModalClose.focus();
        }
    }

    function closeCertModal() {
        if (!certModal || !certModal.classList.contains('is-open')) return;

        certModal.classList.remove('is-open');
        certModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';

        if (certModalImage) {
            certModalImage.src = '';
        }

        if (lastFocusedCertTrigger && typeof lastFocusedCertTrigger.focus === 'function') {
            lastFocusedCertTrigger.focus();
        }
    }

    certCards.forEach(card => {
        card.addEventListener('click', () => {
            openCertModal(card);
        });
    });

    if (certModalClose) {
        certModalClose.addEventListener('click', closeCertModal);
    }

    if (certModalBackdrop) {
        certModalBackdrop.addEventListener('click', closeCertModal);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && certModal.classList.contains('is-open')) {
            closeCertModal();
        }
    });

    updateCertVisibility();
}

// ========== COPY EMAIL BUTTON ==========
const copyEmailBtn = document.getElementById('copyEmailBtn');

if (copyEmailBtn) {
    let copyResetTimer = null;

    const fallbackCopyText = (text) => {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
    };

    copyEmailBtn.addEventListener('click', async () => {
        const emailText = copyEmailBtn.dataset.copy || 'cuison.kobeluisg10@gmail.com';
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(emailText);
            } else {
                fallbackCopyText(emailText);
            }
        } catch {
            fallbackCopyText(emailText);
        }

        copyEmailBtn.classList.add('is-copied');
        if (copyResetTimer) clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
            copyEmailBtn.classList.remove('is-copied');
        }, 2000);
    });
}

// ========== CONTACT FORM ==========
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('contactMessage').value;

        // Build mailto link with form data
        const subject = encodeURIComponent('Message from ' + name);
        const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message);
        const mailtoLink = 'mailto:cuison.kobeluisg10@gmail.com?subject=' + subject + '&body=' + body;

        // Show feedback
        if (formFeedback) {
            formFeedback.classList.add('show');
        }

        // Open mailto after a short delay
        setTimeout(() => {
            window.location.href = mailtoLink;
        }, 600);

        // Reset form
        contactForm.reset();

        // Hide feedback after 5 seconds
        setTimeout(() => {
            if (formFeedback) {
                formFeedback.classList.remove('show');
            }
        }, 5000);
    });
}