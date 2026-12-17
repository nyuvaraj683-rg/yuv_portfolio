const API_BASE = '/api';

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function safeUrl(url) {
    const raw = String(url || '#').trim();
    if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('/') || raw === '#') {
        return raw;
    }
    return '#';
}

async function requestJson(url, options = {}) {
    const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.success) {
        throw new Error(data.message || 'Request failed');
    }

    return data;
}

const DEFAULT_PROJECTS = [
    {
        title: 'PathFinder — AI Career Guidance',
        description: 'An AI-assisted career guidance and job recommendation SaaS dashboard featuring personalized skill-path matching, live role insights, and adaptive dark/light UI.',
        category: 'saas',
        tags: ['AI / SaaS', 'Dashboard UI'],
        link: 'https://airesolver-97og.vercel.app/dashboard',
        icon: 'fa-solid fa-brain',
        graphicClass: 'p-ai-dashboard',
    },
    {
        title: 'AuraPay SaaS Platform',
        description: 'A modern billing analytics and subscription platform featuring live Stripe webhook feeds, automatic license distribution, and dynamic SVG data visualizations.',
        category: 'saas',
        tags: ['Stripe API', 'Chart.js'],
        link: '#',
        icon: 'fa-solid fa-credit-card',
        graphicClass: 'p-saas-billing',
    },
    {
        title: 'Nova UI Design System',
        description: 'A modern, highly accessible component library optimized for fast SaaS landing pages. Includes glassmorphism widgets, micro-animations, and variable layout templates.',
        category: 'ui-ux',
        tags: ['CSS Variables', 'Figma UI'],
        link: '#',
        icon: 'fa-solid fa-compass-drafting',
        graphicClass: 'p-design-system',
    },
    {
        title: 'SyncFlow Automation Hub',
        description: 'An integration platform connecting client CRM entries with automated email sequences and secure user databases via serverless background tasks.',
        category: 'saas',
        tags: ['REST APIs', 'Webhooks'],
        link: '#',
        icon: 'fa-solid fa-circle-nodes',
        graphicClass: 'p-webhook-hub',
    },
];

const DEFAULT_SKILLS = [
    {
        name: 'UI/UX Development & Aesthetics',
        description: 'Designing interactive elements, creating flexible grid systems, structuring clean visual grids, and crafting smooth user paths.',
        tags: ['Figma', 'Grid / Flexbox', 'Typography', 'Responsive UI', 'Keyframe Animation'],
        icon: 'fa-solid fa-compass-drafting',
    },
    {
        name: 'Modern SaaS Integration',
        description: 'Connecting payment gateways, authentication providers, webhooks, and cloud databases to automate operational tasks.',
        tags: ['Stripe API', 'Firebase', 'Supabase', 'RESTful APIs', 'Auth0 / Clerk', 'Webhooks'],
        icon: 'fa-solid fa-network-wired',
    },
];

const DEFAULT_CERTIFICATES = [
    {
        title: 'Artificial Intelligence Traineeship',
        issuer: 'MAIYYAM Pvt. Ltd.',
        date: '04 Aug 2026',
        description: 'Certificate of Traineeship in Artificial Intelligence (MSME, ISO 9001:2015 & DPIIT #startupindia recognized), covering applied AI systems and workflows.',
        credentialId: 'MYMAIT1770',
        pdfUrl: '/assets/aistudio/Artificial_Intelligence_Traineeship_Yuvaraj_N_ba078c45.pdf',
        icon: 'fa-solid fa-robot',
    },
    {
        title: 'Full-Stack (MERN) App/Web Development',
        issuer: 'MAIYYAM Pvt. Ltd.',
        date: '08 Jul 2026',
        description: 'Industrial traineeship & internship report covering MongoDB, Express.js, React.js, Node.js, JWT authentication, and cloud SaaS integration.',
        credentialId: 'MYMFSM3588',
        pdfUrl: '/assets/aistudio/full-stack-internship_v1__5cf5a90a.pdf',
        icon: 'fa-solid fa-layer-group',
    },
    {
        title: 'Google UX Design Professional',
        issuer: 'Google & Coursera',
        date: 'Oct 2025',
        description: 'In-depth certification spanning user research, Figma prototyping, responsive design practices, and accessibility testing protocols.',
        icon: 'fa-solid fa-award',
    },
    {
        title: 'SaaS API Integration Architect',
        issuer: 'TechAcademy International',
        date: 'Feb 2026',
        description: 'Specialized training focusing on secure token handshakes, Stripe billing automation, webhook error-retry queues, and database mapping.',
        icon: 'fa-solid fa-shield-halved',
    },
    {
        title: 'Advanced CSS Grid & Interactive JS',
        issuer: 'FreeCodeCamp Developer Program',
        date: 'Jul 2025',
        description: 'Validation of advanced vanilla design capabilities, custom scroll behaviors, viewport adaptability, and semantic HTML structure.',
        icon: 'fa-solid fa-laptop-code',
    },
];

