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

// ========== PER-SECTION CHOREOGRAPHED TRANSITIONS & SCROLLSPY ==========
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-reveal');

    const prepReveal = (el, variant = 'reveal-up', delayMs = 0) => {
        if (!el) return;
        el.classList.add('reveal-el', variant);
        if (delayMs > 0) {
            el.style.setProperty('--reveal-delay', `${delayMs}ms`);
        }
    };

    // 1. Hero section — crisp staggered entrance on load
    const heroGreeting = document.querySelector('.hero-greeting');
    const heroName = document.querySelector('.hero-name');
    const heroRole = document.querySelector('.hero-role');
    const heroCard = document.querySelector('.hero-card');
    const heroBadge = document.querySelector('.hero-badge');
    const heroQuote = document.querySelector('.hero-quote');
    const heroDivider = document.querySelector('.find-me-divider');
    const heroSocials = document.querySelectorAll('.hero .social-pill');

    prepReveal(heroGreeting, 'reveal-up', 40);
    prepReveal(heroName, 'reveal-up', 120);
    prepReveal(heroRole, 'reveal-up', 200);
    prepReveal(heroCard, 'reveal-scale', 240);
    prepReveal(heroBadge, 'reveal-up', 340);
    prepReveal(heroQuote, 'reveal-up', 400);
    prepReveal(heroDivider, 'reveal-up', 470);
    heroSocials.forEach((pill, i) => prepReveal(pill, 'reveal-scale', 520 + i * 65));

    // Trigger hero choreography smoothly on next animation frame
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.querySelectorAll('.hero .reveal-el').forEach(el => {
                el.classList.add('is-visible');
            });
        });
    });

    // 2. Section headings — editorial mask/rise
    document.querySelectorAll('.section-heading h2').forEach(heading => {
        prepReveal(heading, 'reveal-heading', 0);
    });

    // 3. About section — split horizontal glide
    prepReveal(document.querySelector('.about-photo'), 'reveal-left', 80);
    prepReveal(document.querySelector('.about-quote'), 'reveal-right', 120);
    document.querySelectorAll('.about-bio p').forEach((p, i) => {
        prepReveal(p, 'reveal-right', 200 + i * 90);
    });
    prepReveal(document.querySelector('.about-toggle-wrap'), 'reveal-up', 280);

    // 4. Skills section — staggered icon card grid
    document.querySelectorAll('.skill-card').forEach((card, i) => {
        prepReveal(card, 'reveal-scale', (i % 4) * 55 + Math.floor(i / 4) * 75);
    });

    // 5. Technologies section — categorized stack panel reveal
    prepReveal(document.querySelector('.tech-panel'), 'reveal-up', 40);
    document.querySelectorAll('.tech-group').forEach((group, i) => {
        prepReveal(group, 'reveal-up', 80 + i * 75);
    });

    // 6. Projects section — featured + secondary staggered lift
    document.querySelectorAll('.projects-featured .project-card').forEach((card, i) => {
        prepReveal(card, 'reveal-up', i * 110);
    });
    document.querySelectorAll('.projects-secondary .project-card').forEach((card, i) => {
        prepReveal(card, 'reveal-up', (i % 3) * 95);
    });

    // 7. Certifications section — filters + credential cascade
    prepReveal(document.querySelector('.cert-filters'), 'reveal-up', 60);
    document.querySelectorAll('.cert-card').forEach((card, i) => {
        prepReveal(card, 'reveal-scale', (i % 3) * 80);
    });
    prepReveal(document.querySelector('.cert-toggle-wrap'), 'reveal-up', 140);

    // 8. Contact section — converging two-column split
    prepReveal(document.querySelector('.contact-intro'), 'reveal-left', 60);
    document.querySelectorAll('.contact-item').forEach((item, i) => {
        prepReveal(item, 'reveal-left', 120 + i * 75);
    });
    prepReveal(document.querySelector('.contact-form-wrapper'), 'reveal-right', 140);

    // Observe all non-hero reveal elements + experience timeline & items
    const revealTargets = [
        ...document.querySelectorAll('section:not(.hero) .reveal-el'),
        ...document.querySelectorAll('.experience-timeline'),
        ...document.querySelectorAll('.experience-item')
    ];

    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                target.classList.add('is-visible');
                if (target.classList.contains('experience-item')) {
                    setTimeout(() => target.classList.add('is-settled'), 950);
                }
                obs.unobserve(target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -48px 0px'
    });

    revealTargets.forEach(el => revealObserver.observe(el));

    // Restore native snappy hover transitions once entrance animation settles
    document.querySelectorAll('.reveal-el').forEach(el => {
        el.addEventListener('transitionend', (e) => {
            if (e.propertyName === 'opacity' && el.classList.contains('is-visible')) {
                el.classList.remove(
                    'reveal-el',
                    'reveal-up',
                    'reveal-down',
                    'reveal-left',
                    'reveal-right',
                    'reveal-scale',
                    'reveal-pop',
                    'reveal-heading',
                    'is-visible'
                );
                el.style.removeProperty('--reveal-delay');
            }
        });
    });
}

