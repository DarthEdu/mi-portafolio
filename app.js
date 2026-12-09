// ═══════════════════════════════════════════════════════════════
// 1. DATOS DEL PORTAFOLIO (fuente de verdad del contenido)
// ═══════════════════════════════════════════════════════════════
const portfolioData = {
    experience: [
        {
            company: "PLUX",
            role: "Soporte Técnico",
            status: "Actual",
            description: "Participación en el desarrollo e integración de los servicios tecnológicos de PLUX, brindando soporte técnico relacionado con las integraciones y contribuyendo al funcionamiento de las soluciones implementadas.",
            activities: [
                "Desarrollo e integración de los servicios de PLUX.",
                "Soporte técnico de integraciones."
            ],
            technologies: []
        },
        {
            company: "Madison Sporting Club",
            role: "Desarrollador de Software Junior",
            status: "Actual",
            description: "Desarrollo de soluciones digitales para Madison Sporting Club, incluyendo la página web oficial y aplicaciones internas orientadas a facilitar y optimizar diferentes procesos del club.",
            activities: [
                "Desarrollo de la página web oficial del club.",
                "Desarrollo de aplicaciones internas para apoyar los procesos y necesidades operativas del club."
            ],
            technologies: ["Reflex", "PostgreSQL", "React", "Next.js"]
        }
    ],
    services: [
        {
            icon: "fa-globe",
            title: "Desarrollo web",
            description: "Creación de sitios web y aplicaciones adaptadas a las necesidades de cada organización."
        },
        {
            icon: "fa-mobile-screen-button",
            title: "Desarrollo de aplicaciones",
            description: "Implementación de herramientas digitales para procesos internos y necesidades específicas."
        },
        {
            icon: "fa-database",
            title: "Backend y bases de datos",
            description: "Desarrollo de lógica de negocio, servicios y gestión de información."
        },
        {
            icon: "fa-plug-circle-bolt",
            title: "Integración de servicios",
            description: "Conexión e integración de plataformas, APIs y servicios externos."
        },
        {
            icon: "fa-screwdriver-wrench",
            title: "Soporte técnico e integración",
            description: "Asistencia técnica para el funcionamiento y la integración de soluciones tecnológicas."
        }
    ],
    skills: [
        {
            category: "Frontend",
            items: [
                { name: "HTML", icon: "fa-html5", iconPrefix: "fab" },
                { name: "CSS", icon: "fa-css3-alt", iconPrefix: "fab" },
                { name: "JavaScript", icon: "fa-js", iconPrefix: "fab" },
                { name: "React", icon: "fa-react", iconPrefix: "fab" },
                { name: "Next.js", icon: "fa-n", iconPrefix: "fas" }
            ]
        },
        {
            category: "Backend",
            items: [
                { name: "Node.js", icon: "fa-node-js", iconPrefix: "fab" },
                { name: "Express", icon: "fa-server", iconPrefix: "fas" },
                { name: "Python", icon: "fa-python", iconPrefix: "fab" }
            ]
        },
        {
            category: "Bases de datos",
            items: [
                { name: "PostgreSQL", icon: "fa-database", iconPrefix: "fas" },
                { name: "Appwrite", icon: "fa-layer-group", iconPrefix: "fas" },
                { name: "Supabase", icon: "fa-bolt", iconPrefix: "fas" }
            ]
        },
        {
            category: "Desarrollo móvil",
            items: [
                { name: "Flutter", icon: "fa-mobile-screen", iconPrefix: "fas" },
                { name: "Kotlin", icon: "fa-android", iconPrefix: "fab" }
            ]
        },
        {
            category: "Herramientas y tecnologías",
            items: [
                { name: "Git", icon: "fa-git-alt", iconPrefix: "fab" },
                { name: "GitHub", icon: "fa-github", iconPrefix: "fab" },
                { name: "Docker", icon: "fa-docker", iconPrefix: "fab" },
                { name: "Linux", icon: "fa-linux", iconPrefix: "fab" }
            ]
        }
    ],
    projects: [
        {
            title: "ESFOTalk",
            description: "Aplicación móvil tipo red social orientada a la comunidad estudiantil, diseñada para facilitar la interacción y comunicación entre estudiantes.",
            solution: "Implementación de una app móvil con autenticación y gestión de contenido usando Flutter y Appwrite.",
            technologies: ["Flutter", "Appwrite"],
            repo: "https://github.com/DarthEdu/ESFOTalk"
        },
        {
            title: "GarraDragon",
            description: "Necesidad de gestionar y registrar aportaciones de forma organizada mediante un servicio backend.",
            solution: "Desarrollo de una API REST para la gestión de aportaciones, con lógica de negocio y persistencia de datos.",
            technologies: ["Node.js", "MongoDB", "JWT"],
            repo: "https://github.com/DarthEdu/GarraDragon"
        },
        {
            title: "TopoTrackApp",
            description: "Aplicación móvil para generar formas geométricas y trabajar con ubicación en tiempo real junto a otros usuarios.",
            solution: "Implementación de funcionalidades de geolocalización y colaboración en tiempo real para la creación de formas en un contexto compartido.",
            technologies: ["Flutter", "Geolocalización", "Tiempo real"],
            repo: "https://github.com/DarthEdu/TopoTrackApp"
        },
        {
            title: "Backend-VETGR3",
            description: "Proyecto académico orientado a practicar la construcción de un backend para un sistema de gestión.",
            solution: "Desarrollo de la lógica del servidor y endpoints para soportar las operaciones del sistema.",
            technologies: ["Node.js", "Backend"],
            repo: "https://github.com/DarthEdu/Backend-VETGR3"
        },
        {
            title: "Frontend-VETGR3",
            description: "Interfaz web de práctica para un sistema de veterinaria, enfocada en presentar la información y las acciones del sistema.",
            solution: "Construcción de una interfaz frontend que consume y muestra la funcionalidad del sistema de forma clara.",
            technologies: ["React", "CSS", "HTML"],
            repo: "https://github.com/DarthEdu/Frontend-VETGR3"
        },
        {
            title: "Buho-Turismo",
            description: "Aplicación móvil orientada a descubrir y compartir sitios de interés mediante información y ubicación.",
            solution: "Desarrollo de una app tipo red social que permite marcar sitios y mostrar información con coordenadas en tiempo real.",
            technologies: ["Móvil", "Geolocalización", "Tiempo real"],
            repo: "https://github.com/DarthEdu/Buho-Turismo"
        }
    ],
    certificates: [
        { id: "44bb89a2-fc2d-46d4-b5a3-17f22c692b31" },
        { id: "1c6b4d7e-5c6f-4f18-a5a6-279008cbcd32" },
        { id: "5d9422a5-dbc1-4659-985b-4f4f2e9d3346" },
        { id: "21f32ee9-0fed-4d6f-ac45-f7ff0f8a23e0" },
        { id: "86bbf5a5-4976-47f4-b29c-9617410fb4bb" },
        { id: "ea214f91-4056-4374-9835-72dd9ce5830f" },
        { id: "7df1957f-1e04-45e0-afeb-bc5af7d85646" },
        { id: "9cb30c9c-f8f2-49ac-abb1-20878fc4d9e3" }
    ]
};