function renderProjects(projects) {
    const container = document.querySelector('.projects-grid');
    if (!container) return;

    const items = projects.length ? projects : DEFAULT_PROJECTS;

    container.innerHTML = items.map((project) => {
        const href = safeUrl(project.link);
        const isExternal = href.startsWith('http://') || href.startsWith('https://');
        const iconClass = escapeHtml(project.icon || (project.category === 'ui-ux' ? 'fa-solid fa-compass-drafting' : 'fa-solid fa-circle-nodes'));
        const graphicClass = escapeHtml(project.graphicClass || (project.category === 'ui-ux' ? 'p-design-system' : 'p-saas-billing'));
        const typeLabel = project.category === 'ui-ux' ? 'UI/UX Design' : 'SaaS Integration';
        const typeIcon = project.category === 'ui-ux' ? 'fa-solid fa-compass-drafting' : 'fa-solid fa-arrows-spin';

        return `
        <div class="project-card glass-card scroll-reveal fade-up" data-category="${escapeHtml(project.category || 'other')}">
            <div class="project-img-container">
                <div class="project-overlay-glow"></div>
                <div class="project-tech-badges">
                    ${(project.tags || []).slice(0, 2).map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`).join('')}
                </div>
                <div class="project-graphic ${graphicClass}">
                    <i class="${iconClass} project-main-icon"></i>
                </div>
            </div>
            <div class="project-details">
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.description)}</p>
                <div class="project-footer">
                    <span class="project-type"><i class="${typeIcon}"></i> ${typeLabel}</span>
                    <a href="${escapeHtml(href)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} class="project-link ${isExternal ? 'project-link-live' : ''}" aria-label="${isExternal ? 'Open' : 'View'} ${escapeHtml(project.title)}">
                        ${isExternal ? '<span>Live</span>' : ''}
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

