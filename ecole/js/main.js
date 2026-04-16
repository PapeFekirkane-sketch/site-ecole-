// Sticky Header & Back to Top Logic
const header = document.querySelector('header');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    // Header
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Back to Top
    if (backToTop) {
        if (window.scrollY > 500) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    }
});

if (backToTop) {
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Add active classes for animation or display
        console.log("Mobile menu toggled");
    });
}

// Simple Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Select elements to animate
const animateElements = document.querySelectorAll('.animate-fade');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// WhatsApp Button Placeholder Logic
function openWhatsApp() {
    const message = encodeURIComponent("Bonjour, j'aimerais plus d'informations sur l'inscription à l'Émeraude Academy.");
    window.open(`https://wa.me/221330000000?text=${message}`, '_blank');
}

// Testimonials Slider Logic (New Version)
const testimonialTrackNew = document.getElementById('testimonialTrack');
const nextBtnTestim = document.getElementById('nextBtn');
const prevBtnTestim = document.getElementById('prevBtn');

if (testimonialTrackNew && nextBtnTestim && prevBtnTestim) {
    let currentIdx = 0;
    const slides = document.querySelectorAll('.testimonial-card-new');
    
    function updateTestimonialSlider() {
        if (slides.length > 0) {
            const slideWidth = slides[0].offsetWidth;
            testimonialTrackNew.style.transform = `translateX(-${currentIdx * (slideWidth + 32)}px)`; // 32 is margin (1rem each side = 32px)
        }
    }

    nextBtnTestim.addEventListener('click', () => {
        if (currentIdx < slides.length - 1) {
            currentIdx++;
            updateTestimonialSlider();
        } else {
            currentIdx = 0; // Loop to start
            updateTestimonialSlider();
        }
    });

    prevBtnTestim.addEventListener('click', () => {
        if (currentIdx > 0) {
            currentIdx--;
            updateTestimonialSlider();
        } else {
            currentIdx = slides.length - 1; // Loop to end
            updateTestimonialSlider();
        }
    });

    window.addEventListener('resize', updateTestimonialSlider);
}

// Team Modal Logic
const teamData = {
    fall: {
        name: "M. Fall",
        role: "Directeur Général",
        icon: '<i class="fas fa-user-tie"></i>',
        experience: "Plus de 20 ans d'expérience dans la gestion d'établissements scolaires de prestige, tant au niveau national qu'international.",
        parcours: "Master en Sciences de l'Éducation, Ancien Inspecteur de l'Éducation Nationale.",
        philosophie: "Chaque élève a le potentiel de devenir un leader de demain si nous lui offrons un accompagnement adéquat et un cadre propice à l'épanouissement."
    },
    ndiaye: {
        name: "Mme Ndiaye",
        role: "Directrice des Études",
        icon: '<i class="fas fa-user-graduate"></i>',
        experience: "15 ans en tant que directrice pédagogique, spécialisée dans les méthodes actives et l'intégration des nouvelles technologies en classe.",
        parcours: "Doctorat en Pédagogie, Consultante internationale en ingénierie de la formation.",
        philosophie: "L'excellence s'atteint par l'équilibre parfait entre la bienveillance, la rigueur et l'exigence intellectuelle continuelle."
    },
    sow: {
        name: "M. Sow",
        role: "Pr. de Mathématiques",
        icon: '<i class="fas fa-chalkboard-user"></i>',
        experience: "12 ans d'enseignement des mathématiques en classes préparatoires et au cycle secondaire, avec d'excellents résultats aux examens.",
        parcours: "Agrégation de Mathématiques, Lauréat du concours général.",
        philosophie: "Les mathématiques sont avant tout un jeu de logique accessible à tous une fois que la bonne méthode et la confiance en soi sont établies."
    },
    diop: {
        name: "Mme Diop",
        role: "Pr. de Sciences",
        icon: '<i class="fas fa-microscope"></i>',
        experience: "10 ans d'enseignement des sciences physiques et chimiques axé sur l'approche expérimentale et la démarche scientifique.",
        parcours: "Ingénieur Chimiste de formation, Master MEEF Sécondaire.",
        philosophie: "Le but de l'éducation scientifique est d'apprendre à comprendre et à modeler le monde par l'expérimentation concrète et la curiosité."
    }
};

const teamModal = document.getElementById('teamModal');
const closeTeamModal = document.querySelector('.close-modal');
const teamCardsList = document.querySelectorAll('.team-card-home');

