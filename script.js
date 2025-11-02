document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('#main-nav');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            document.body.classList.toggle('nav-open');
        });
    }
    if (mainNav) {
        mainNav.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                document.body.classList.remove('nav-open');
            }
        });
    }
    const themeToggle = document.querySelector('#theme-toggle');
    let userSettings = {
        theme: 'light'
    };
    const settingsString = localStorage.getItem('userSettings');
    if (settingsString) {
        try {
            userSettings = JSON.parse(settingsString);
        } catch (e) {
            console.error("Could not parse user settings:", e);
        }
    }
    if (userSettings.theme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggle) {
            themeToggle.checked = true;
        }
    }
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            userSettings.theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
            localStorage.setItem('userSettings', JSON.stringify(userSettings));
        });
    }
    function buildProjectCards(projectData) {
        const projectGrid = document.querySelector('.project-grid');
        if (!projectGrid) return;

        projectGrid.innerHTML = '';

        projectData.forEach(project => {
            const tagsHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            const demoBtn = project.demoLink
                ? `<a href="${project.demoLink}" target="_blank" class="cta-button-small">Live Demo</a>`
                : '';
            
            const sourceBtn = project.sourceLink
                ? `<a href="${project.sourceLink}" target="_blank" class="cta-button-small secondary">Source Code</a>`
                : '';
            const cardHTML = `
                <div class="project-card">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        ${tagsHTML}
                    </div>
                    <div class="project-links">
                        ${demoBtn}
                        ${sourceBtn}
                    </div>
                </div>
            `;
            
            projectGrid.innerHTML += cardHTML;
        });
    }
    async function loadProjectsAndInitAnimations() {
        try {
            const response = await fetch('projects.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const projectData = await response.json();
            buildProjectCards(projectData);
            initScrollAnimations();

        } catch (error) {
            console.error("Could not fetch or load projects:", error);
            initScrollAnimations();
        }
    }
    loadProjectsAndInitAnimations();
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    const scrollTopBtn = document.querySelector('#scroll-top-btn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.main-navigation a[href^="#"]'); 

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.6 
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                });
                const activeLink = document.querySelector(`.main-navigation a[href*="${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active-link');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });
    function initScrollAnimations() {
        const fadeElements = document.querySelectorAll('.skill-category, .project-card, .education-entry, .awards-list li, .cta-section');

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 }); 
        fadeElements.forEach(el => {
            el.classList.add('fade-in-section'); 
            scrollObserver.observe(el);
        });
    }

});