function renderSkills(skills) {
    const container = document.querySelector('.about-skills');
    if (!container) return;

    const items = skills.length ? skills : DEFAULT_SKILLS;

    container.innerHTML = items.map((skill) => `
        <div class="skill-box glass-card">
            <div class="skill-icon-header">
                <div class="skill-icon-wrap icon-red"><i class="${escapeHtml(skill.icon || 'fa-solid fa-compass-drafting')}"></i></div>
                <h4>${escapeHtml(skill.name)}</h4>
            </div>
            <p>${escapeHtml(skill.description || '')}</p>
            <div class="skill-tags">
                ${(skill.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderCertificates(certificates) {
    const container = document.querySelector('.certifications-grid');
    if (!container) return;

    const items = certificates.length ? certificates : DEFAULT_CERTIFICATES;

    container.innerHTML = items.map((certificate) => {
        const pdfHref = certificate.pdfUrl ? safeUrl(certificate.pdfUrl) : '';
        const hasPdf = Boolean(pdfHref && pdfHref !== '#');
        const credId = certificate.credentialId ? `<span class="cert-credential-id"><i class="fa-solid fa-fingerprint"></i> ID: ${escapeHtml(certificate.credentialId)}</span>` : '';
        const metaText = [certificate.issuer, certificate.credentialId ? `ID: ${certificate.credentialId}` : ''].filter(Boolean).join(' • ');

        return `
        <div class="cert-card glass-card scroll-reveal fade-up">
            <div class="cert-glow"></div>
            <div class="cert-header">
                <div class="cert-badge icon-red"><i class="${escapeHtml(certificate.icon || 'fa-solid fa-award')}"></i></div>
                <span class="cert-issuer">${escapeHtml(certificate.issuer)}</span>
            </div>
            <h3>${escapeHtml(certificate.title)}</h3>
            <p>${escapeHtml(certificate.description)}</p>
            ${hasPdf ? `
            <div class="cert-actions">
                ${credId}
                <div class="cert-pdf-links">
                    <button type="button" class="cert-pdf-btn" data-pdf-url="${escapeHtml(pdfHref)}" data-cert-title="${escapeHtml(certificate.title)}" data-cert-meta="${escapeHtml(metaText)}">
                        <i class="fa-regular fa-file-pdf"></i> View PDF
                    </button>
                    <a href="${escapeHtml(pdfHref)}" target="_blank" rel="noopener noreferrer" class="cert-pdf-open" aria-label="Open ${escapeHtml(certificate.title)} PDF in new tab">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
            </div>
            ` : ''}
            <div class="cert-footer">
                <span class="cert-date"><i class="fa-regular fa-calendar-days"></i> ${escapeHtml(certificate.date)}</span>
                <span class="cert-status"><i class="fa-solid fa-circle-check"></i> ${escapeHtml(certificate.status || 'Verified')}</span>
            </div>
        </div>
    `;
    }).join('');
}

function applyProjectFilter(filterValue) {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card) => {
        if (card._hideTimer) {
            clearTimeout(card._hideTimer);
            card._hideTimer = null;
        }
        card.style.transitionDelay = '0s';
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
            card.style.display = 'flex';
            requestAnimationFrame(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card._hideTimer = setTimeout(() => {
                card.style.display = 'none';
                card._hideTimer = null;
            }, 300);
        }
    });
}

async function loadPortfolioContent() {
    try {
        const [projectsResponse, skillsResponse, certificatesResponse] = await Promise.all([
            requestJson(`${API_BASE}/projects`).catch(() => ({ success: true, data: [] })),
            requestJson(`${API_BASE}/skills`).catch(() => ({ success: true, data: [] })),
            requestJson(`${API_BASE}/certificates`).catch(() => ({ success: true, data: [] })),
        ]);

        renderProjects(projectsResponse.data || []);
        renderSkills(skillsResponse.data || []);
        renderCertificates(certificatesResponse.data || []);

        const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';
        if (activeFilter !== 'all') {
            applyProjectFilter(activeFilter);
        }

        document.querySelectorAll('.projects-grid .scroll-reveal, .certifications-grid .scroll-reveal').forEach((el) => {
            el.classList.add('active');
        });
    } catch (error) {
        console.error('Portfolio content loading failed:', error);
    }
}

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Sticky Navbar Background & Scroll Events
       ========================================================================== */
    const header = document.querySelector('.navbar-header');
    const backToTop = document.querySelector('.back-to-top');

    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        if (backToTop) {
            if (window.scrollY > 800) {
                backToTop.style.opacity = '1';
                backToTop.style.pointerEvents = 'auto';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.pointerEvents = 'none';
            }
        }
    });

    /* ==========================================================================
       2. Mobile Navbar Menu Toggle
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        const closeMobileMenu = () => {
            menuToggle.classList.remove('open');
            navMenu.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        };

        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                closeMobileMenu();
            }
        });
    }

    /* ==========================================================================
       3. Project Grid Filtering
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter') || 'all';
            applyProjectFilter(filterValue);
        });
    });

    /* ==========================================================================
       4. Intersection Observers (Scroll-Reveal & Nav Highlights)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll('section, footer');
    const navMenuLinks = document.querySelectorAll('.nav-link');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');

                navMenuLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.25,
        rootMargin: '-80px 0px -40% 0px'
    });

    sections.forEach((sec) => navObserver.observe(sec));

    /* ==========================================================================
       5. Certificate PDF Modal Preview
       ========================================================================== */
    const certModal = document.getElementById('cert-modal');
    const certModalBackdrop = document.getElementById('cert-modal-backdrop');
    const certModalClose = document.getElementById('cert-modal-close');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalMeta = document.getElementById('cert-modal-meta');
    const certModalDownload = document.getElementById('cert-modal-download');
    const certModalFrame = document.getElementById('cert-modal-frame');
    const certGrid = document.querySelector('.certifications-grid');
    let lastModalTrigger = null;

    function openCertModal(pdfUrl, title, meta, triggerEl) {
        if (!certModal || !certModalFrame) return;
        lastModalTrigger = triggerEl || null;
        certModalTitle.textContent = title || 'Certificate Preview';
        certModalMeta.textContent = meta || '';
        certModalDownload.href = pdfUrl;
        certModalFrame.src = pdfUrl;
        certModal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (certModalClose) certModalClose.focus();
    }

    function closeCertModal() {
        if (!certModal || !certModalFrame) return;
        certModal.hidden = true;
        certModalFrame.src = '';
        document.body.style.overflow = '';
        if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
            lastModalTrigger.focus();
            lastModalTrigger = null;
        }
    }

    if (certGrid) {
        certGrid.addEventListener('click', (e) => {
            const btn = e.target.closest('.cert-pdf-btn');
            if (!btn) return;
            const pdfUrl = btn.getAttribute('data-pdf-url');
            const title = btn.getAttribute('data-cert-title');
            const meta = btn.getAttribute('data-cert-meta');
            if (pdfUrl) {
                openCertModal(pdfUrl, title, meta, btn);
            }
        });
    }

    document.addEventListener('click', (e) => {
        const placeholderLink = e.target.closest('a[href="#"]');
        if (placeholderLink) {
            e.preventDefault();
        }
    });

    if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
    if (certModalBackdrop) certModalBackdrop.addEventListener('click', closeCertModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && !certModal.hidden) {
            closeCertModal();
        }
    });

    /* ==========================================================================
       6. Portfolio Content Loading & Contact Form Submission
       ========================================================================== */
    loadPortfolioContent();

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm && formStatus && submitBtn) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            submitBtn.disabled = true;
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all fields.';
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/contact`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, subject, message })
                });

                const result = await response.json().catch(() => ({}));

                if (!response.ok || !result.success) {
                    throw new Error(result.message || 'Unable to send message.');
                }

                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Message sent! I will contact you shortly.';
                contactForm.reset();
            } catch (error) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                formStatus.className = 'form-status error';
                formStatus.textContent = error.message || 'Unable to send message.';
            }
        });
    }
});