// Scrollspy — highlight active section in desktop nav
const navLinks = Array.from(document.querySelectorAll('.desktop-nav a[href^="#"]'));
const trackedSections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if (navLinks.length > 0 && trackedSections.length > 0) {
    const updateActiveNav = () => {
        const scrollMarker = window.scrollY + 180;
        let currentId = '';

        trackedSections.forEach(section => {
            if (section.offsetTop <= scrollMarker) {
                currentId = section.id;
            }
        });

        navLinks.forEach(link => {
            const matches = currentId && link.getAttribute('href') === `#${currentId}`;
            link.classList.toggle('is-active', Boolean(matches));
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
}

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

    function updateCertVisibility(revealImmediately = false) {
        certCards.forEach(card => {
            const category = card.dataset.category;
            const isFlagship = card.dataset.flagship === 'true';

            const shouldShow =
                activeCertFilter === 'all'
                    ? showAllCerts || isFlagship
                    : category === activeCertFilter;

            card.classList.toggle('is-hidden', !shouldShow);
            if (revealImmediately && shouldShow && card.classList.contains('reveal-el')) {
                card.style.removeProperty('--reveal-delay');
                card.classList.add('is-visible');
            }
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
            updateCertVisibility(true);
        });
    });

    if (certToggleBtn) {
        certToggleBtn.addEventListener('click', () => {
            showAllCerts = !showAllCerts;
            updateCertVisibility(true);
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

// ========== CONTACT FORM (DIRECT EMAIL VIA WEB3FORMS) ==========
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');

if (contactForm) {
    let feedbackResetTimer = null;

    const showFormFeedback = (message, isError = false) => {
        if (!formFeedback) return;
        formFeedback.textContent = message;
        formFeedback.classList.toggle('is-error', isError);
        formFeedback.classList.add('show');

        if (feedbackResetTimer) clearTimeout(feedbackResetTimer);
        feedbackResetTimer = setTimeout(() => {
            formFeedback.classList.remove('show');
        }, 7000);
    };

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        if (!name || !email || !message) return;

        if (contactSubmitBtn) {
            contactSubmitBtn.disabled = true;
            contactSubmitBtn.textContent = 'Sending...';
        }
        if (formFeedback) {
            formFeedback.classList.remove('show', 'is-error');
        }

        try {
            const formData = new FormData(contactForm);
            formData.set('subject', 'Portfolio Message from ' + name);
            formData.set('replyto', email);

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            });

            const data = await response.json().catch(() => ({}));

            if (response.ok && data.success) {
                showFormFeedback('Thanks! Your message has been sent straight to my inbox.');
                contactForm.reset();
            } else {
                const msg = typeof data.message === 'string' && data.message.trim()
                    ? data.message
                    : 'Could not send right now. Please email me directly at cuison.kobeluisg10@gmail.com.';
                showFormFeedback(msg, true);
            }
        } catch {
            showFormFeedback('Network error while sending. Please email me directly at cuison.kobeluisg10@gmail.com.', true);
        } finally {
            if (contactSubmitBtn) {
                contactSubmitBtn.disabled = false;
                contactSubmitBtn.textContent = 'Send Message';
            }
        }
    });
}

// ========== PUBLIC SITE VISIT COUNTER (COOKIELESS VIA ABACUS) ==========
const visitCounter = document.getElementById('visitCounter');
const visitCountValue = document.getElementById('visitCountValue');
const visitCountLabel = document.getElementById('visitCountLabel');

if (visitCounter && visitCountValue && visitCountLabel) {
    const VISIT_NAMESPACE = 'kobecuison-vercel-app';
    const VISIT_KEY = 'visits';
    const SESSION_FLAG = 'portfolio-visit-counted';

    const renderVisitCount = (count) => {
        const safeCount = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
        visitCountValue.textContent = safeCount.toLocaleString();
        visitCountLabel.textContent = safeCount === 1 ? 'visit' : 'visits';
        visitCounter.hidden = false;
    };

    const loadVisitCount = async () => {
        const host = window.location.hostname;
        const isLocal = host === 'localhost' || host === '127.0.0.1' || window.location.protocol === 'file:';
        const alreadyCounted = sessionStorage.getItem(SESSION_FLAG) === '1';
        const action = isLocal || alreadyCounted ? 'get' : 'hit';
        const baseUrl = `https://abacus.jasoncameron.dev`;

        try {
            let response = await fetch(`${baseUrl}/${action}/${VISIT_NAMESPACE}/${VISIT_KEY}`);

            // If key hasn't been initialized yet on live site, initialize via /hit
            if (!response.ok && action === 'get' && !isLocal) {
                response = await fetch(`${baseUrl}/hit/${VISIT_NAMESPACE}/${VISIT_KEY}`);
            }

            if (response.ok) {
                const data = await response.json();
                if (typeof data.value === 'number') {
                    if (action === 'hit') {
                        sessionStorage.setItem(SESSION_FLAG, '1');
                    }
                    renderVisitCount(data.value);
                    return;
                }
            }

            // On local preview before first live visit, show 0 cleanly so layout stays verifiable
            if (isLocal && response.status === 404) {
                renderVisitCount(0);
            }
        } catch {
            // Gracefully stay hidden if blocked by offline state or strict privacy extension
        }
    };

    loadVisitCount();
}