if (teamModal && closeTeamModal && teamCardsList.length > 0) {
    teamCardsList.forEach(card => {
        card.addEventListener('click', () => {
            const memberId = card.getAttribute('data-member');
            const data = teamData[memberId];
            
            if (data) {
                document.getElementById('modalName').textContent = data.name;
                document.getElementById('modalRole').textContent = data.role;
                document.getElementById('modalIcon').innerHTML = data.icon;
                document.getElementById('modalExperience').textContent = data.experience;
                document.getElementById('modalParcours').textContent = data.parcours;
                document.getElementById('modalPhilosophie').textContent = data.philosophie;
                
                // Color mapping logic for icons
                const iconContainer = document.getElementById('modalIcon');
                if (card.querySelector('.team-img-home').style.color.includes('accent') || card.querySelector('.team-img-home').style.color.includes('#D4AF37') || card.querySelector('.team-img-home').style.color.includes('d4af37')) {
                    iconContainer.style.color = 'var(--accent)';
                    iconContainer.style.background = 'rgba(212, 175, 55, 0.1)';
                } else {
                    iconContainer.style.color = 'var(--primary)';
                    iconContainer.style.background = 'var(--primary-light)';
                }

                teamModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    // Close modal function
    const hideModal = () => {
        teamModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    closeTeamModal.addEventListener('click', hideModal);
    
    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === teamModal) {
            hideModal();
        }
    });

    // Close on escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && teamModal.classList.contains('active')) {
            hideModal();
        }
    });
}

// FAQ Accordion Logic
const faqQuestions = document.querySelectorAll('.faq-question');

if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');
        });
    });
}

// Atouts Show/Hide Logic
function showAtout(atoutId) {
    const grid = document.getElementById('atoutsGrid');
    const header = document.getElementById('atoutsHeader');
    if (grid) grid.style.display = 'none';
    if (header) header.style.display = 'none';
    
    document.querySelectorAll('.atout-detail').forEach(el => el.style.display = 'none');
    const detail = document.getElementById('atout-' + atoutId);
    if (detail) {
        detail.style.display = 'block';
        document.getElementById('atoutsSection').scrollIntoView({ behavior: 'smooth' });
    }
}

function hideAtout() {
    document.querySelectorAll('.atout-detail').forEach(el => el.style.display = 'none');
    const grid = document.getElementById('atoutsGrid');
    const header = document.getElementById('atoutsHeader');
    if (grid) grid.style.display = 'grid';
    if (header) header.style.display = 'block';
    document.getElementById('atoutsSection').scrollIntoView({ behavior: 'smooth' });
}

// Services Show/Hide Logic
function showService(serviceId) {
    const grid = document.getElementById('servicesGrid');
    const header = document.getElementById('servicesHeader');
    if (grid) grid.style.display = 'none';
    if (header) header.style.display = 'none';
    
    document.querySelectorAll('.atout-detail').forEach(el => {
        if(el.id.startsWith('service-')) el.style.display = 'none';
    });
    const detail = document.getElementById('service-' + serviceId);
    if (detail) {
        detail.style.display = 'block';
        document.getElementById('servicesSection').scrollIntoView({ behavior: 'smooth' });
    }
}

function hideService() {
    document.querySelectorAll('.atout-detail').forEach(el => {
        if(el.id.startsWith('service-')) el.style.display = 'none';
    });
    const grid = document.getElementById('servicesGrid');
    const header = document.getElementById('servicesHeader');
    if (grid) grid.style.display = 'grid';
    if (header) header.style.display = 'block';
    document.getElementById('servicesSection').scrollIntoView({ behavior: 'smooth' });
}

// Animated Counter Logic
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const step = Math.max(1, Math.floor(target / 60));
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current + suffix;
    }, duration / (target / step));
}

// Observe elements for animation
const animateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate items
            const items = entry.target.querySelectorAll('.stat-item, .result-item, .niveau-card');
            items.forEach((item, i) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = item.classList.contains('result-item') ? 'translateY(0)' : 'translateY(0)';
                    item.style.transform = 'translateY(0)'; // Force reset
                }, i * 150);
            });

            // Animate counters
            entry.target.querySelectorAll('.counter').forEach(counter => {
                if (!counter.dataset.animated) {
                    counter.dataset.animated = 'true';
                    animateCounter(counter);
                }
            });

            // Animate progress rings
            entry.target.querySelectorAll('.progress-ring-circle').forEach(circle => {
                const pct = circle.getAttribute('data-pct');
                const radius = circle.r.baseVal.value;
                const circumference = 2 * Math.PI * radius;
                const offset = circumference - (pct / 100) * circumference;
                
                circle.style.strokeDasharray = circumference;
                circle.style.strokeDashoffset = circumference;
                
                setTimeout(() => {
                    circle.style.strokeDashoffset = offset;
                }, 100);
            });

            animateObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

const observedSections = ['statsSection', 'resultsSection', 'niveauxSection', 'teamPreview', 'atoutsSection', 'servicesSection', 'historySection', 'parcoursSection', 'histoireNarrative'];
observedSections.forEach(id => {
    const section = document.getElementById(id);
    if (section) animateObserver.observe(section);
});

// Special Observer for History Section elements
const historyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.history-animate').forEach(el => {
    historyObserver.observe(el);
});