// ═══════════════════════════════════════════════════════════════
// 2. RENDERIZADO DE EXPERIENCIA
// ═══════════════════════════════════════════════════════════════
function renderExperience() {
    const container = document.getElementById('experience-container');
    if (!container) return;
    container.innerHTML = '';

    portfolioData.experience.forEach((item) => {
        const activitiesHTML = item.activities.map(act => `<li>${act}</li>`).join('');
        const techHTML = item.technologies.length
            ? `<div class="experience-card__tech">
                    <span class="experience-card__tech-label">Tecnologías:</span>
                    <div class="tag-list">
                        ${item.technologies.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
               </div>`
            : '';

        const card = document.createElement('article');
        card.className = 'experience-card';
        card.innerHTML = `
            <div class="experience-card__top">
                <div class="experience-card__icon" aria-hidden="true">
                    <i class="fas fa-briefcase"></i>
                </div>
                <div class="experience-card__meta">
                    <p class="experience-card__company">${item.company}</p>
                    <h3 class="experience-card__role">${item.role}</h3>
                </div>
                ${item.status ? `<span class="experience-card__badge">${item.status}</span>` : ''}
            </div>
            <p class="experience-card__description">${item.description}</p>
            <div class="experience-card__block">
                <p class="experience-card__block-title">Actividades</p>
                <ul class="experience-card__list">${activitiesHTML}</ul>
            </div>
            ${techHTML}
        `;
        container.appendChild(card);
    });
}

// ═══════════════════════════════════════════════════════════════
// 3. RENDERIZADO DE SERVICIOS
// ═══════════════════════════════════════════════════════════════
function renderServices() {
    const container = document.getElementById('services-container');
    if (!container) return;
    container.innerHTML = '';

    portfolioData.services.forEach((service) => {
        const card = document.createElement('article');
        card.className = 'service-card';
        card.innerHTML = `
            <div class="service-card__icon" aria-hidden="true">
                <i class="fas ${service.icon}"></i>
            </div>
            <h3 class="service-card__title">${service.title}</h3>
            <p class="service-card__description">${service.description}</p>
        `;
        container.appendChild(card);
    });
}

// ═══════════════════════════════════════════════════════════════
// 4. RENDERIZADO DE HABILIDADES (Skills)
// ═══════════════════════════════════════════════════════════════
function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;
    container.innerHTML = '';

    portfolioData.skills.forEach(skillCategory => {
        const itemsHTML = skillCategory.items.map(skill => {
            const prefix = skill.iconPrefix || 'fas';
            const iconHTML = skill.icon ? `<i class="skill-item__icon ${prefix} ${skill.icon}" aria-hidden="true"></i>` : '';
            return `
                <div class="skill-item">
                    ${iconHTML}
                    <span class="skill-item__name">${skill.name}</span>
                </div>
            `;
        }).join('');

        const categoryHTML = `
            <div class="col-12 col-md-6 col-xl-4 skills__category">
                <div class="skills__category-card">
                    <h3 class="skills__category-title">${skillCategory.category}</h3>
                    <div class="skills__list">
                        ${itemsHTML}
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += categoryHTML;
    });
}

// ═══════════════════════════════════════════════════════════════
// 5. RENDERIZADO DE PROYECTOS (Projects)
// ═══════════════════════════════════════════════════════════════
function renderProjects() {
    const container = document.getElementById('proyectos-container');
    if (!container) return;
    container.innerHTML = '';

    portfolioData.projects.forEach(project => {
        const techHTML = (project.technologies || []).map(t => `<span class="tag">${t}</span>`).join('');
        const demoLink = project.demo
            ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="project-card__link project-card__link--secondary">
                    <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    <span>Ver demo</span>
               </a>`
            : '';

        const projectHTML = `
            <article class="project-card">
                <div class="project-card__inner">
                    <div class="project-card__top">
                        <div class="project-card__icon" aria-hidden="true">
                            <i class="fas fa-folder-open"></i>
                        </div>
                        <div class="project-card__links-top">
                            ${project.repo ? `
                                <a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="project-card__icon-link" aria-label="Ver repositorio de ${project.title} en GitHub" title="Ver en GitHub">
                                    <i class="fab fa-github" aria-hidden="true"></i>
                                </a>` : ''}
                        </div>
                    </div>
                    <h3 class="project-card__title">${project.title}</h3>
                    <p class="project-card__description">${project.description}</p>
                    ${project.solution ? `<p class="project-card__solution"><span class="project-card__solution-label">Solución:</span> ${project.solution}</p>` : ''}
                    <div class="project-card__footer">
                        <div class="project-card__tags tag-list" aria-label="Tecnologías usadas">
                            ${techHTML}
                        </div>
                        <div class="project-card__actions">
                            ${project.repo ? `
                                <a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="project-card__link">
                                    <i class="fab fa-github" aria-hidden="true"></i>
                                    <span>Repositorio</span>
                                </a>` : ''}
                            ${demoLink}
                        </div>
                    </div>
                </div>
            </article>
        `;
        container.innerHTML += projectHTML;
    });
}

// ═══════════════════════════════════════════════════════════════
// 6. RENDERIZADO DE CERTIFICADOS (Credly)
// ═══════════════════════════════════════════════════════════════
function renderCertificates() {
    const container = document.getElementById('certificados-container');
    if (!container) return;
    container.innerHTML = '';

    portfolioData.certificates.forEach(cert => {
        const certHTML = `
            <div class="certificate">
                <div data-iframe-width="150"
                     data-iframe-height="270"
                     data-share-badge-id="${cert.id}"
                     data-share-badge-host="https://www.credly.com">
                </div>
            </div>
        `;
        container.innerHTML += certHTML;
    });

    // Inject Credly script dynamically (once)
    if (!document.querySelector('script[src*="credly.com/assets/utilities/embed.js"]')) {
        const script = document.createElement('script');
        script.type = 'text/javascript';
        script.async = true;
        script.src = 'https://cdn.credly.com/assets/utilities/embed.js';
        document.body.appendChild(script);
    }
}

// ═══════════════════════════════════════════════════════════════
// 7. THEME TOGGLE (Modo Claro/Oscuro)
// ═══════════════════════════════════════════════════════════════
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    const toggleBtn = document.getElementById('theme-toggle');
    const header = document.getElementById('main-header');

    if (toggleBtn) {
        const isLight = theme === 'light';
        toggleBtn.innerHTML = isLight
            ? '<i class="fas fa-sun" aria-hidden="true"></i>'
            : '<i class="fas fa-moon" aria-hidden="true"></i>';
        toggleBtn.setAttribute('aria-label', isLight ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro');
        toggleBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    }

    if (header) {
        header.classList.toggle('navbar-light', theme === 'light');
        header.classList.toggle('navbar-dark', theme !== 'light');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'light' ? '#F4F6F8' : '#10151D');
    }
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
}

// ═══════════════════════════════════════════════════════════════
// 8. NAVEGACIÓN (cierre de menú móvil al navegar)
// ═══════════════════════════════════════════════════════════════
function initNavigation() {
    const navLinks = document.querySelectorAll('.header__nav-link[href^="#"]');
    const navCollapse = document.getElementById('navbarNav');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navCollapse && navCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
                const instance = bootstrap.Collapse.getInstance(navCollapse);
                if (instance) instance.hide();
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// 9. INICIALIZACIÓN
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderExperience();
    renderServices();
    renderSkills();
    renderProjects();
    renderCertificates();
    initNavigation();

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);
});
