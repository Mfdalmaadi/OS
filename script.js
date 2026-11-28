/* ============================================================
   WINDOWS 11 PORTFOLIO OS — COMPLETE SCRIPT ENGINE
   El Moufaddal Maadi | Full-Stack Developer & Automation
   ============================================================ */

let fr = false;
let hasShownStartupWelcome = false;
let currentGameTab = 'minesweeper';
let zIndexCounter = 100;
let windowOffset = 0;

// Project detail modal opener
function openProjectDetail(projectKey) {
  const detailApp = 'detail_' + projectKey;
  if (apps[detailApp]) {
    openApp(detailApp);
  }
}

// Translation helper: English (a) / French (b)
const t = (a, b) => {
  try {
    const saved = localStorage.getItem("mfdal_os_lang");
    if (saved === "fr") fr = true;
    else if (saved === "en") fr = false;
  } catch (e) {}
  return fr ? b : a;
};

/* ------------------------------------------------------------
   Toast Notifications System
   ------------------------------------------------------------ */
function showToast(message, icon = "✓", title = "Windows 11 System") {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toast-msg");
  const titleEl = document.getElementById("toast-title");
  const iconEl = document.getElementById("toast-icon");
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  if (titleEl) titleEl.textContent = title;
  if (iconEl) iconEl.textContent = icon;

  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4500);
}

function dismissToast() {
  const toast = document.getElementById("toast");
  if (toast) toast.classList.remove("show");
}

/* ------------------------------------------------------------
   Clipboard Helper
   ------------------------------------------------------------ */
function copyText(text, label = "Item") {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast(
        `${label} ${t("copied to clipboard!", "copié dans le presse-papier !")}`,
        "📋",
      );
    })
    .catch(() => {
      showToast(text, "📋");
    });
}

/* ------------------------------------------------------------
   Photo Lightbox Modal
   ------------------------------------------------------------ */
function openLightbox(imgSrc, title = "", subtitle = "") {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  const subEl = document.getElementById("lightbox-subtitle");
  if (!lb || !img) return;

  img.src = imgSrc;
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = subtitle;
  lb.classList.add("active");
}

function closeLightbox(e) {
  if (e && e.target.classList.contains("photo-lightbox-card")) return;
  const lb = document.getElementById("lightbox");
  if (lb) lb.classList.remove("active");
}

/* ------------------------------------------------------------
   Category Filtering for Projects
   ------------------------------------------------------------ */
function filterProjects(category, btnElement) {
  const projectCards = document.querySelectorAll(".project-card-modern");
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((b) => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  projectCards.forEach((card) => {
    const cardCat = card.dataset.category || "";
    const cardType = card.dataset.type || "";
    if (category === "all") {
      card.style.display = "flex";
    } else if (category === "resume" && cardType === "resume") {
      card.style.display = "flex";
    } else if (category === "progress" && cardType === "progress") {
      card.style.display = "flex";
    } else if (cardCat.toLowerCase().includes(category.toLowerCase())) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

/* ------------------------------------------------------------
   Taskbar Search & Start Menu Search Handling
   ------------------------------------------------------------ */
function focusSearch() {
  const menu = document.getElementById("startmenu");
  if (menu) {
    menu.classList.add("open");
    const input = document.getElementById("start-search-input");
    if (input) input.focus();
  }
}

function onTaskbarSearch(query) {
  const menu = document.getElementById("startmenu");
  if (menu && !menu.classList.contains("open")) {
    menu.classList.add("open");
  }
  const startInput = document.getElementById("start-search-input");
  if (startInput && startInput.value !== query) {
    startInput.value = query;
  }
  filterStartMenu(query);
}

function filterStartMenu(query) {
  const q = (query || "").toLowerCase();
  const pinnedBtns = document.querySelectorAll(
    "#start-pinned-list .start-app-btn",
  );
  pinnedBtns.forEach((btn) => {
    const text = btn.textContent.toLowerCase();
    btn.style.display = text.includes(q) ? "flex" : "none";
  });
}

/* ------------------------------------------------------------
   Applications Registry & Content Definitions
   ------------------------------------------------------------ */
const apps = {
  about: [
    () => t("About Me — El Moufaddal Maadi", "À Propos — El Moufaddal Maadi"),
    "👤",
    () => `
      <div class="section-header">
        <span class="section-badge">01 / PROFILE</span>
        <h2 class="section-title">${t("El Moufaddal Maadi", "El Moufaddal Maadi")}</h2>
        <p class="section-desc">${t("Full-Stack Developer — Tangier, Morocco.", "Développeur Full-Stack — Tanger, Maroc.")}</p>
      </div>

      <!-- Hero Profile Card -->
      <div class="about-hero-card">
        <div class="about-avatar-wrap">
          <img src="assets/pic1.jpeg" alt="El Moufaddal Maadi" class="about-avatar-img" onclick="openLightbox('assets/pic1.jpeg', 'El Moufaddal Maadi', 'Full-Stack Developer')">
          <div class="status-pill">
            <span class="status-dot"></span>
            <span>${t("Available for hire", "Disponible")}</span>
          </div>
        </div>
        <div class="about-info">
          <h2>El Moufaddal Maadi</h2>
          <span class="role-text">Full-Stack Developer &bull; Automation &amp; Infrastructure</span>

          <!-- SINGLE PRO PARAGRAPH DIRECTLY FROM CV -->
          <div class="about-single-paragraph-box">
            <p style="margin-bottom: 10px;">
              ${t(
                "I'm El Moufaddal Maadi, a Full Stack Developer from Tangier, Morocco, with a background in Computer Engineering and Web Development.",
                "Je suis El Moufaddal Maadi, Développeur Full Stack basé à Tanger, Maroc, avec une formation en Génie Informatique et Développement Web."
              )}
            </p>
            <p style="margin-bottom: 10px;">
              ${t(
                "My academic journey includes a Specialized Technician diploma in Digital Development – Web Full Stack from OFPPT, followed by a Licence in Engineering Sciences, specializing in Computer Engineering, from HIGH-TECH in Rabat.",
                "Mon parcours académique comprend un diplôme de Technicien Spécialisé en Développement Digital – Web Full Stack de l'OFPPT, suivi d'une Licence en Sciences de l'Ingénieur, spécialité Génie Informatique, à HIGH-TECH Rabat."
              )}
            </p>
            <p style="margin-bottom: 10px;">
              ${t(
                "I started building my experience through web development, working with technologies such as React, Laravel, Node.js, and Python. Since then, I've also gained professional experience in technical automation and infrastructure at Web Media Networks, where I worked on data processing, workflow automation, email systems, and technical troubleshooting.",
                "J'ai commencé à développer mon expérience à travers le développement web, avec des technologies comme React, Laravel, Node.js et Python. J'ai ensuite acquis une solide expérience professionnelle en automatisation technique et infrastructure chez Web Media Networks, travaillant sur le traitement de données, l'automatisation de workflows, les systèmes email et la résolution d'incidents techniques."
              )}
            </p>
            <p style="margin-bottom: 0;">
              ${t(
                "Alongside my professional experience, I've worked on projects ranging from full-stack platforms and REST APIs to applications integrating machine learning. I value clean implementation, understanding how systems work, and continuously improving my approach to software development.",
                "En parallèle de mon expérience professionnelle, j'ai conçu des projets allant de plateformes full-stack et d'APIs REST jusqu'à des applications intégrant l'apprentissage automatique. J'accorde une grande importance à l'élégance du code, à la compréhension approfondie du fonctionnement des systèmes et à l'amélioration continue de ma pratique de l'ingénierie logicielle."
              )}
            </p>
          </div>

          <!-- Compact contact meta -->
          <div class="about-meta-row">
            <span class="about-meta-tag">📍 Tanger, Boukhalef</span>
            <span class="about-meta-tag" onclick="copyText('maadimfdal@gmail.com', 'Email')" style="cursor:pointer;">✉ maadimfdal@gmail.com</span>
            <a href="tel:+212631361235" class="about-meta-tag">☎ +212 631 361 235</a>
            <a href="https://github.com/Mfdalmaadi" target="_blank" rel="noreferrer" class="about-meta-tag">🐙 GitHub</a>
            <a href="https://www.linkedin.com/in/el-moufaddal-maadi-79113431b/" target="_blank" rel="noreferrer" class="about-meta-tag">💼 LinkedIn</a>
          </div>
        </div>
      </div>

      <!-- Compact Tech Stack -->
      <div class="about-stack-section">
        <span class="about-stack-label">${t("Tech Stack", "Stack Technique")}</span>
        <div class="about-stack-pills">
          <span class="tech-pill">React.js</span><span class="tech-pill">Laravel</span><span class="tech-pill">FastAPI</span>
          <span class="tech-pill">Node.js</span><span class="tech-pill">Python</span><span class="tech-pill">MySQL</span>
          <span class="tech-pill">Docker</span><span class="tech-pill">Git</span><span class="tech-pill">Scikit-learn</span>
          <span class="tech-pill">Spring Boot</span><span class="tech-pill">MongoDB</span><span class="tech-pill">JWT / REST</span>
        </div>
      </div>

      <!-- Compact highlight cards -->
      <div class="about-highlights-row">
        <div class="about-highlight-card">
          <span class="highlight-icon">♜</span>
          <div><b>Web Media Networks</b><small>Automation Analyst · 08/2025–08/2026, Tanger</small></div>
        </div>
        <div class="about-highlight-card">
          <span class="highlight-icon">🌐</span>
          <div><b>HD-Maroc</b><small>Web Dev Intern · 04/2025–05/2025, Tanger</small></div>
        </div>
        <div class="about-highlight-card">
          <span class="highlight-icon">🎓</span>
          <div><b>HIGH-TECH Rabat</b><small>Licence Génie Informatique · 2025–2026</small></div>
        </div>
        <div class="about-highlight-card">
          <span class="highlight-icon">🎓</span>
          <div><b>OFPPT NTIC Tanger</b><small>Web Full-Stack · 2023–2025</small></div>
        </div>
      </div>

      <!-- Action buttons -->
      <div style="display:flex; gap:10px; margin-top:20px; flex-wrap:wrap;">
        <button onclick="openApp('projects')" class="btn-project-action btn-primary-action">💻 ${t("View Projects", "Voir Projets")}</button>
        <button onclick="openApp('resume')" class="btn-project-action">📄 ${t("Open Resume PDF", "Ouvrir CV PDF")}</button>
        <button onclick="openApp('contact')" class="btn-project-action">✉ ${t("Contact Me", "Me Contacter")}</button>
      </div>
    `,
  ],

  projects: [
    "Projects — Software Showcase",
    "💻",
    () => `
      <div class="section-header">
        <span class="section-badge">02 / SOFTWARE PORTFOLIO</span>
        <h2 class="section-title">${t("Software Projects", "Projets Logiciels")}</h2>
        <p class="section-desc">${t(
          "Featured platforms from my resume with actual production screenshots, alongside active enterprise systems.",
          "Projets vérifiés issus du CV avec captures réelles, accompagnés d'architectures d'entreprise et d'outils open-source.",
        )}</p>
      </div>

      <!-- Filter Toolbar -->
      <div class="projects-header-toolbar">
        <span style="font-size: 12.5px; color: #94a3b8; font-weight: 600;">
          ${t("Filter:", "Filtrer :")}
        </span>
        <div class="project-filter-buttons">
          <button class="filter-btn active" onclick="filterProjects('all', this)">${t("All (6)", "Tous (6)")}</button>
          <button class="filter-btn" onclick="filterProjects('resume', this)">${t("On My Resume (2)", "Sur le CV (2)")}</button>
          <button class="filter-btn" onclick="filterProjects('progress', this)">${t("In Progress (4)", "En Cours (4)")}</button>
          <button class="filter-btn" onclick="filterProjects('Automation', this)">Automation</button>
          <button class="filter-btn" onclick="filterProjects('Full-Stack', this)">Full-Stack</button>
          <button class="filter-btn" onclick="filterProjects('AI', this)">AI &amp; ML</button>
        </div>
      </div>

      <!-- Responsive Multi-Column Projects Grid -->
      <div class="projects-cards-grid">

        <!-- Project 1: MedPredict AI (ON RESUME) WITH AUTHENTIC IMAGE -->
        <article class="project-card-modern" data-type="resume" data-category="AI, Healthcare, Full-Stack">
          <div class="project-img-banner" onclick="openLightbox('assets/medpredict.jpg', 'MedPredict AI — Clinical Decision Support', 'FastAPI • React • Python • Scikit-learn • SHAP • MySQL')">
            <img src="assets/medpredict.jpg" alt="MedPredict AI Screenshot">
            <span class="img-zoom-badge">🔍 ${t("Click to Expand", "Agrandir")}</span>
          </div>
          <div class="project-card-body">
            <div class="project-badge-bar">
              <span class="project-type-tag tag-resume">✓ ${t("ON RESUME • PRODUCTION", "SUR LE CV • RÉALISÉ")}</span>
              <span class="project-category-pill">FastAPI • React</span>
            </div>
            <h3>MedPredict AI – ${t("AI Medical Diagnosis Platform", "Plateforme d’Aide au Diagnostic Médical")}</h3>
            <p>
              ${t(
                "AI-assisted medical diagnostic platform with FastAPI and React. Designed a secure REST API with JWT authentication and patient/user management. Developed a Random Forest ML model with prediction explainability via SHAP and integrated with MySQL.",
                "Plateforme d’aide au diagnostic basée sur l’IA avec FastAPI et React. Conception d’une API REST sécurisée avec JWT et gestion patients. Modèle Random Forest avec explicabilité via SHAP et persistance MySQL.",
              )}
            </p>
            <ul class="project-feature-list">
              <li>${t("Hospital-ready clinical prediction workflows for 5 diseases: Diabetes, Heart Disease, Kidney Disease, Liver Disease, Parkinson's", "Prédiction clinique pour 5 maladies : Diabète, Cardiaque, Rein, Foie, Parkinson")}</li>
              <li>${t("Secure FastAPI REST API with JWT auth, role-based access (Admin/Doctor/Patient), and full user management", "API REST FastAPI sécurisée avec JWT, rôles Admin/Doctor/Patient et gestion utilisateurs complète")}</li>
              <li>${t("Random Forest ML models per disease with SHAP explainability — doctors see exactly why a prediction was made", "Modèles Random Forest par maladie avec explicabilité SHAP — les médecins voient pourquoi chaque prédiction a été faite")}</li>
              <li>${t("React dashboard with patient records, prediction history, and downloadable diagnostic reports", "Dashboard React avec dossiers patients, historique des prédictions et rapports téléchargeables")}</li>
              <li>${t("Deployed to production — live at medpredect.vercel.app", "Déployé en production — disponible sur medpredect.vercel.app")}</li>
            </ul>
            <div class="project-tags-row">
              <span class="tech-pill">FastAPI</span>
              <span class="tech-pill">React</span>
              <span class="tech-pill">Python</span>
              <span class="tech-pill">Scikit-learn</span>
              <span class="tech-pill">SHAP</span>
              <span class="tech-pill">MySQL</span>
              <span class="tech-pill">JWT</span>
              <span class="tech-pill">🚀 Deployed</span>
            </div>
            <div class="project-card-actions">
              <a href="https://medpredect.vercel.app/dashboard" target="_blank" rel="noreferrer" class="btn-project-action btn-primary-action">
                🌐 ${t("Live Demo", "Démo Live")} ↗
              </a>
              <button class="btn-project-action" onclick="openProjectDetail('medpredict')">
                📋 ${t("Case Study", "Étude de Cas")}
              </button>
              <a href="https://github.com/Mfdalmaadi/medpredect.v.0.1" target="_blank" rel="noreferrer" class="btn-project-action">
                🐙 GitHub ↗
              </a>
            </div>
          </div>
        </article>

        <!-- Project 2: THE GUIDE (ON RESUME) WITH AUTHENTIC IMAGE -->
        <article class="project-card-modern" data-type="resume" data-category="Full-Stack, Web">
          <div class="project-img-banner" onclick="openLightbox('assets/theguide.jpg', 'THE GUIDE — Northern Morocco Tourism Platform', 'React • Laravel • MySQL • Interactive Maps')">
            <img src="assets/theguide.jpg" alt="THE GUIDE Screenshot">
            <span class="img-zoom-badge">🔍 ${t("Click to Expand", "Agrandir")}</span>
          </div>
          <div class="project-card-body">
            <div class="project-badge-bar">
              <span class="project-type-tag tag-resume">✓ ${t("ON RESUME • PRODUCTION", "SUR LE CV • RÉALISÉ")}</span>
              <span class="project-category-pill">React • Laravel</span>
            </div>
            <h3>THE GUIDE – ${t("Northern Morocco Tourism Platform", "Plateforme Touristique Full-Stack")}</h3>
            <p>
              ${t(
                "Full-stack tourism platform dedicated to visitors of Northern Morocco. Architecture of a secure REST API with multi-role authentication. Management dashboards, booking workflows, and interactive regional discovery maps.",
                "Plateforme touristique dédiée aux visiteurs du nord du Maroc. Conception d’une API REST sécurisée avec authentification multi-rôles, tableaux de bord de gestion et cartes interactives.",
              )}
            </p>
            <ul class="project-feature-list">
              <li>${t("Tourism discovery for Northern Morocco — Tangier, Tetouan, Chefchaouen with place listings and reviews", "Découverte touristique : Tanger, Tétouan, Chefchaouen avec fiches lieux et avis")}</li>
              <li>${t("Multi-role REST API: Admin manages content, Guides list services, Tourists explore & book", "API REST multi-rôles : Admin gère le contenu, Guides publient des services, Touristes réservent")}</li>
              <li>${t("Interactive maps, booking workflows, guide profiles, and an admin management dashboard", "Cartes interactives, flux de réservations, profils guides et tableau de bord admin")}</li>
              <li>${t("Laravel backend (MVC + Sanctum auth) with a React SPA frontend — PFA graduation project", "Backend Laravel (MVC + Sanctum) avec frontend React SPA — projet de fin d'année PFA")}</li>
            </ul>
            <div class="project-tags-row">
              <span class="tech-pill">React</span>
              <span class="tech-pill">Laravel</span>
              <span class="tech-pill">MySQL</span>
              <span class="tech-pill">Sanctum</span>
              <span class="tech-pill">API REST</span>
              <span class="tech-pill">Bootstrap</span>
            </div>
            <div class="project-card-actions">
              <button class="btn-project-action btn-primary-action" onclick="openLightbox('assets/theguide.jpg', 'THE GUIDE — Explore the North', 'Chefchaouen & Northern Morocco Discovery')">
                🖼 ${t("View Screenshot", "Voir Capture")}
              </button>
              <button class="btn-project-action" onclick="openProjectDetail('theguide')">
                📋 ${t("Case Study", "Étude de Cas")}
              </button>
              <a href="https://github.com/Ashraf-gitgud/The-Guide-App" target="_blank" rel="noreferrer" class="btn-project-action">
                🐙 GitHub ↗
              </a>
            </div>
          </div>
        </article>

        <!-- In-Progress Project 1: FlowForge -->
        <article class="project-card-modern" data-type="progress" data-category="Full-Stack, Automation, TypeScript">
          <div class="project-card-body">
            <div class="project-badge-bar">
              <span class="project-type-tag tag-progress">⏳ ${t("IN PROGRESS", "EN COURS")}</span>
              <span class="project-category-pill">React Flow • NestJS • BullMQ</span>
            </div>
            <h3>FlowForge – ${t("Visual Workflow Automation Platform", "Plateforme Visuelle d'Automatisation de Workflows")}</h3>
            <p>
              ${t(
                "A visual workflow automation platform that allows users to design, execute, and manage automated processes through an intuitive node-based editor. The platform connects triggers, conditional logic, and external services to automate repetitive tasks and streamline business workflows.",
                "Plateforme visuelle d'automatisation permettant de concevoir, exécuter et piloter des processus automatisés via un éditeur basé sur des nœuds. Connecte déclencheurs, logique conditionnelle et services tiers pour fluidifier les opérations."
              )}
            </p>
            <ul class="project-feature-list">
              <li><b>${t("Visual Builder:", "Constructeur Visuel :")}</b> ${t("Drag-and-drop workflow builder with interactive customizable nodes and execution logic", "Éditeur glisser-déposer interactif avec nœuds personnalisables et logique d'exécution")}</li>
              <li><b>${t("Triggers & Branching:", "Déclencheurs & Branchements :")}</b> ${t("Webhooks, cron/scheduled triggers, conditional branching, and multi-path routing", "Webhooks, déclencheurs planifiés, branchements conditionnels et routage multi-chemins")}</li>
              <li><b>${t("Resilient Execution:", "Exécution Résiliente :")}</b> ${t("Asynchronous task processing via BullMQ & Redis, execution history, automatic retries, and error handling", "Traitement asynchrone avec BullMQ & Redis, historique complet, reprises automatiques et gestion des erreurs")}</li>
              <li><b>${t("Integrations:", "Intégrations :")}</b> ${t("Third-party API connectors, REST webhooks, and extensible execution workers", "Connecteurs API tiers, webhooks REST et workers d'exécution extensibles")}</li>
            </ul>
            <div class="project-tags-row">
              <span class="tech-pill">React.js</span>
              <span class="tech-pill">TypeScript</span>
              <span class="tech-pill">React Flow</span>
              <span class="tech-pill">Node.js</span>
              <span class="tech-pill">NestJS</span>
              <span class="tech-pill">PostgreSQL</span>
              <span class="tech-pill">Redis</span>
              <span class="tech-pill">BullMQ</span>
              <span class="tech-pill">Docker</span>
            </div>
            <div class="project-card-actions">
              <span class="project-status-badge" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:#38bdf8;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);padding:5px 12px;border-radius:20px;font-weight:600;">
                ⚡ ${t("Node-Editor Core in Active Development", "Moteur de Nœuds en Développement Actif")}
              </span>
              <a href="https://github.com/Mfdalmaadi" target="_blank" rel="noreferrer" class="btn-project-action">
                🐙 GitHub ↗
              </a>
            </div>
          </div>
        </article>

        <!-- In-Progress Project 2: Sentinel -->
        <article class="project-card-modern" data-type="progress" data-category="Automation, Infrastructure, Full-Stack">
          <div class="project-card-body">
            <div class="project-badge-bar">
              <span class="project-type-tag tag-progress">⏳ ${t("IN PROGRESS", "EN COURS")}</span>
              <span class="project-category-pill">Node.js • Python • Redis</span>
            </div>
            <h3>Sentinel – ${t("Infrastructure Monitoring & Incident Management", "Supervision d'Infrastructure & Gestion d'Incidents")}</h3>
            <p>
              ${t(
                "A centralized monitoring platform designed to track the health, availability, and performance of servers, websites, and APIs. It provides real-time insights, detects service disruptions, and automates incident notifications to help developers maintain reliable infrastructure.",
                "Plateforme centralisée conçue pour surveiller la santé, la disponibilité et les performances de serveurs, sites et APIs. Fournit des métriques temps réel, détecte les pannes et automatise les alertes d'incidents."
              )}
            </p>
            <ul class="project-feature-list">
              <li><b>${t("Availability & Uptime:", "Disponibilité & Uptime :")}</b> ${t("Website and API availability monitoring with sub-second response-time tracking", "Surveillance continue des sites web et endpoints API avec suivi précis du temps de réponse")}</li>
              <li><b>${t("Server Telemetry:", "Télémétrie Serveur :")}</b> ${t("Lightweight monitoring agent collecting CPU, RAM, and disk utilization metrics", "Agent léger de métriques collectant en continu l'usage CPU, RAM et disque")}</li>
              <li><b>${t("Incident Detection:", "Détection d'Incidents :")}</b> ${t("Automated health checks, threshold alerts, and instant multi-channel incident notifications", "Vérifications d'état automatisées, alertes par seuils et notifications d'incidents instantanées")}</li>
              <li><b>${t("Status Pages:", "Pages de Statut :")}</b> ${t("Historical performance analytics and public-facing real-time service status pages", "Analytique historique des performances et pages d'état publiques en temps réel")}</li>
            </ul>
            <div class="project-tags-row">
              <span class="tech-pill">React.js</span>
              <span class="tech-pill">TypeScript</span>
              <span class="tech-pill">Node.js</span>
              <span class="tech-pill">Express.js</span>
              <span class="tech-pill">Python</span>
              <span class="tech-pill">PostgreSQL</span>
              <span class="tech-pill">Redis</span>
              <span class="tech-pill">Docker</span>
            </div>
            <div class="project-card-actions">
              <span class="project-status-badge" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:#38bdf8;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);padding:5px 12px;border-radius:20px;font-weight:600;">
                📡 ${t("Agent & Telemetry Engine in Progress", "Moteur de Télémétrie & Agent en Cours")}
              </span>
              <a href="https://github.com/Mfdalmaadi" target="_blank" rel="noreferrer" class="btn-project-action">
                🐙 GitHub ↗
              </a>
            </div>
          </div>
        </article>

        <!-- In-Progress Project 3: Nexus -->
        <article class="project-card-modern" data-type="progress" data-category="Full-Stack, Laravel, Enterprise">
          <div class="project-card-body">
            <div class="project-badge-bar">
              <span class="project-type-tag tag-progress">⏳ ${t("IN PROGRESS", "EN COURS")}</span>
              <span class="project-category-pill">Laravel • React • PostgreSQL</span>
            </div>
            <h3>Nexus – ${t("Multi-Tenant Enterprise Resource Planning (ERP)", "ERP Multi-Tenant pour la Gestion d'Entreprise")}</h3>
            <p>
              ${t(
                "A modular business management platform designed to centralize and streamline company operations. It brings together essential business processes, including customer relationship management, human resources, inventory, procurement, and financial management within a unified, multi-tenant environment.",
                "Plateforme modulaire de gestion d'entreprise centralisant l'ensemble des opérations métiers : CRM, gestion des ressources humaines, stocks, achats et comptabilité dans une architecture multi-tenant sécurisée."
              )}
            </p>
            <ul class="project-feature-list">
              <li><b>${t("Multi-Tenant Architecture:", "Architecture Multi-Tenant :")}</b> ${t("Multi-company isolation, granular RBAC permissions, and comprehensive activity audit logs", "Isolation stricte par entreprise, permissions fines par rôles (RBAC) et journaux d'audit complets")}</li>
              <li><b>${t("Operations Management:", "Gestion des Opérations :")}</b> ${t("Customer relationship management (CRM), employee directory, and attendance management", "CRM complet, gestion des collaborateurs et suivi des présences")}</li>
              <li><b>${t("Supply Chain & Stocks:", "Stocks & Approvisionnements :")}</b> ${t("Inventory tracking, suppliers catalog, and end-to-end purchase order workflows", "Gestion précise des stocks, référentiel fournisseurs et flux de commandes d'achat")}</li>
              <li><b>${t("Finance & Analytics:", "Finance & Analytique :")}</b> ${t("Invoicing, expense tracking, and unified business intelligence dashboards", "Facturation automatisée, suivi des dépenses et tableaux de bord analytiques intégrés")}</li>
            </ul>
            <div class="project-tags-row">
              <span class="tech-pill">React.js</span>
              <span class="tech-pill">TypeScript</span>
              <span class="tech-pill">Laravel</span>
              <span class="tech-pill">PHP</span>
              <span class="tech-pill">PostgreSQL</span>
              <span class="tech-pill">Redis</span>
              <span class="tech-pill">Docker</span>
            </div>
            <div class="project-card-actions">
              <span class="project-status-badge" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:#38bdf8;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);padding:5px 12px;border-radius:20px;font-weight:600;">
                🏢 ${t("Core Modules & Tenant Engine in Build", "Modules Métiers & Moteur Multi-Tenant en Cours")}
              </span>
              <a href="https://github.com/Mfdalmaadi" target="_blank" rel="noreferrer" class="btn-project-action">
                🐙 GitHub ↗
              </a>
            </div>
          </div>
        </article>

        <!-- Project 6: TaskFlow — Laravel REST API -->
        <article class="project-card-modern" data-type="progress" data-category="Full-Stack, Laravel, Backend">
          <div class="project-card-body">
            <div class="project-badge-bar">
              <span class="project-type-tag tag-progress">⏳ ${t("IN PROGRESS", "EN COURS")}</span>
              <span class="project-category-pill">Laravel 12 · REST API</span>
            </div>
            <h3>TaskFlow – ${t("Team Task Management API", "API de Gestion de Tâches d'Équipe")}</h3>
            <p>
              ${t(
                "A production-grade Laravel 12 REST API for team task management. Handles multi-team membership, role-based permissions, Kanban boards with safe concurrent card moves, automatic task numbering, and a full activity history log.",
                "API REST Laravel 12 de niveau production pour la gestion de tâches en équipe. Gestion multi-équipes, permissions basées sur les rôles, tableaux Kanban avec déplacements concurrents sécurisés, numérotation automatique des tâches et journal d'activité complet.",
              )}
            </p>
            <ul class="project-feature-list">
              <li>${t("Teams & roles: invite by email, per-membership roles, full policy layer for every action", "Équipes & rôles : invitation par email, rôles par adhésion, couche de politiques complète")}</li>
              <li>${t("Kanban board with drag-and-drop endpoint using DB row locking to prevent race conditions", "Tableau Kanban avec endpoint de déplacement utilisant le verrouillage de lignes DB pour éviter les conflits")}</li>
              <li>${t("40+ endpoints — auth, teams, invitations, workspaces, tasks, subtasks, labels, assignees", "40+ endpoints — auth, équipes, invitations, espaces, tâches, sous-tâches, labels, assignés")}</li>
              <li>${t("Layered architecture: middleware → form requests → thin controllers → services → policies → API resources", "Architecture en couches : middleware → form requests → contrôleurs minces → services → politiques → ressources API")}</li>
            </ul>
            <div class="project-tags-row">
              <span class="tech-pill">Laravel 12</span>
              <span class="tech-pill">PHP 8.2</span>
              <span class="tech-pill">MySQL</span>
              <span class="tech-pill">Sanctum</span>
              <span class="tech-pill">REST API</span>
              <span class="tech-pill">Postman</span>
              <span class="tech-pill">Docker</span>
              <span class="tech-pill">React (planned)</span>
            </div>
            <div class="project-card-actions">
              <button class="btn-project-action btn-primary-action" onclick="openProjectDetail('taskflow')">
                📋 ${t("Full Case Study", "Étude de Cas Complète")}
              </button>
              <span class="project-status-badge" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:#fbbf24;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.3);padding:5px 12px;border-radius:20px;font-weight:600;">
                ⚙ ${t("Backend Complete · Frontend Next", "Backend Terminé · Frontend Prochain")}
              </span>
            </div>
          </div>
        </article>

      </div>
    `,
  ],

  detail_medpredict: [
    () => t("MedPredict AI — Case Study", "MedPredict AI — Étude de Cas"),
    "🩺",
    () => `
      <div class="section-header">
        <span class="section-badge">CASE STUDY · AI MEDICAL PLATFORM</span>
        <h2 class="section-title">MedPredict AI</h2>
        <p class="section-desc">${t("Full-stack AI clinical diagnostic platform — deployed to production.", "Plateforme IA de diagnostic clinique full-stack — déployée en production.")}</p>
      </div>
      <div class="case-study-body">
        <div class="case-block">
          <h4 class="case-block-title">🎯 ${t("The Problem", "Le Problème")}</h4>
          <p>${t("Doctors and medical interns struggle to get quick, reliable risk assessments for common diseases. Manual diagnosis is slow and prone to bias. The goal was an AI-powered tool that gives instant predictions with transparent explanations.", "Les médecins peinent à obtenir rapidement des évaluations fiables pour les maladies courantes. Le diagnostic manuel est lent et sujet aux biais. L'objectif était un outil IA offrant des prédictions instantanées avec des explications transparentes.")}</p>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">🧠 ${t("What It Does", "Ce Qu'il Fait")}</h4>
          <ul class="case-list">
            <li>${t("Predicts 5 diseases: Diabetes, Heart Disease, Kidney Disease, Liver Disease, Parkinson's", "Prédit 5 maladies : Diabète, Cardiaque, Rein, Foie, Parkinson")}</li>
            <li>${t("Random Forest ML models trained per disease, achieving high accuracy on validated datasets", "Modèles Random Forest par maladie, entraînés sur des jeux de données validés")}</li>
            <li>${t("SHAP explainability layer: each prediction shows which medical features drove the result", "Couche d'explicabilité SHAP : chaque prédiction montre quels paramètres ont influencé le résultat")}</li>
            <li>${t("JWT-secured FastAPI backend with Admin, Doctor, and Patient roles", "Backend FastAPI sécurisé par JWT avec rôles Admin, Doctor et Patient")}</li>
            <li>${t("React SPA dashboard: patient records, prediction history, downloadable diagnostic reports", "Dashboard React SPA : dossiers patients, historique des prédictions, rapports téléchargeables")}</li>
          </ul>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">⚡ ${t("Technical Highlights", "Points Techniques Clés")}</h4>
          <ul class="case-list">
            <li>${t("FastAPI async endpoints with SQLAlchemy ORM and MySQL persistence", "Endpoints FastAPI asynchrones avec ORM SQLAlchemy et persistance MySQL")}</li>
            <li>${t("Scikit-learn pipelines: data preprocessing, feature scaling, model training, and serialization", "Pipelines Scikit-learn : prétraitement, normalisation, entraînement et sérialisation")}</li>
            <li>${t("SHAP integration for per-prediction feature importance — real clinical explainability", "Intégration SHAP pour l'importance des features par prédiction — explicabilité clinique réelle")}</li>
            <li>${t("React frontend with protected routes, Axios interceptors, and responsive UI", "Frontend React avec routes protégées, intercepteurs Axios et UI responsive")}</li>
            <li>${t("Deployed on Vercel (frontend) with live production access", "Déployé sur Vercel (frontend) avec accès production")}</li>
          </ul>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">📦 ${t("Tech Stack", "Stack Technique")}</h4>
          <div class="project-tags-row" style="margin-top:10px;">
            <span class="tech-pill">FastAPI</span><span class="tech-pill">Python 3.11</span>
            <span class="tech-pill">React.js</span><span class="tech-pill">Scikit-learn</span>
            <span class="tech-pill">SHAP</span><span class="tech-pill">MySQL</span>
            <span class="tech-pill">SQLAlchemy</span><span class="tech-pill">JWT</span>
            <span class="tech-pill">Vercel</span>
          </div>
        </div>
        <div class="case-actions-row" style="margin-top:22px; display:flex; gap:12px; flex-wrap:wrap;">
          <a href="https://medpredect.vercel.app/dashboard" target="_blank" rel="noreferrer" class="btn-project-action btn-primary-action">🌐 ${t("Live Demo", "Démo Live")} ↗</a>
          <a href="https://github.com/Mfdalmaadi/medpredect.v.0.1" target="_blank" rel="noreferrer" class="btn-project-action">🐙 GitHub ↗</a>
          <button onclick="openLightbox('assets/medpredict.jpg', 'MedPredict AI Dashboard', 'Clinical prediction & patient management')" class="btn-project-action">🖼 ${t("Screenshot", "Capture")}</button>
        </div>
      </div>
    `,
  ],

  detail_theguide: [
    () => t("THE GUIDE — Case Study", "THE GUIDE — Étude de Cas"),
    "🗺",
    () => `
      <div class="section-header">
        <span class="section-badge">CASE STUDY · PFA GRADUATION PROJECT</span>
        <h2 class="section-title">THE GUIDE</h2>
        <p class="section-desc">${t("Full-stack tourism platform for Northern Morocco — PFA final-year project.", "Plateforme touristique full-stack pour le nord du Maroc — Projet de Fin d'Année.")}</p>
      </div>
      <div class="case-study-body">
        <div class="case-block">
          <h4 class="case-block-title">🎯 ${t("The Idea", "L'Idée")}</h4>
          <p>${t("Northern Morocco — Tangier, Tetouan, Chefchaouen — lacks a unified digital platform for tourists to discover places, book guides, and plan trips. THE GUIDE bridges that gap with a full-stack web platform serving tourists, local guides, and administrators.", "Le nord du Maroc manque d'une plateforme numérique unifiée pour découvrir des lieux, réserver des guides et planifier des voyages. THE GUIDE comble ce vide avec une application full-stack pour touristes, guides locaux et administrateurs.")}</p>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">🧩 ${t("What It Does", "Ce Qu'il Fait")}</h4>
          <ul class="case-list">
            <li>${t("Tourism discovery: places, attractions, and reviews for Tangier, Tetouan, and Chefchaouen", "Découverte touristique : lieux, attractions et avis pour Tanger, Tétouan et Chefchaouen")}</li>
            <li>${t("Multi-role system: Tourists browse & book, Guides list services & manage reservations, Admins control content", "Système multi-rôles : Touristes naviguent & réservent, Guides publient services & gèrent réservations, Admins contrôlent le contenu")}</li>
            <li>${t("Interactive geographic maps showing points of interest across the northern region", "Cartes géographiques interactives montrant les points d'intérêt dans la région nord")}</li>
            <li>${t("Booking workflow with status tracking (pending, confirmed, cancelled)", "Flux de réservation avec suivi de statut (en attente, confirmé, annulé)")}</li>
            <li>${t("Admin dashboard for content moderation, user management, and booking oversight", "Tableau de bord admin pour la modération du contenu, la gestion des utilisateurs et le suivi des réservations")}</li>
          </ul>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">⚡ ${t("Technical Highlights", "Points Techniques Clés")}</h4>
          <ul class="case-list">
            <li>${t("Laravel REST API with Sanctum token authentication and policy-based authorization", "API REST Laravel avec authentification Sanctum et autorisation basée sur les politiques")}</li>
            <li>${t("React SPA with protected routes per role (Tourist / Guide / Admin)", "React SPA avec routes protégées par rôle (Touriste / Guide / Admin)")}</li>
            <li>${t("MySQL relational schema with Eloquent ORM — optimized queries for map & listing views", "Schéma relationnel MySQL avec Eloquent ORM — requêtes optimisées pour les vues carte et liste")}</li>
            <li>${t("Bootstrap-based responsive UI adapted for both desktop and mobile users", "UI responsive Bootstrap adaptée pour les utilisateurs desktop et mobile")}</li>
          </ul>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">📦 ${t("Tech Stack", "Stack Technique")}</h4>
          <div class="project-tags-row" style="margin-top:10px;">
            <span class="tech-pill">React.js</span><span class="tech-pill">Laravel 11</span>
            <span class="tech-pill">MySQL</span><span class="tech-pill">Sanctum</span>
            <span class="tech-pill">REST API</span><span class="tech-pill">Bootstrap 5</span>
            <span class="tech-pill">Netlify</span><span class="tech-pill">Heroku</span>
          </div>
        </div>
        <div class="case-actions-row" style="margin-top:22px; display:flex; gap:12px; flex-wrap:wrap;">
          <button onclick="openLightbox('assets/theguide.jpg', 'THE GUIDE — Explore the North', 'Northern Morocco Tourism Platform')" class="btn-project-action btn-primary-action">🖼 ${t("View Screenshot", "Voir Capture")}</button>
          <a href="https://github.com/Ashraf-gitgud/The-Guide-App" target="_blank" rel="noreferrer" class="btn-project-action">🐙 GitHub ↗</a>
        </div>
      </div>
    `,
  ],

  detail_taskflow: [
    "TaskFlow — Full Case Study",
    "📋",
    () => `
      <div class="section-header">
        <span class="section-badge">CASE STUDY · LARAVEL 12 REST API</span>
        <h2 class="section-title">TaskFlow</h2>
        <p class="section-desc">${t("Production-grade team task management API — built with Laravel 12.", "API de gestion de tâches d'équipe de niveau production — construit avec Laravel 12.")}</p>
      </div>
      <div class="case-study-body">
        <div class="case-block">
          <h4 class="case-block-title">💡 ${t("The Idea", "L'Idée")}</h4>
          <p>${t("Small teams often juggle tasks across chats and spreadsheets. TaskFlow gives each team one shared place to plan work, see who is doing what, and follow progress from 'To Do' to 'Done'.", "Les petites équipes jonglent souvent avec des tâches dans des chats et des tableurs. TaskFlow donne à chaque équipe un seul endroit partagé pour planifier le travail, voir qui fait quoi et suivre la progression de «À Faire» à «Terminé».")}</p>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">🔧 ${t("What It Does", "Ce Qu'il Fait")}</h4>
          <ul class="case-list">
            <li><b>${t("Accounts & Security:", "Comptes & Sécurité :")}</b> ${t("Sanctum tokens, login rate limiting, account suspension, strict field control", "Tokens Sanctum, limitation du taux de connexion, suspension de compte, contrôle strict des champs")}</li>
            <li><b>${t("Teams & Roles:", "Équipes & Rôles :")}</b> ${t("Create teams, invite by email — roles live on membership so one person can lead one team and be a viewer in another", "Créer des équipes, inviter par email — les rôles sont attachés à l'adhésion, une personne peut diriger une équipe et être spectateur dans une autre")}</li>
            <li><b>${t("Workspaces:", "Espaces de travail :")}</b> ${t("Project rooms with their own board columns, labels, and a short key (like APP) used to name tasks", "Salles de projet avec leurs propres colonnes de tableau, labels et une clé courte (comme APP) pour nommer les tâches")}</li>
            <li><b>${t("Tasks:", "Tâches :")}</b> ${t("Auto-numbering (APP-1, APP-2…) safe under concurrent creation, priorities, types, due dates, estimates, subtasks, labels, assignees", "Numérotation automatique (APP-1, APP-2…) sécurisée en création concurrente, priorités, types, dates d'échéance, estimations, sous-tâches, labels, assignés")}</li>
            <li><b>${t("Kanban Board:", "Tableau Kanban :")}</b> ${t("Single endpoint returns whole board — drag-and-drop move endpoint reorders cards without rewriting the whole column", "Un seul endpoint retourne tout le tableau — l'endpoint de déplacement réordonne les cartes sans réécrire toute la colonne")}</li>
            <li><b>${t("Activity History:", "Historique d'Activité :")}</b> ${t("Every creation, edit, assignment, and move is recorded — the team sees who changed what and when", "Chaque création, modification, assignation et déplacement est enregistré — l'équipe voit qui a changé quoi et quand")}</li>
          </ul>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">⚡ ${t("Technical Highlights", "Points Techniques Clés")}</h4>
          <ul class="case-list">
            <li>${t("Layered architecture: middleware → form requests → thin controllers → service classes → policies → API resources", "Architecture en couches : middleware → form requests → contrôleurs minces → classes service → politiques → ressources API")}</li>
            <li>${t("Database transactions and row locking for consistent multi-step operations (concurrent task creation)", "Transactions DB et verrouillage de lignes pour des opérations multi-étapes cohérentes (création concurrente de tâches)")}</li>
            <li>${t("Soft deletes — nothing lost by accident — 14+ table relational schema with indexed queries", "Suppressions douces — rien de perdu par accident — schéma relationnel de 14+ tables avec requêtes indexées")}</li>
            <li>${t("Laravel 12 modern features: typed enums, attribute casting, custom pivot models, route model binding", "Fonctionnalités modernes Laravel 12 : enums typés, casting d'attributs, modèles pivot personnalisés, liaison de modèles de route")}</li>
            <li>${t("40+ endpoints — each tested in Postman including forbidden, invalid, and expired token cases", "40+ endpoints — chacun testé dans Postman incluant les cas interdits, invalides et tokens expirés")}</li>
          </ul>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">🚦 ${t("Status", "Statut")}</h4>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:10px;">
            <span style="background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;">✓ Auth & Teams</span>
            <span style="background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;">✓ Workspaces</span>
            <span style="background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;">✓ Tasks & Kanban</span>
            <span style="background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.3);color:#fbbf24;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;">⏳ Comments & Notifications</span>
            <span style="background:rgba(99,102,241,0.12);border:1px solid rgba(99,102,241,0.3);color:#a5b4fc;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;">📅 React Frontend</span>
          </div>
        </div>
        <div class="case-block">
          <h4 class="case-block-title">📦 ${t("Tech Stack", "Stack Technique")}</h4>
          <div class="project-tags-row" style="margin-top:10px;">
            <span class="tech-pill">Laravel 12</span><span class="tech-pill">PHP 8.2</span>
            <span class="tech-pill">MySQL</span><span class="tech-pill">Sanctum</span>
            <span class="tech-pill">REST API</span><span class="tech-pill">Postman</span>
            <span class="tech-pill">Docker</span><span class="tech-pill">React (planned)</span>
          </div>
        </div>
      </div>
    `,
  ],
  skills: [
    "Skills & Technical Toolkit",
    "⚙",
    () => `
      <div class="section-header">
        <span class="section-badge">03 / TECHNICAL TOOLKIT</span>
        <h2 class="section-title">${t("Skills & Technologies", "Compétences & Technologies")}</h2>
        <p class="section-desc">${t(
          "Directly sourced from verified resume. Structured, concise, and focused on production-ready engineering.",
          "Compétences techniques et humaines issues directement du CV, organisées de manière claire et concise.",
        )}</p>
      </div>

      <div class="skills-container">

        <!-- 1. Langages -->
        <div class="skill-category-group">
          <div class="category-header">
            <div class="category-icon">💻</div>
            <h3 class="category-title">Langages</h3>
          </div>
          <div class="skills-grid-clean">
            <span class="skill-chip-clean"><b>PHP</b> PHP</span>
            <span class="skill-chip-clean"><b>JS</b> JavaScript (ES6+)</span>
            <span class="skill-chip-clean"><b>Py</b> Python</span>
            <span class="skill-chip-clean"><b>SQL</b> SQL</span>
            <span class="skill-chip-clean"><b>Java</b> Java</span>
          </div>
        </div>

        <!-- 2. Frontend -->
        <div class="skill-category-group">
          <div class="category-header">
            <div class="category-icon">🎨</div>
            <h3 class="category-title">Frontend</h3>
          </div>
          <div class="skills-grid-clean">
            <span class="skill-chip-clean"><b>⚛</b> React.js</span>
            <span class="skill-chip-clean"><b>H5</b> HTML5</span>
            <span class="skill-chip-clean"><b>CSS</b> CSS3</span>
            <span class="skill-chip-clean"><b>BS</b> Bootstrap</span>
            <span class="skill-chip-clean"><b>WP</b> WordPress</span>
            <span class="skill-chip-clean"><b>El</b> Elementor</span>
          </div>
        </div>

        <!-- 3. Backend & Architecture -->
        <div class="skill-category-group">
          <div class="category-header">
            <div class="category-icon">⚙</div>
            <h3 class="category-title">Backend &amp; Architecture</h3>
          </div>
          <div class="skills-grid-clean">
            <span class="skill-chip-clean"><b>Lv</b> Laravel</span>
            <span class="skill-chip-clean"><b>Node</b> Node.js</span>
            <span class="skill-chip-clean"><b>Ex</b> Express.js</span>
            <span class="skill-chip-clean"><b>Spring</b> Spring Boot</span>
            <span class="skill-chip-clean"><b>API</b> API REST</span>
            <span class="skill-chip-clean"><b>MVC</b> Architecture MVC</span>
          </div>
        </div>

        <!-- 4. Databases -->
        <div class="skill-category-group">
          <div class="category-header">
            <div class="category-icon">🗄</div>
            <h3 class="category-title">Bases de Données</h3>
          </div>
          <div class="skills-grid-clean">
            <span class="skill-chip-clean"><b>🐬</b> MySQL</span>
            <span class="skill-chip-clean"><b>🍃</b> MongoDB</span>
            <span class="skill-chip-clean"><b>Ora</b> Oracle</span>
            <span class="skill-chip-clean"><b>MCD</b> Modélisation des données</span>
          </div>
        </div>

        <!-- 5. Tools & Environment -->
        <div class="skill-category-group">
          <div class="category-header">
            <div class="category-icon">🛠</div>
            <h3 class="category-title">Outils &amp; Environnement</h3>
          </div>
          <div class="skills-grid-clean">
            <span class="skill-chip-clean"><b>Git</b> Git</span>
            <span class="skill-chip-clean"><b>GH</b> GitHub</span>
            <span class="skill-chip-clean"><b>🐳</b> Docker</span>
            <span class="skill-chip-clean"><b>PM</b> Postman</span>
          </div>
        </div>

        <!-- 6. Soft Skills -->
        <div class="skill-category-group">
          <div class="category-header">
            <div class="category-icon">💡</div>
            <h3 class="category-title">Soft Skills</h3>
          </div>
          <div class="soft-skills-compact">
            <span class="soft-badge-item">🧩 Résolution de problèmes</span>
            <span class="soft-badge-item">🤝 Esprit d'équipe</span>
            <span class="soft-badge-item">🔄 Adaptabilité</span>
            <span class="soft-badge-item">💬 Communication</span>
            <span class="soft-badge-item">📚 Apprentissage continu</span>
            <span class="soft-badge-item">⏱ Gestion du temps</span>
          </div>
        </div>

        <!-- 7. Languages -->
        <div class="skill-category-group">
          <div class="category-header">
            <div class="category-icon">🌐</div>
            <h3 class="category-title">Langues</h3>
          </div>
          <div class="skills-grid-clean">
            <span class="skill-chip-clean">🇲🇦 Arabe : Langue maternelle</span>
            <span class="skill-chip-clean">🇫🇷 Français : Intermédiaire</span>
            <span class="skill-chip-clean">🇬🇧 Anglais : Professionnel</span>
          </div>
        </div>

      </div>
    `,
  ],

  experience: [
    "Professional Experience",
    "♜",
    () => `
      <div class="section-header">
        <span class="section-badge">04 / EXPÉRIENCE PROFESSIONNELLE</span>
        <h2 class="section-title">${t("Expérience Professionnelle", "Expérience Professionnelle")}</h2>
        <p class="section-desc">${t(
          "Engineering automation scripts, email infrastructure optimization, and responsive web development.",
          "Développement de scripts d’automatisation, optimisation d’infrastructure email et conception web.",
        )}</p>
      </div>

      <div class="cards-timeline">

        <!-- 1. Web Media Networks -->
        <article class="timeline-card">
          <div class="card-header-bar">
            <span class="card-date-badge">08/2025 — 08/2026</span>
            <span class="card-location-badge">📍 Tanger, Maroc</span>
          </div>
          <h3>Web Media Networks</h3>
          <span class="company-sub">${t("Analyste Développeur — Automatisation & Infrastructure Email", "Analyste Développeur — Automatisation & Infrastructure Email")}</span>

          <ul class="experience-bullet-list">
            <li>
              <span>${t("Développement de scripts d’automatisation pour optimiser les tâches répétitives et traiter les données.", "Développement de scripts d’automatisation pour optimiser les tâches répétitives et traiter les données.")}</span>
            </li>
            <li>
              <span>${t("Analyse et résolution de problèmes liés à la délivrabilité des emails et aux adresses IP.", "Analyse et résolution de problèmes liés à la délivrabilité des emails et aux adresses IP.")}</span>
            </li>
            <li>
              <span>${t("Optimisation des processus techniques et réduction des tâches manuelles.", "Optimisation des processus techniques et réduction des tâches manuelles.")}</span>
            </li>
          </ul>

          <div class="project-tags-row" style="margin-top: 14px;">
            <span class="tech-pill">Automatisation</span>
            <span class="tech-pill">Infrastructure Email</span>
            <span class="tech-pill">Délivrabilité &amp; IP</span>
            <span class="tech-pill">Scripts Python / Bash</span>
            <span class="tech-pill">Traitement de Données</span>
          </div>
        </article>

        <!-- 2. HD-Maroc -->
        <article class="timeline-card">
          <div class="card-header-bar">
            <span class="card-date-badge">04/2025 — 05/2025</span>
            <span class="card-location-badge">📍 Tanger, Maroc</span>
          </div>
          <h3>HD-Maroc</h3>
          <span class="company-sub">${t("Web Developer Intern", "Web Developer Intern")}</span>

          <ul class="experience-bullet-list">
            <li>
              <span>${t("J'ai créé un site Web de coaching avec WordPress + Elementor. Livré un site clair et responsive aligné sur l’identité visuelle du client, améliorant la présentation des services et la prise de contact.", "J'ai créé un site Web de coaching avec WordPress + Elementor. Livré un site clair et responsive aligné sur l’identité visuelle du client, améliorant la présentation des services et la prise de contact.")}</span>
            </li>
          </ul>

          <div class="project-tags-row" style="margin-top: 14px;">
            <span class="tech-pill">WordPress</span>
            <span class="tech-pill">Elementor</span>
            <span class="tech-pill">PHP</span>
            <span class="tech-pill">CSS3</span>
            <span class="tech-pill">Responsive Design</span>
          </div>
        </article>



      </div>
    `,
  ],

  education: [
    "Academic Education",
    "🎓",
    () => `
      <div class="section-header">
        <span class="section-badge">05 / FORMATION ACADÉMIQUE</span>
        <h2 class="section-title">${t("Formation Académique", "Formation Académique")}</h2>
        <p class="section-desc">${t(
          "Scientific foundation, digital full-stack web development, and computer engineering sciences.",
          "Des sciences fondamentales au développement digital web full-stack et au génie informatique.",
        )}</p>
      </div>

      <div class="cards-timeline">

        <!-- 1. HIGH-TECH Rabat -->
        <article class="timeline-card">
          <div class="card-header-bar">
            <span class="card-date-badge">10/2025 — 06/2026</span>
            <span class="card-location-badge">📍 Rabat, Maroc</span>
          </div>
          <h3>HIGH-TECH – École des Hautes Études en Ingénierie et Technologie</h3>
          <span class="company-sub">${t("Licence en Sciences de l'Ingénieur – Option Génie Informatique", "Licence en Sciences de l'Ingénieur – Option Génie Informatique")}</span>
        </article>

        <!-- 2. OFPPT ISTA NTIC Tanger -->
        <article class="timeline-card">
          <div class="card-header-bar">
            <span class="card-date-badge">09/2023 — 06/2025</span>
            <span class="card-location-badge">📍 Tanger, Maroc</span>
          </div>
          <h3>OFPPT ISTA NTIC Tanger</h3>
          <span class="company-sub">${t("Technicien Spécialisé en Développement Digital – Option Web Full-Stack", "Technicien Spécialisé en Développement Digital – Option Web Full-Stack")}</span>
        </article>

        <!-- 3. FACULTÉ POLYDISCIPLINAIRE DE LARACHE -->
        <article class="timeline-card">
          <div class="card-header-bar">
            <span class="card-date-badge">10/2022 — 06/2023</span>
            <span class="card-location-badge">📍 Larache, Maroc</span>
          </div>
          <h3>FACULTÉ POLYDISCIPLINAIRE DE LARACHE</h3>
          <span class="company-sub">${t("Filière Sciences de la Matière Physique (SMP)", "Filière Sciences de la Matière Physique (SMP)")}</span>
        </article>

        <!-- 4. Lycée Mansour Dahbi -->
        <article class="timeline-card">
          <div class="card-header-bar">
            <span class="card-date-badge">09/2021 — 06/2022</span>
            <span class="card-location-badge">📍 Maroc</span>
          </div>
          <h3>Lycée Mansour Dahbi</h3>
          <span class="company-sub">${t("Baccalauréat Sciences Physiques", "Baccalauréat Sciences Physiques")}</span>
        </article>



      </div>
    `,
  ],

  certifications: [
    "Certificates & Credentials",
    "★",
    () => `
      <div class="section-header">
        <span class="section-badge">06 / CERTIFICATIONS</span>
        <h2 class="section-title">${t("Certifications & Verified Credentials", "Certifications & Titres Vérifiés")}</h2>
        <p class="section-desc">${t(
          "Directly verified credentials from HackerRank, Cisco (Credly), 365 Data Science, and EFE Maroc.",
          "Certifications et badges vérifiables directement sur HackerRank, Cisco (Credly), 365 Data Science et EFE Maroc.",
        )}</p>
      </div>

      <div class="certs-showcase-grid">

        <!-- 1. HackerRank SQL (Advanced) -->
        <article class="cert-card-premium">
          <div class="cert-badge-icon" style="background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%);">
            <span style="font-weight:900; color:#fff; font-size:13px;">SQL</span>
          </div>
          <div class="cert-content">
            <div class="cert-meta-top">
              <span class="cert-issuer-pill" style="color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); background: rgba(56, 189, 248, 0.12);">✓ HackerRank</span>
              <span class="cert-type-pill">Advanced SQL • Database</span>
            </div>
            <h3 class="cert-title">SQL (Advanced)</h3>
            <p class="cert-summary">${t("Validates mastery of complex SQL queries, recursive CTEs, window functions, query performance, and indexing.", "Valide la maîtrise des requêtes SQL complexes, CTE récursives, fonctions de fenêtrage et optimisation.")}</p>
            <div class="cert-footer-row">
              <span class="cert-verified-tag">🛡 ID: c285d3c495a1</span>
              <a href="https://www.hackerrank.com/certificates/c285d3c495a1" target="_blank" rel="noreferrer" class="btn-cert-verify">
                <span>View Certificate</span> ↗
              </a>
            </div>
          </div>
        </article>

        <!-- 2. HackerRank Frontend Developer (React) -->
        <article class="cert-card-premium">
          <div class="cert-badge-icon" style="background: linear-gradient(135deg, #00ea64 0%, #008f3d 100%);">
            <span style="font-weight:900; color:#061b0c; font-size:15px;">⚛</span>
          </div>
          <div class="cert-content">
            <div class="cert-meta-top">
              <span class="cert-issuer-pill" style="color: #34d399; border-color: rgba(52, 211, 153, 0.4); background: rgba(52, 211, 153, 0.12);">✓ HackerRank</span>
              <span class="cert-type-pill">React.js • JavaScript • CSS</span>
            </div>
            <h3 class="cert-title">Frontend Developer (React)</h3>
            <p class="cert-summary">${t("Validates competence in React SPA architectures, hooks, state management, components, and responsive frontends.", "Valide les compétences en architecture React SPA, hooks, gestion d'état et interfaces réactives.")}</p>
            <div class="cert-footer-row">
              <span class="cert-verified-tag">🛡 ID: 93085b7dd1b4</span>
              <a href="https://www.hackerrank.com/certificates/93085b7dd1b4" target="_blank" rel="noreferrer" class="btn-cert-verify">
                <span>View Certificate</span> ↗
              </a>
            </div>
          </div>
        </article>

        <!-- 3. HackerRank Java (Basic) -->
        <article class="cert-card-premium">
          <div class="cert-badge-icon" style="background: linear-gradient(135deg, #f97316 0%, #c2410c 100%);">
            <span style="font-weight:900; color:#fff; font-size:13px;">Java</span>
          </div>
          <div class="cert-content">
            <div class="cert-meta-top">
              <span class="cert-issuer-pill" style="color: #fb923c; border-color: rgba(251, 146, 60, 0.4); background: rgba(251, 146, 60, 0.12);">✓ HackerRank</span>
              <span class="cert-type-pill">Java • OOP • Core</span>
            </div>
            <h3 class="cert-title">Java (Basic)</h3>
            <p class="cert-summary">${t("Validates fundamentals of Java, Object-Oriented Programming (OOP), inheritance, abstract classes, and control flow.", "Valide les fondamentaux du langage Java, la programmation orientée objet (POO), l'héritage et les flux de contrôle.")}</p>
            <div class="cert-footer-row">
              <span class="cert-verified-tag">🛡 ID: 26be404149cd</span>
              <a href="https://www.hackerrank.com/certificates/26be404149cd" target="_blank" rel="noreferrer" class="btn-cert-verify">
                <span>View Certificate</span> ↗
              </a>
            </div>
          </div>
        </article>

        <!-- 4. 365 Data Science SQL -->
        <article class="cert-card-premium">
          <div class="cert-badge-icon" style="background: linear-gradient(135deg, #f59e0b 0%, #b45309 100%);">
            <span style="font-weight:900; color:#fff; font-size:13px;">365</span>
          </div>
          <div class="cert-content">
            <div class="cert-meta-top">
              <span class="cert-issuer-pill" style="color: #fbbf24; border-color: rgba(251, 191, 36, 0.4); background: rgba(251, 191, 36, 0.12);">✓ 365 Data Science</span>
              <span class="cert-type-pill">SQL Course • Databases</span>
            </div>
            <h3 class="cert-title">SQL Course Certificate</h3>
            <p class="cert-summary">${t("Comprehensive relational database course covering schema design, CRUD, aggregate functions, and multi-table joins.", "Formation approfondie en bases de données relationnelles, conception de schéma, fonctions d'agrégation et jointures.")}</p>
            <div class="cert-footer-row">
              <span class="cert-verified-tag">🛡 ID: CC-4BABD03D13</span>
              <a href="https://learn.365datascience.com/certificates/CC-4BABD03D13/" target="_blank" rel="noreferrer" class="btn-cert-verify">
                <span>View Certificate</span> ↗
              </a>
            </div>
          </div>
        </article>

        <!-- 5. Cisco Python Essentials 1 (Credly) -->
        <article class="cert-card-premium">
          <div class="cert-badge-icon" style="background: linear-gradient(135deg, #38bdf8 0%, #1e40af 100%);">
            <span style="font-weight:900; color:#fff; font-size:14px;">Py</span>
          </div>
          <div class="cert-content">
            <div class="cert-meta-top">
              <span class="cert-issuer-pill" style="color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); background: rgba(56, 189, 248, 0.12);">✓ Cisco • Credly</span>
              <span class="cert-type-pill">Python • Algorithmique</span>
            </div>
            <h3 class="cert-title">Python Essentials 1</h3>
            <p class="cert-summary">${t("Cisco Networking Academy badge for foundational Python: syntax, data collections, functions, modules, and error handling.", "Badge Cisco Networking Academy certifiant les compétences fondamentales en programmation et scripting Python.")}</p>
            <div class="cert-footer-row">
              <span class="cert-verified-tag">🛡 Credly Verified Badge</span>
              <a href="https://www.credly.com/badges/7a9fa106-07b3-4bf2-9c40-5b555dd2d326" target="_blank" rel="noreferrer" class="btn-cert-verify">
                <span>View on Credly</span> ↗
              </a>
            </div>
          </div>
        </article>

        <!-- 6. Cisco Computer Hardware Basics (Credly) -->
        <article class="cert-card-premium">
          <div class="cert-badge-icon" style="background: linear-gradient(135deg, #64748b 0%, #1e293b 100%);">
            <span style="font-size:16px;">🖥</span>
          </div>
          <div class="cert-content">
            <div class="cert-meta-top">
              <span class="cert-issuer-pill" style="color: #94a3b8; border-color: rgba(148, 163, 184, 0.4); background: rgba(148, 163, 184, 0.12);">✓ Cisco • Credly</span>
              <span class="cert-type-pill">Hardware • Architecture</span>
            </div>
            <h3 class="cert-title">Computer Hardware Basics</h3>
            <p class="cert-summary">${t("System architecture, computing hardware, internal components, peripheral buses, and low-level diagnostic methods.", "Architecture des ordinateurs, composants internes, périphériques et méthodologies de diagnostic matériel.")}</p>
            <div class="cert-footer-row">
              <span class="cert-verified-tag">🛡 Credly Verified Badge</span>
              <a href="https://www.credly.com/badges/d0dc9b12-59e5-4702-92b9-7dfd0dedce82" target="_blank" rel="noreferrer" class="btn-cert-verify">
                <span>View on Credly</span> ↗
              </a>
            </div>
          </div>
        </article>

        <!-- 7. EFE Maroc Soft Skills -->
        <article class="cert-card-premium">
          <div class="cert-badge-icon" style="background: linear-gradient(135deg, #a855f7 0%, #6b21a8 100%);">
            <span style="font-size:16px;">💡</span>
          </div>
          <div class="cert-content">
            <div class="cert-meta-top">
              <span class="cert-issuer-pill" style="color: #c084fc; border-color: rgba(192, 132, 252, 0.4); background: rgba(192, 132, 252, 0.12);">✓ EFE Maroc</span>
              <span class="cert-type-pill">Professional Workplace Skills</span>
            </div>
            <h3 class="cert-title">Soft Skills</h3>
            <p class="cert-summary">${t("Professional communication, agile teamwork, problem-solving mindset, and workplace adaptability.", "Communication professionnelle, collaboration en équipe agile, esprit de résolution et adaptabilité.")}</p>
            <div class="cert-footer-row">
              <span class="cert-verified-tag">🛡 EFE Maroc Certified</span>
              <a href="https://www.linkedin.com/in/el-moufaddal-maadi-79113431b/" target="_blank" rel="noreferrer" class="btn-cert-verify">
                <span>View on LinkedIn</span> ↗
              </a>
            </div>
          </div>
        </article>

      </div>
    `,
  ],

  contact: [
    "Contact Me — Windows Mail",
    "✉",
    () => `
      <div class="section-header">
        <span class="section-badge">07 / GET IN TOUCH</span>
        <h2 class="section-title">${t("Me Contacter", "Me Contacter")}</h2>
        <p class="section-desc">${t(
          "Click below to compose an email directly, reach out via WhatsApp, or connect on LinkedIn.",
          "Cliquez pour composer un email instantanément, échanger sur WhatsApp ou visiter mon profil LinkedIn.",
        )}</p>
      </div>

      <!-- Main Direct Email CTA -->
      <div class="contact-hero-cta">
        <h3>${t("Let's Build Something Exceptional", "Un projet ou une opportunité ?")}</h3>
        <p>${t("Launch a pre-filled email draft directly to my inbox.", "Ouvrez un brouillon d'email prérempli directement vers ma boîte de réception.")}</p>
        <button type="button" class="btn-open-draft" onclick="(function(){var m='maadimfdal@gmail.com',s=encodeURIComponent('Hello El Moufaddal'),b=encodeURIComponent('Hello El Moufaddal,\\n\\nI came across your portfolio and would like to connect regarding...');window.location.href='mailto:'+m+'?subject='+s+'&body='+b;})();">
          <span>✉</span>
          <span>${t("Compose Direct Email", "Ouvrir un Brouillon Email")}</span>
        </button>
      </div>

      <!-- Channels Grid with Verified Working Links -->
      <div class="contact-channels-grid">
        <div class="contact-channel-card">
          <div class="channel-icon-title">
            <div class="channel-icon">✉</div>
            <span class="channel-title">Email</span>
          </div>
          <span class="channel-value">maadimfdal@gmail.com</span>
          <div class="channel-actions">
            <button type="button" class="btn-mini-action" onclick="copyText('maadimfdal@gmail.com', 'Email')">📋 ${t("Copy", "Copier")}</button>
            <a href="mailto:maadimfdal@gmail.com?subject=Hello%20El%20Moufaddal" class="btn-mini-action">↗ ${t("Write", "Écrire")}</a>
          </div>
        </div>

        <div class="contact-channel-card">
          <div class="channel-icon-title">
            <div class="channel-icon">📱</div>
            <span class="channel-title">${t("Phone & WhatsApp", "Téléphone & WhatsApp")}</span>
          </div>
          <span class="channel-value">+212 631 361 235</span>
          <div class="channel-actions">
            <button type="button" class="btn-mini-action" onclick="copyText('+212631361235', 'Phone')">📋 ${t("Copy", "Copier")}</button>
            <a href="https://wa.me/212631361235?text=Hello%20El%20Moufaddal" target="_blank" rel="noreferrer" class="btn-mini-action">💬 WhatsApp</a>
            <a href="tel:+212631361235" class="btn-mini-action">📞 ${t("Call", "Appeler")}</a>
          </div>
        </div>

        <div class="contact-channel-card">
          <div class="channel-icon-title">
            <div class="channel-icon">📍</div>
            <span class="channel-title">${t("Location", "Localisation")}</span>
          </div>
          <span class="channel-value">Tanger, Boukhalef, Maroc</span>
          <div class="channel-actions">
            <span style="font-size:11.5px; color:#94a3b8;">${t("On-site & Remote", "Sur site & Télétravail")}</span>
          </div>
        </div>

        <div class="contact-channel-card">
          <div class="channel-icon-title">
            <div class="channel-icon">💼</div>
            <span class="channel-title">LinkedIn</span>
          </div>
          <span class="channel-value">El Moufaddal Maadi</span>
          <div class="channel-actions">
            <a href="https://www.linkedin.com/in/el-moufaddal-maadi-79113431b/" target="_blank" rel="noreferrer" class="btn-mini-action">↗ ${t("LinkedIn Profile", "Voir Profil")}</a>
          </div>
        </div>

        <div class="contact-channel-card">
          <div class="channel-icon-title">
            <div class="channel-icon">🐙</div>
            <span class="channel-title">GitHub</span>
          </div>
          <span class="channel-value">github.com/Mfdalmaadi</span>
          <div class="channel-actions">
            <a href="https://github.com/Mfdalmaadi" target="_blank" rel="noreferrer" class="btn-mini-action">↗ ${t("Visit Profile", "Voir Profil")}</a>
            <button type="button" class="btn-mini-action" onclick="copyText('https://github.com/Mfdalmaadi', 'GitHub URL')">📋 ${t("Copy", "Copier")}</button>
          </div>
        </div>
      </div>
    `,
  ],

  resume: [
    "ElMoufaddal-Maadi___Resume.pdf",
    "📄",
    () => `
      <div class="resume-card-wrap">
        <!-- Layered 3D Red PDF Badge -->
        <div class="resume-pdf-badge-container">
          <div class="resume-pdf-badge-under"></div>
          <div class="resume-pdf-badge-front">
            <span class="resume-pdf-badge-text">PDF</span>
          </div>
        </div>

        <!-- Full Name -->
        <h2 class="resume-card-name">El Moufaddal Maadi</h2>

        <!-- Subtitle -->
        <div class="resume-card-subtitle">Curriculum Vitae — Développeur Full Stack</div>

        <!-- Description Paragraph -->
        <p class="resume-card-desc">
          Updated resume with Web Media Networks experience, HIGH-TECH engineering degree, OFPPT, Cisco &amp; efe Maroc certifications.
        </p>

        <!-- Two Action Buttons -->
        <div class="resume-card-actions">
          <a href="assets/ElMoufaddal-Maadi___Resume.pdf" target="_blank" class="resume-card-btn resume-card-btn-primary">
            <span class="btn-icon">📄</span>
            <span>${t("Open Resume in New Tab", "Ouvrir le CV dans un nouvel onglet")}</span>
            <span class="btn-arrow">↗</span>
          </a>
          <a href="assets/ElMoufaddal-Maadi___Resume.pdf" download="ElMoufaddal-Maadi___Resume.pdf" class="resume-card-btn resume-card-btn-download">
            <span class="btn-icon">💾</span>
            <span>${t("Download PDF", "Télécharger PDF")}</span>
          </a>
        </div>
      </div>
    `,
  ],

  explorer: [
    () => t("This PC — File Explorer", "Ce PC — Explorateur de Fichiers"),
    "📁",
    () => `
      <div style="display:flex; align-items:center; gap:8px; padding:10px 14px; background:rgba(0,0,0,0.25); border-radius:6px; margin-bottom:20px; font-size:12.5px;">
        <span>⌂</span>
        <b>${t("This PC", "Ce PC")}</b>
        <span style="color:#94a3b8;">&gt;</span>
        <span style="color:#94a3b8;">${t("Local Disk (C:)", "Disque Local (C:)")}</span>
        <span style="color:#94a3b8;">&gt;</span>
        <span style="color:#94a3b8;">${t("Users", "Utilisateurs")}</span>
        <span style="color:#94a3b8;">&gt;</span>
        <span style="color:#38bdf8;">ElMoufaddal</span>
      </div>
      <h3 style="font-size:16px; margin-bottom:12px;">${t("Portfolio Applications & Documents", "Applications & Documents du Portfolio")}</h3>
      <div class="start-pinned-grid" style="grid-template-columns: repeat(auto-fill, minmax(90px, 1fr)); margin-bottom: 24px;">
        <button onclick="openApp('about')" class="start-app-btn">
          <div class="start-icon-wrap icon-about"><img src="assets/pic1.jpeg" alt="About"></div>
          <span>${t("About Me", "À Propos")}</span>
        </button>
        <button onclick="openApp('projects')" class="start-app-btn">
          <div class="start-icon-wrap icon-projects">&lt;/&gt;</div>
          <span>${t("Projects", "Projets")}</span>
        </button>
        <button onclick="openApp('skills')" class="start-app-btn">
          <div class="start-icon-wrap icon-skills">⚙</div>
          <span>${t("Skills", "Compétences")}</span>
        </button>
        <button onclick="openApp('experience')" class="start-app-btn">
          <div class="start-icon-wrap icon-experience">♜</div>
          <span>${t("Experience", "Expérience")}</span>
        </button>
        <button onclick="openApp('education')" class="start-app-btn">
          <div class="start-icon-wrap icon-education">🎓</div>
          <span>${t("Education", "Formation")}</span>
        </button>
        <button onclick="openApp('certifications')" class="start-app-btn">
          <div class="start-icon-wrap icon-certifications">★</div>
          <span>${t("Certifications", "Certifications")}</span>
        </button>
        <button onclick="openApp('contact')" class="start-app-btn">
          <div class="start-icon-wrap icon-contact">✉</div>
          <span>${t("Contact", "Contact")}</span>
        </button>
        <button onclick="openApp('resume')" class="start-app-btn">
          <div class="start-icon-wrap icon-resume">PDF</div>
          <span>${t("Resume.pdf", "CV.pdf")}</span>
        </button>
        <button onclick="openApp('games')" class="start-app-btn">
          <div class="start-icon-wrap icon-games">🎮</div>
          <span>${t("Games", "Jeux")}</span>
        </button>
        <button onclick="openApp('settings')" class="start-app-btn">
          <div class="start-icon-wrap icon-settings">⚙</div>
          <span>${t("Settings", "Paramètres")}</span>
        </button>
      </div>
    `,
  ],

      games: [
    () => t("Games — Arcade Center", "Jeux — Centre Arcade"),
    "🎮",
    () => `
      <div class="games-container">
        <div class="games-tabs">
          <button class="games-tab-btn ${currentGameTab === 'minesweeper' ? 'active' : ''}" id="tab-minesweeper-btn" onclick="switchGameTab('minesweeper')">
            💣 ${t("Minesweeper", "Démineur")}
          </button>
          <button class="games-tab-btn ${currentGameTab === 'wordle' ? 'active' : ''}" id="tab-wordle-btn" onclick="switchGameTab('wordle')">
            🟩 ${t("Wordle", "Wordle")}
          </button>
          <button class="games-tab-btn ${currentGameTab === 'g2048' ? 'active' : ''}" id="tab-g2048-btn" onclick="switchGameTab('g2048')">
            🔢 2048
          </button>
        </div>

        <!-- MINESWEEPER -->
        <div class="games-view ${currentGameTab === 'minesweeper' ? 'active' : ''}" id="minesweeper-view" style="display:${currentGameTab === 'minesweeper' ? 'block' : 'none'};">
          <div class="ms-header">
            <div class="ms-diff-selector">
              <button class="ms-diff-btn active" onclick="initMinesweeper('beginner')">${t("Beginner (9x9)", "Débutant (9x9)")}</button>
              <button class="ms-diff-btn" onclick="initMinesweeper('intermediate')">${t("Intermediate (16x16)", "Intermédiaire (16x16)")}</button>
              <button class="ms-diff-btn" onclick="initMinesweeper('expert')">${t("Expert (30x16)", "Expert (30x16)")}</button>
            </div>
            <div class="ms-panel">
              <div class="ms-lcd" id="ms-mine-count">010</div>
              <button class="ms-face-btn" id="ms-face" onclick="restartMinesweeper()" title="${t("Restart Game", "Recommencer")}">😊</button>
              <div class="ms-lcd" id="ms-timer">000</div>
            </div>
            <div class="ms-mobile-controls">
              <button class="ms-flag-mode-btn" id="ms-flag-toggle" onclick="toggleMinesweeperFlagMode()">
                🚩 ${t("Flag Mode: OFF", "Mode Drapeau : NON")}
              </button>
            </div>
          </div>
          <div class="ms-board-wrap">
            <div class="ms-grid" id="ms-grid"></div>
          </div>
        </div>

        <!-- WORDLE -->
        <div class="games-view ${currentGameTab === 'wordle' ? 'active' : ''}" id="wordle-view" style="display:${currentGameTab === 'wordle' ? 'block' : 'none'};">
          <div class="wordle-header">
            <div class="wordle-mode-switch">
              <button class="wordle-mode-btn active" id="wordle-mode-daily" onclick="initWordle(false)">📅 ${t("Daily Puzzle", "Défi du Jour")}</button>
              <button class="wordle-mode-btn" id="wordle-mode-random" onclick="initWordle(true)">🎲 ${t("Random Word", "Mot Aléatoire")}</button>
              <button class="wordle-mode-btn" id="wordle-restart-btn" onclick="restartWordle()">🔄 ${t("New Game", "Nouveau Jeu")}</button>
            </div>
            <div class="wordle-hint-sub">${t("Type with your keyboard or tap the keys below", "Tapez au clavier ou utilisez les touches ci-dessous")}</div>
            <div class="wordle-msg" id="wordle-msg"></div>
          </div>
          <div class="wordle-board" id="wordle-board"></div>
          <div class="wordle-keyboard" id="wordle-keyboard"></div>
        </div>

        <!-- 2048 -->
        <div class="games-view ${currentGameTab === 'g2048' ? 'active' : ''}" id="g2048-view" style="display:${currentGameTab === 'g2048' ? 'block' : 'none'};">
          <div class="g2048-container">
            <div class="g2048-header">
              <div class="g2048-title-wrap">
                <h3 class="g2048-title">2048</h3>
                <span class="g2048-sub">${t("Join tiles to reach 2048!", "Fusionnez les tuiles jusqu'à 2048 !")}</span>
              </div>
              <div class="g2048-scores">
                <div class="g2048-score-box">
                  <span class="g2048-score-label">${t("SCORE", "SCORE")}</span>
                  <span class="g2048-score-val" id="g2048-score">0</span>
                </div>
                <div class="g2048-score-box">
                  <span class="g2048-score-label">${t("BEST", "MEILLEUR")}</span>
                  <span class="g2048-score-val" id="g2048-best">0</span>
                </div>
                <button class="g2048-restart-btn" onclick="init2048()">🔄 ${t("New Game", "Nouveau")}</button>
              </div>
            </div>
            <div class="g2048-board-wrap">
              <div class="g2048-board" id="g2048-board"></div>
              <div class="g2048-overlay" id="g2048-overlay" style="display:none;">
                <div class="g2048-overlay-text" id="g2048-overlay-text"></div>
                <div class="g2048-overlay-actions" id="g2048-overlay-actions"></div>
              </div>
            </div>
            <div class="g2048-controls-hint">
              ${t("Use Arrow keys, WASD, or swipe to move tiles", "Utilisez les flèches, WASD ou glissez pour jouer")}
            </div>
          </div>
        </div>
      </div>
    `,
    "win-games",
  ],
  settings: [
    () => t("Settings — System & Preferences", "Paramètres — Système & Préférences"),
    "⚙",
    () => renderSettingsWindow(),
    "win-settings",
  ],
  terminal: [
    () => t("Windows Terminal — PowerShell 7.4", "Terminal Windows — PowerShell 7.4"),
    "›_",
    () => `
      <div class="term-wrap">
        <div class="term-topbar">
          <div class="term-dots">
            <span class="dot dot-red"></span>
            <span class="dot dot-yellow"></span>
            <span class="dot dot-green"></span>
          </div>
          <span class="term-title">PowerShell 7.4 · ElMoufaddal@Portfolio</span>
          <div style="width:54px;"></div>
        </div>
        <div class="term-body">
          <div class="term-welcome-line">
            <span class="term-cyan">Windows PowerShell 7.4</span> &nbsp;•&nbsp;
            <span class="term-muted">Portfolio OS v11.0</span> &nbsp;•&nbsp;
            <span class="term-green">● ${t("Connected", "Connecté")}</span>
          </div>
          <div class="term-welcome-line term-muted" style="margin-bottom:14px;">
            ${t('Type <span class="term-accent">help</span> for commands, or click a quick chip below.', 'Tapez <span class="term-accent">help</span> pour les commandes, ou cliquez sur un raccourci ci-dessous.')}
          </div>

          <!-- Quick-command chips -->
          <div class="term-chips">
            <button class="term-chip" onclick="termRun('whoami')">whoami</button>
            <button class="term-chip" onclick="termRun('skills')">skills</button>
            <button class="term-chip" onclick="termRun('projects')">projects</button>
            <button class="term-chip" onclick="termRun('experience')">experience</button>
            <button class="term-chip" onclick="termRun('education')">education</button>
            <button class="term-chip" onclick="termRun('certs')">certs</button>
            <button class="term-chip" onclick="termRun('games')">games</button>
            <button class="term-chip" onclick="termRun('contact')">contact</button>
            <button class="term-chip" onclick="termRun('neofetch')">neofetch</button>
            <button class="term-chip term-chip-danger" onclick="termRun('clear')">clear</button>
          </div>

          <div class="term-output" id="term-output"></div>

          <form class="term-form" id="term-form" onsubmit="termSubmit(event)">
            <span class="term-prompt-label">
              <span class="term-cyan">ElMoufaddal</span><span class="term-muted">@</span><span class="term-accent">Portfolio</span><span class="term-muted"> ~</span><span class="term-green"> ❯</span>
            </span>
            <input class="term-input" id="term-input" autocomplete="off" autofocus placeholder="${t("type a command...", "tapez une commande...")}" aria-label="Terminal input">
          </form>
        </div>
      </div>
    `,
    "terminal",
  ],

  bin: [
    () => t("Recycle Bin", "Corbeille"),
    "♲",
    () => `
      <div style="text-align:center; padding: 60px 20px; color:#94a3b8;">
        <span style="font-size: 48px; display:block; margin-bottom:12px;">♲</span>
        <h2 style="font-size: 20px; color:#fff; margin-bottom:6px;">${t("Recycle Bin is empty", "La Corbeille est vide")}</h2>
        <p style="font-size: 13px;">${t("No deleted items found.", "Aucun fichier supprimé.")}</p>
      </div>
    `,
  ],
};

/* ------------------------------------------------------------
   Window Management & Real Taskbar State Tracking
   ------------------------------------------------------------ */
function openApp(name) {
  let appData = apps[name];
  if (!appData) return;

  closeAllFlyouts();

  let existingWindow = document.querySelector(`.window[data-name="${name}"]`);
  if (existingWindow) {
    existingWindow.style.zIndex = ++zIndexCounter;
    existingWindow.style.display = "flex";
    updateTaskbarIndicators();
    return;
  }

  const isMobile =
    window.innerWidth <= 900 || document.body.classList.contains("phone-mode");

  let w = document.createElement("section");
  w.className = "window " + (appData[3] || "");
  w.dataset.name = name;
  if (isMobile) {
    w.classList.add("mobile-fullscreen");
    w.style.zIndex = ++zIndexCounter;
  } else {
    windowOffset = (windowOffset + 24) % 140;
    let leftPos = Math.max(
      20,
      Math.min(80 + windowOffset, window.innerWidth - 880),
    );
    let topPos = Math.max(
      20,
      Math.min(40 + windowOffset / 2, window.innerHeight - 620),
    );
    w.style.cssText = `left:${leftPos}px;top:${topPos}px;z-index:${++zIndexCounter}`;
  }
  w.innerHTML = `
    <div class="bar">
      <b class="symbol">${appData[1]}</b>
      <span>${typeof appData[0] === 'function' ? appData[0]() : appData[0]}</span>
      <div>
        <button class="min" title="Minimize">—</button>
        <button class="max" title="Maximize">□</button>
        <button class="x" title="Close">✕</button>
      </div>
    </div>
    <div class="content">${appData[2]()}</div>
  `;

  document.querySelector("#windows").append(w);
  if (name === 'games') {
    setTimeout(() => {
      if (typeof initMinesweeper === 'function') initMinesweeper(msDifficulty || 'beginner');
      if (typeof initWordle === 'function') initWordle(!wordleIsDaily);
      if (typeof init2048 === 'function') init2048();
    }, 50);
  }
  w.onpointerdown = () => {
    w.style.zIndex = ++zIndexCounter;
    updateTaskbarIndicators();
  };

  w.querySelector(".x").onclick = () => {
    w.remove();
    updateTaskbarIndicators();
  };

  w.querySelector(".min").onclick = () => {
    w.style.display = "none";
    updateTaskbarIndicators();
  };

  w.querySelector(".max").onclick = () => {
    w.classList.toggle("max");
    const maxBtn = w.querySelector(".max");
    maxBtn.textContent = w.classList.contains("max") ? "❐" : "□";
  };

  if (name === "terminal") enableTerminal(w);
  if (!isMobile) enableWindowDrag(w);
  updateTaskbarIndicators();
}

function closeTopWindow() {
  const openWins = document.querySelectorAll(".window");
  if (openWins.length > 0) {
    const lastWin = openWins[openWins.length - 1];
    lastWin.remove();
    updateTaskbarIndicators();
  }
}

function updateTaskbarIndicators() {
  document.querySelectorAll(".taskbar-item[data-app]").forEach((btn) => {
    const appName = btn.dataset.app;
    const win = document.querySelector(`.window[data-name="${appName}"]`);
    if (win) {
      btn.classList.add("running");
      if (win.style.display !== "none") {
        btn.classList.add("active-window");
      } else {
        btn.classList.remove("active-window");
      }
    } else {
      btn.classList.remove("running", "active-window");
    }
  });
}

function enableWindowDrag(w) {
  let bar = w.querySelector(".bar");
  let startX, startY, origLeft, origTop;

  bar.onpointerdown = (e) => {
    if (e.target.tagName === "BUTTON") return;
    if (w.classList.contains("max")) return;

    startX = e.clientX;
    startY = e.clientY;
    origLeft = w.offsetLeft;
    origTop = w.offsetTop;
    bar.setPointerCapture(e.pointerId);

    bar.onpointermove = (moveEvent) => {
      let nextLeft = Math.max(
        0,
        Math.min(
          window.innerWidth - 100,
          origLeft + moveEvent.clientX - startX,
        ),
      );
      let nextTop = Math.max(
        0,
        Math.min(window.innerHeight - 90, origTop + moveEvent.clientY - startY),
      );
      w.style.left = nextLeft + "px";
      w.style.top = nextTop + "px";
    };

    bar.onpointerup = () => {
      bar.onpointermove = null;
    };
  };

  bar.ondblclick = (e) => {
    if (e.target.tagName === "BUTTON") return;
    w.classList.toggle("max");
    const maxBtn = w.querySelector(".max");
    maxBtn.textContent = w.classList.contains("max") ? "❐" : "□";
  };
}

/* ------------------------------------------------------------
   Interactive Terminal — New Redesigned Engine
   ------------------------------------------------------------ */
const termReply = (cmd) => {
  const cleanCmd = cmd.trim().toLowerCase();

  if (cleanCmd === 'games' || cleanCmd === 'minesweeper' || cleanCmd === 'wordle') {
    if (typeof openApp === 'function') openApp('games');
    return `<span class="term-green">Launching Games Center...</span>`;
  }
  if (cleanCmd === 'settings') {
    if (typeof openApp === 'function') openApp('settings');
    return `<span class="term-green">Opening Settings...</span>`;
  }
  if (cleanCmd === 'about') {
    if (typeof openApp === 'function') openApp('about');
    return `<span class="term-green">Opening About Me...</span>`;
  }

  const map = {
    help: `<span class="term-green">Available commands:</span> <span class="term-accent">whoami</span> · <span class="term-accent">skills</span> · <span class="term-accent">projects</span> · <span class="term-accent">experience</span> · <span class="term-accent">education</span> · <span class="term-accent">certs</span> · <span class="term-accent">games</span> · <span class="term-accent">contact</span> · <span class="term-accent">neofetch</span> · <span class="term-accent">settings</span> · <span class="term-accent">date</span> · <span class="term-danger">clear</span>`,
    games: `<span class="term-green">Arcade Games:</span><br>• <b>Minesweeper</b> (Beginner, Intermediate, Expert)<br>• <b>Wordle</b> (Daily puzzle & Random play)<br><span class="term-muted">Type 'games' or click the Games icon on your desktop to play!</span>`,
    whoami: `<span class="term-cyan">El Moufaddal Maadi</span> — Full-Stack Developer & Automation Analyst<br><span class="term-muted">📍 Tangier, Boukhalef, Morocco · Open to full-time & remote opportunities</span>`,
    skills: `<span class="term-green">Languages:</span> PHP, JavaScript (ES6+), Python, SQL, Java<br><span class="term-green">Frontend:</span> React.js, HTML5, CSS3, Bootstrap, WordPress, Elementor<br><span class="term-green">Backend:</span> Laravel, Node.js, Express.js, Spring Boot, FastAPI, REST API, MVC<br><span class="term-green">Databases:</span> MySQL, MongoDB, Oracle · SQLAlchemy ORM<br><span class="term-green">DevOps:</span> Git, GitHub, Docker, Postman<br><span class="term-green">ML / AI:</span> Scikit-learn, SHAP, Random Forest`,
    projects: `<span class="term-cyan">1.</span> <b>MedPredict AI</b> — FastAPI · React · Scikit-learn · SHAP · MySQL <span class="term-green">[LIVE ✓]</span><br><span class="term-cyan">2.</span> <b>THE GUIDE</b> — React · Laravel · MySQL · Interactive Maps <span class="term-green">[LIVE ✓]</span><br><span class="term-cyan">3.</span> <b>FlowForge</b> — React Flow · NestJS · TypeScript · BullMQ · PostgreSQL <span class="term-accent">[IN PROGRESS]</span><br><span class="term-cyan">4.</span> <b>Sentinel</b> — React · Node.js · Python · Redis · Docker <span class="term-accent">[IN PROGRESS]</span><br><span class="term-cyan">5.</span> <b>Nexus ERP</b> — React · TypeScript · Laravel · PostgreSQL · Docker <span class="term-accent">[IN PROGRESS]</span><br><span class="term-cyan">6.</span> <b>TaskFlow</b> — Laravel 12 · Sanctum · MySQL · Kanban · Docker <span class="term-accent">[IN PROGRESS]</span>`,
    experience: `<span class="term-green">1.</span> <b>Web Media Networks</b> — Analyste Développeur · 08/2025–08/2026 · Tanger<br><span class="term-muted">   → Email infrastructure automation, deliverability analysis, IP management</span><br><span class="term-green">2.</span> <b>HD-Maroc</b> — Web Developer Intern · 04/2025–05/2025 · Tanger<br><span class="term-muted">   → WordPress + Elementor coaching site, responsive delivery</span>`,
    education: `<span class="term-cyan">1.</span> HIGH-TECH Rabat — <b>Licence Génie Informatique</b> · 2025–2026<br><span class="term-cyan">2.</span> OFPPT ISTA NTIC Tanger — <b>Web Full-Stack Technician</b> · 2023–2025<br><span class="term-cyan">3.</span> FPL Larache — Sciences Physiques SMP · 2022–2023<br><span class="term-cyan">4.</span> Lycée Mansour Dahbi — <b>Baccalauréat Sciences Physiques</b> · 2022`,
    certs: `<span class="term-green">✓</span> <b>SQL (Advanced)</b> — HackerRank<br><span class="term-green">✓</span> <b>Frontend Developer (React)</b> — HackerRank<br><span class="term-green">✓</span> <b>Java (Basic)</b> — HackerRank<br><span class="term-green">✓</span> <b>SQL</b> — 365 Data Science<br><span class="term-green">✓</span> <b>Python Essentials 1</b> — Cisco / Credly<br><span class="term-green">✓</span> <b>Computer Hardware Basics</b> — Cisco / Credly<br><span class="term-green">✓</span> <b>Soft Skills</b> — efe Maroc`,
    contact: `<span class="term-cyan">Email:</span> maadimfdal@gmail.com<br><span class="term-cyan">Phone:</span> +212 631 361 235<br><span class="term-cyan">GitHub:</span> github.com/Mfdalmaadi<br><span class="term-cyan">LinkedIn:</span> linkedin.com/in/el-moufaddal-maadi<br><span class="term-cyan">WhatsApp:</span> +212 631 361 235`,
    neofetch: `<span class="term-cyan">   ████████████████    OS:</span> <span class="term-green">MFDAL-OS v2.0 (Windows 11 Portfolio Edition)</span>
<span class="term-cyan">  ████████████████    Host:</span> El Moufaddal Maadi
<span class="term-cyan">  ████    ████████    Vibe:</span> Rust Cohle Noir
<span class="term-cyan">  ████    ████████    Location:</span> Tangier, Boukhalef, Morocco
<span class="term-cyan">  ████████████████    Stack:</span> React · Laravel · FastAPI · Python
<span class="term-cyan">  ████████████████    ML:</span> Scikit-learn · SHAP · Random Forest
<span class="term-cyan">                      Exp:</span> Web Media Networks · HD-Maroc
<span class="term-cyan">                      Edu:</span> HIGH-TECH Rabat · OFPPT NTIC Tanger`,
    date: `<span class="term-green">${new Date().toLocaleString()}</span>`,
  };
  return (
    map[cleanCmd] ??
    `<span class="term-danger">command not found:</span> <b>${cmd}</b> — type <span class="term-accent">help</span> for available commands.`
  );
};

function termRun(cmd) {
  const out = document.getElementById("term-output");
  const input = document.getElementById("term-input");
  if (!out) return;
  if (cmd === "clear") {
    out.innerHTML = "";
    if (input) input.value = "";
    return;
  }
  const res = termReply(cmd);
  out.insertAdjacentHTML(
    "beforeend",
    `<div class="term-line"><span class="term-prompt-label"><span class="term-cyan">ElMoufaddal</span><span class="term-muted">@</span><span class="term-accent">Portfolio</span><span class="term-muted"> ~</span><span class="term-green"> ❯</span></span> <span class="term-cmd-echo">${cmd}</span></div><div class="term-result">${res}</div>`,
  );
  const content = out.closest(".content");
  if (content) content.scrollTop = 99999;
  if (input) input.value = "";
}

function termSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("term-input");
  if (!input) return;
  const cmd = input.value.trim().toLowerCase();
  if (!cmd) return;
  termRun(cmd);
}

function enableTerminal(w) {
  // termRun / termSubmit are global — just focus the input
  const input = w.querySelector("#term-input");
  if (input) setTimeout(() => input.focus(), 80);
}

/* ------------------------------------------------------------
   Taskbar, Start Menu & Flyouts Interactions
   ------------------------------------------------------------ */
function closeAllFlyouts() {
  const menu = document.getElementById("startmenu");
  const quick = document.getElementById("quick-settings");
  const widgets = document.getElementById("widgets-panel");
  const cal = document.getElementById("calendar-flyout");
  const powerMenu = document.getElementById("power-menu");
  const ctx = document.getElementById("context-menu");

  if (menu) menu.classList.remove("open");
  if (quick) quick.classList.remove("open");
  if (widgets) widgets.classList.remove("open");
  if (cal) cal.classList.remove("open");
  if (powerMenu) powerMenu.classList.remove("open");
  if (ctx) ctx.classList.remove("open");
}

function toggleStartMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById("startmenu");
  if (!menu) return;
  const wasOpen = menu.classList.contains("open");
  closeAllFlyouts();
  if (!wasOpen) menu.classList.add("open");
}

function toggleQuickSettings(e) {
  if (e) e.stopPropagation();
  const quick = document.getElementById("quick-settings");
  if (!quick) return;
  const wasOpen = quick.classList.contains("open");
  closeAllFlyouts();
  if (!wasOpen) quick.classList.add("open");
}

function toggleWidgets(e) {
  if (e) e.stopPropagation();
  const widgets = document.getElementById("widgets-panel");
  if (!widgets) return;
  const wasOpen = widgets.classList.contains("open");
  closeAllFlyouts();
  if (!wasOpen) widgets.classList.add("open");
}

function toggleCalendar(e) {
  if (e) e.stopPropagation();
  const cal = document.getElementById("calendar-flyout");
  if (!cal) return;
  const wasOpen = cal.classList.contains("open");
  closeAllFlyouts();
  if (!wasOpen) cal.classList.add("open");
}

function toggleShowDesktop() {
  const windows = document.querySelectorAll(".window");
  let anyVisible = Array.from(windows).some((w) => w.style.display !== "none");
  windows.forEach((w) => {
    w.style.display = anyVisible ? "none" : "flex";
  });
  updateTaskbarIndicators();
}

function closeAllMobileWindows() {
  const windows = document.querySelectorAll(".window");
  windows.forEach((w) => w.remove());
  updateTaskbarIndicators();
  showToast(t("Homescreen", "Écran d'accueil"), "🏠");
}

function switchResumeTab(tab) {
  const digi = document.getElementById("resume-view-digital");
  const pdf = document.getElementById("resume-view-pdf");
  const btnDigi = document.getElementById("btn-tab-digital");
  const btnPdf = document.getElementById("btn-tab-pdf");
  if (!digi || !pdf) return;
  if (tab === "digital") {
    digi.style.display = "block";
    pdf.style.display = "none";
    if (btnDigi) btnDigi.classList.add("active");
    if (btnPdf) btnPdf.classList.remove("active");
  } else {
    digi.style.display = "none";
    pdf.style.display = "block";
    if (btnPdf) btnPdf.classList.add("active");
    if (btnDigi) btnDigi.classList.remove("active");
  }
}

function togglePhoneMode() {
  document.body.classList.toggle("phone-mode");
  const isPhone = document.body.classList.contains("phone-mode");
  const btn = document.getElementById("btn-phone-mode");
  if (btn) btn.classList.toggle("active", isPhone);
  showToast(
    isPhone
      ? t("Smartphone Mode Activated", "Mode Smartphone Activé")
      : t("Desktop Mode Activated", "Mode Bureau Activé"),
    "📱",
  );
}

function toggleCalendarMini() {
  const calFlyout = document.getElementById("calendar-flyout");
  if (calFlyout) calFlyout.classList.toggle("collapsed");
}

function clearNotifications() {
  const list = document.querySelector(".notif-list");
  if (list) {
    list.innerHTML = `<div style="text-align:center; padding: 24px; color:#94a3b8; font-size:12.5px;">${t("No new notifications", "Aucune nouvelle notification")}</div>`;
  }
  const badge = document.querySelector(".notif-count-badge");
  if (badge) badge.style.display = "none";
  showToast(t("Notifications cleared", "Notifications effacées"), "🔔");
}

function togglePowerMenu(e) {
  if (e) e.stopPropagation();
  const pm = document.getElementById("power-menu");
  if (pm) pm.classList.toggle("open");
}

function powerAction(action) {
  closeAllFlyouts();
  if (action === "sleep") {
    showToast(t("Entering sleep mode...", "Mise en veille..."), "💤");
  } else if (action === "restart") {
    const bootEl = document.getElementById("boot");
    if (bootEl) {
      bootEl.classList.remove("hide");
      setTimeout(() => bootEl.classList.add("hide"), 1200);
      showToast(t("Windows restarted successfully", "Système redémarré"), "↻");
    }
  } else if (action === "shutdown") {
    showToast(
      t(
        "To close this portfolio session, you can close the browser tab.",
        "Pour quitter, fermez simplement l'onglet.",
      ),
      "⏻",
    );
  }
}

/* ------------------------------------------------------------
   Quick Tiles & Theme Control
   ------------------------------------------------------------ */
function toggleQuickTile(btn) {
  btn.classList.toggle("active");
  const bTag = btn.querySelector("b");
  const name = bTag ? bTag.textContent : "Feature";
  showToast(
    `${name} ${btn.classList.contains("active") ? t("Enabled", "Activé") : t("Disabled", "Désactivé")}`,
    "⚙",
  );
}

function toggleDarkMode(btn) {
  document.body.classList.toggle("theme-light");
  const isDark = !document.body.classList.contains("theme-light");
  const statusEl = document.getElementById("theme-status");
  if (statusEl) statusEl.textContent = isDark ? "Enabled" : "Disabled";
  if (btn) btn.classList.toggle("active", isDark);
  showToast(isDark ? "Dark theme enabled" : "Light theme enabled", "🌙");
}

function adjustBrightness(val) {
  const vignette = document.querySelector(".rust-vignette");
  if (vignette) {
    const darkness = 1 - val / 100;
    vignette.style.background = `radial-gradient(circle at 50% 40%, rgba(4,6,10,${darkness * 0.6}) 0%, rgba(4,6,10,${0.65 + darkness * 0.3}) 55%, rgba(2,3,6,0.98) 100%)`;
  }
}

function adjustVolume(val) {
  showToast(`${t("Volume", "Volume")}: ${val}%`, "🔊");
}

function refreshDesktop() {
  const icons = document.getElementById("app-icons-grid");
  if (icons) {
    icons.style.opacity = "0.4";
    icons.style.transform = "scale(0.98)";
    setTimeout(() => {
      icons.style.opacity = "1";
      icons.style.transform = "scale(1)";
    }, 180);
    showToast(t("Desktop refreshed", "Bureau actualisé"), "↻");
  }
}

function changeIconSize(size) {
  const btns = document.querySelectorAll(".desktop-icon-btn");
  btns.forEach((b) => {
    if (size === "large") {
      b.style.width = "94px";
      b.style.height = "94px";
    } else {
      b.style.width = "82px";
      b.style.height = "82px";
    }
  });
  showToast(`${size} icons`, "▦");
}

/* Desktop Right Click Context Menu */
const desktopSurface = document.getElementById("desktop-surface");
const ctxMenu = document.getElementById("context-menu");

if (desktopSurface && ctxMenu) {
  desktopSurface.addEventListener("contextmenu", (e) => {
    if (
      e.target.closest(".window") ||
      e.target.closest(".win11-taskbar") ||
      e.target.closest(".win11-start-menu")
    ) {
      return;
    }
    e.preventDefault();
    closeAllFlyouts();
    ctxMenu.style.left = Math.min(e.clientX, window.innerWidth - 220) + "px";
    ctxMenu.style.top = Math.min(e.clientY, window.innerHeight - 250) + "px";
    ctxMenu.classList.add("open");
  });
}

document.addEventListener("click", (e) => {
  if (
    !e.target.closest("#startmenu") &&
    !e.target.closest("#start") &&
    !e.target.closest("#taskbar-search")
  ) {
    const menu = document.getElementById("startmenu");
    if (menu) menu.classList.remove("open");
  }
  if (
    !e.target.closest("#quick-settings") &&
    !e.target.closest("#btn-quick-settings")
  ) {
    const q = document.getElementById("quick-settings");
    if (q) q.classList.remove("open");
  }
  if (
    !e.target.closest("#widgets-panel") &&
    !e.target.closest("#btn-widgets")
  ) {
    const w = document.getElementById("widgets-panel");
    if (w) w.classList.remove("open");
  }
  if (
    !e.target.closest("#calendar-flyout") &&
    !e.target.closest("#btn-clock") &&
    !e.target.closest("#btn-bell")
  ) {
    const c = document.getElementById("calendar-flyout");
    if (c) c.classList.remove("open");
  }
  if (!e.target.closest("#context-menu")) {
    if (ctxMenu) ctxMenu.classList.remove("open");
  }
});

/* ------------------------------------------------------------
   Desktop Marquee Selection Box
   ------------------------------------------------------------ */
const selectionBox = document.getElementById("selection-box");
let isDraggingMarquee = false;
let marqueeStartX = 0,
  marqueeStartY = 0;

if (desktopSurface && selectionBox) {
  desktopSurface.addEventListener("mousedown", (e) => {
    if (
      e.target !== desktopSurface &&
      !e.target.classList.contains("rust-wallpaper")
    )
      return;
    isDraggingMarquee = true;
    marqueeStartX = e.clientX;
    marqueeStartY = e.clientY;
    selectionBox.style.left = marqueeStartX + "px";
    selectionBox.style.top = marqueeStartY + "px";
    selectionBox.style.width = "0px";
    selectionBox.style.height = "0px";
    selectionBox.style.display = "block";
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDraggingMarquee) return;
    let curX = e.clientX;
    let curY = e.clientY;
    let w = Math.abs(curX - marqueeStartX);
    let h = Math.abs(curY - marqueeStartY);
    selectionBox.style.left = Math.min(curX, marqueeStartX) + "px";
    selectionBox.style.top = Math.min(curY, marqueeStartY) + "px";
    selectionBox.style.width = w + "px";
    selectionBox.style.height = h + "px";
  });

  window.addEventListener("mouseup", () => {
    if (isDraggingMarquee) {
      isDraggingMarquee = false;
      selectionBox.style.display = "none";
    }
  });
}

/* ------------------------------------------------------------
   Language Switching (EN / FR)
   ------------------------------------------------------------ */
function applyTranslations() {
  const langBtn = document.getElementById("lang");
  const langMobile = document.getElementById("lang-mobile");
  const trayLang = document.getElementById("tray-lang");
  const subtitle = document.getElementById("subtitle");
  const heroAbout = document.getElementById("hero-about-text");
  const heroProjects = document.getElementById("hero-projects-text");
  const heroCv = document.getElementById("hero-cv-text");

  if (langBtn) langBtn.textContent = fr ? "EN" : "FR";
  if (langMobile) langMobile.textContent = fr ? "EN" : "FR";
  if (trayLang) trayLang.textContent = fr ? "FRA" : "ENG";

  if (subtitle) {
    subtitle.textContent = fr
      ? "DÉVELOPPEUR FULL-STACK"
      : "FULL-STACK DEVELOPER";
  }

  if (heroAbout) heroAbout.textContent = fr ? "À Propos" : "About Me";
  if (heroProjects) heroProjects.textContent = fr ? "Voir Projets" : "Explore Projects";
  if (heroCv) heroCv.textContent = fr ? "CV (PDF)" : "Resume (PDF)";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const enText = el.getAttribute("data-i18n-en");
    const frText = el.getAttribute("data-i18n-fr");
    if (fr && frText) el.textContent = frText;
    else if (!fr && enText) el.textContent = enText;
  });

  document.querySelectorAll("[data-i18n-placeholder-en]").forEach((el) => {
    const enPh = el.getAttribute("data-i18n-placeholder-en");
    const frPh = el.getAttribute("data-i18n-placeholder-fr");
    if (fr && frPh) el.setAttribute("placeholder", frPh);
    else if (!fr && enPh) el.setAttribute("placeholder", enPh);
  });

  if (typeof updateClock === 'function') updateClock();
  if (typeof renderCalendar === 'function') renderCalendar();
}

function toggleLanguage() {
  fr = !fr;
  try { localStorage.setItem("mfdal_os_lang", fr ? "fr" : "en"); } catch (e) {}

  applyTranslations();

  document.querySelectorAll(".window").forEach((win) => {
    const appName = win.dataset.name;
    const isMax = win.classList.contains("max");
    const l = win.style.left;
    const t = win.style.top;
    win.remove();
    if (appName) {
      openApp(appName);
      const reOpened = document.querySelector(`.window[data-name="${appName}"]`);
      if (reOpened) {
        if (isMax) reOpened.classList.add("max");
        reOpened.style.left = l;
        reOpened.style.top = t;
      }
    }
  });

  showToast(fr ? "Langue : Français" : "Language: English", "🌐");
}

/* ------------------------------------------------------------
   Live Clock & Monthly Calendar Synchronization
   ------------------------------------------------------------ */
function updateClock() {
  const d = new Date();
  const timeStr = d.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dateShortStr = d.toLocaleDateString("en-GB");
  const dateLongStr = d.toLocaleDateString(fr ? "fr-FR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const clockTimeEl = document.getElementById("clock-time");
  const clockDateEl = document.getElementById("clock-date");
  if (clockTimeEl) clockTimeEl.textContent = timeStr;
  if (clockDateEl) clockDateEl.textContent = dateShortStr;

  const phoneTime = document.getElementById("phone-status-time");
  const phoneDigi = document.getElementById("phone-digital-time");
  const phoneDate = document.getElementById("phone-date-sub");
  if (phoneTime) phoneTime.textContent = timeStr;
  if (phoneDigi) phoneDigi.textContent = timeStr;
  if (phoneDate) phoneDate.textContent = dateLongStr;

  const calTitle = document.getElementById("cal-date-title");
  if (calTitle) calTitle.textContent = dateLongStr;
}

function renderCalendar() {
  const grid = document.getElementById("cal-grid");
  if (!grid) return;
  const d = new Date();
  const curDay = d.getDate();
  const daysHeader = fr ? ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"] : ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  let html = daysHeader
    .map((dh) => `<div class="cal-head">${dh}</div>`)
    .join("");
  for (let i = 1; i <= 30; i++) {
    const isToday = i === curDay ? "today" : "";
    html += `<div class="cal-day ${isToday}">${i}</div>`;
  }
  grid.innerHTML = html;
}

/* ------------------------------------------------------------
   Event Binding & Boot Initialization
   ------------------------------------------------------------ */
document.querySelectorAll("[data-app]").forEach((el) => {
  el.addEventListener("click", () => {
    openApp(el.dataset.app);
  });
});

const startBtn = document.getElementById("start");
if (startBtn) startBtn.addEventListener("click", toggleStartMenu);

const langBtn = document.getElementById("lang");
if (langBtn) langBtn.addEventListener("click", toggleLanguage);

updateClock();
setInterval(updateClock, 1000);
renderCalendar();

// Hide Boot Screen after 800ms
const bootScreen = document.getElementById("boot");
if (bootScreen) {
  setTimeout(() => {
    bootScreen.classList.add("hide");
  }, 800);
}

// Desktop boot: welcome toast + auto-open About Me + restore language
setTimeout(() => {
  showToast(
    t(
      "Welcome to El Moufaddal Maadi's Windows 11 Portfolio. Click Start or any icon to explore.",
      "Bienvenue sur le portfolio Windows 11 d'El Moufaddal Maadi. Cliquez sur une icône pour explorer.",
    ),
    "👋",
    "El Moufaddal Maadi",
  );
}, 1200);

try {
  const welcomeEnabled = typeof getSetting === 'function' ? getSetting('welcome_on_startup', true) : true;
  if (!hasShownStartupWelcome && welcomeEnabled) {
    hasShownStartupWelcome = true;
    setTimeout(() => {
      if (typeof openApp === 'function') openApp('about');
    }, 900);
  }
} catch (err) { console.warn('Startup welcome error:', err); }

try {
  const savedLang = localStorage.getItem('mfdal_os_lang');
  if (savedLang === 'fr' && !fr) { fr = true; if (typeof applyTranslations === 'function') applyTranslations(); }
  else if (savedLang === 'en' && fr) { fr = false; if (typeof applyTranslations === 'function') applyTranslations(); }
} catch (e) {}

/* ------------------------------------------------------------
   Interactive Theme Management (Dark Noir, Blue, Purple, White)
   ------------------------------------------------------------ */
function toggleThemeDropdown(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById("theme-palette-menu");
  if (menu) {
    menu.classList.toggle("open");
  }
}

function setPortfolioTheme(themeName, itemEl) {
  // Clear any existing theme classes on body
  document.body.classList.remove("theme-noir", "theme-blue", "theme-purple", "theme-emerald", "theme-amber", "theme-light", "theme-dark");
  document.body.classList.add(themeName);

  // Update active status in dropdown
  const items = document.querySelectorAll(".theme-palette-item");
  items.forEach(it => it.classList.remove("active"));
  if (itemEl) itemEl.classList.add("active");

  const menu = document.getElementById("theme-palette-menu");
  if (menu) menu.classList.remove("open");

  const themeLabels = {
    "theme-noir": ["Obsidian Noir", "Noir Obsidienne"],
    "theme-blue": ["Midnight Cobalt", "Bleu Cobalt"],
    "theme-purple": ["Dark Velvet", "Velours Violet"],
    "theme-emerald": ["Deep Emerald", "Émeraude Sombre"],
    "theme-amber": ["Smoked Amber", "Ambre Fumé"]
  };

  const labelPair = themeLabels[themeName] || ["Theme", "Thème"];
  showToast(t(`Theme set to ${labelPair[0]}`, `Thème activé : ${labelPair[1]}`), "🎨");
}

document.addEventListener("click", (e) => {
  if (!e.target.closest("#theme-palette-wrapper")) {
    const menu = document.getElementById("theme-palette-menu");
    if (menu) menu.classList.remove("open");
  }
});

/* ------------------------------------------------------------
   Background Video & Tint Controls
   ------------------------------------------------------------ */
function toggleBackgroundVideo() {
  const v = document.getElementById("desktop-bg-video");
  if (!v) return;
  if (v.paused) {
    v.play();
    showToast(t("Background video playing", "Vidéo d'arrière-plan activée"), "🎬");
  } else {
    v.pause();
    showToast(t("Background video paused", "Vidéo d'arrière-plan en pause"), "⏸");
  }
}

function toggleVideoTint() {
  const tint = document.getElementById("video-theme-tint");
  if (!tint) return;
  if (tint.style.display === "none") {
    tint.style.display = "block";
    showToast(t("Dynamic theme color tint enabled", "Teinte de thème activée"), "🎨");
  } else {
    tint.style.display = "none";
    showToast(t("Color tint disabled", "Teinte de thème désactivée"), "⚪");
  }
}

/* ------------------------------------------------------------
   Settings App Tab Switching Logic
   ------------------------------------------------------------ */
function switchSettingsTab(tabName, btnElement) {
  document.querySelectorAll(".settings-nav-item").forEach(b => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  document.querySelectorAll(".settings-tab-page").forEach(p => p.classList.remove("active"));
  const target = document.getElementById("tab-" + tabName);
  if (target) target.classList.add("active");
}



// ==========================================
// SETTINGS WINDOW RENDERER & LOGIC
// ==========================================
let currentSettingsTab = 'general';

function switchSettingsTab(tabName) {
  currentSettingsTab = tabName;
  document.querySelectorAll('.settings-nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.settings-panel').forEach(panel => {
    panel.style.display = panel.id === `settings-panel-${tabName}` ? 'block' : 'none';
  });
}

function renderSettingsWindow() {
  const welcomeChecked = getSetting('welcome_on_startup', true) ? 'checked' : '';
  const iconsChecked = getSetting('show_desktop_icons', true) ? 'checked' : '';
  const motionChecked = getSetting('reduce_motion', false) ? 'checked' : '';
  return `
    <div class="settings-container">
      <aside class="settings-sidebar">
        <div class="settings-sidebar-header">
          <span class="settings-icon">⚙</span>
          <h2>${t("Settings", "Paramètres")}</h2>
        </div>
        <nav class="settings-nav">
          <button class="settings-nav-item ${currentSettingsTab === 'general' ? 'active' : ''}" data-tab="general" onclick="switchSettingsTab('general')">
            <span class="nav-icon">🛠</span> ${t("General", "Général")}
          </button>
          <button class="settings-nav-item ${currentSettingsTab === 'personalization' ? 'active' : ''}" data-tab="personalization" onclick="switchSettingsTab('personalization')">
            <span class="nav-icon">🎨</span> ${t("Personalization", "Personnalisation")}
          </button>
          <button class="settings-nav-item ${currentSettingsTab === 'desktop' ? 'active' : ''}" data-tab="desktop" onclick="switchSettingsTab('desktop')">
            <span class="nav-icon">🖥</span> ${t("Desktop", "Bureau")}
          </button>
          <button class="settings-nav-item ${currentSettingsTab === 'accessibility' ? 'active' : ''}" data-tab="accessibility" onclick="switchSettingsTab('accessibility')">
            <span class="nav-icon">♿</span> ${t("Accessibility", "Accessibilité")}
          </button>
          <button class="settings-nav-item ${currentSettingsTab === 'about' ? 'active' : ''}" data-tab="about" onclick="switchSettingsTab('about')">
            <span class="nav-icon">ℹ</span> ${t("About", "À Propos")}
          </button>
        </nav>
      </aside>
      <main class="settings-content">
        <div class="settings-panel" id="settings-panel-general" style="display: ${currentSettingsTab === 'general' ? 'block' : 'none'};">
          <h3 class="settings-section-title">${t("General Settings", "Paramètres Généraux")}</h3>
          <p class="settings-section-desc">${t("Manage startup behavior, language, and system preferences.", "Gérez le comportement au démarrage, la langue et les préférences système.")}</p>
          <div class="settings-group">
            <div class="settings-item">
              <div class="settings-item-info">
                <span class="settings-item-title">${t("Show welcome window on startup", "Fenêtre de bienvenue au démarrage")}</span>
                <span class="settings-item-desc">${t("Automatically opens the About Me profile on every page load.", "Ouvre automatiquement le profil À Propos à chaque chargement.")}</span>
              </div>
              <label class="switch"><input type="checkbox" ${welcomeChecked} onchange="toggleSettingWelcome(this.checked)"><span class="slider"></span></label>
            </div>
            <div class="settings-item">
              <div class="settings-item-info">
                <span class="settings-item-title">${t("Display Language", "Langue d'Affichage")}</span>
                <span class="settings-item-desc">${t("Toggle between English and French interface.", "Basculer entre l'interface anglaise et française.")}</span>
              </div>
              <button class="settings-btn-action" onclick="toggleLanguage()">${t("Switch (EN / FR)", "Basculer (EN / FR)")}</button>
            </div>
            <div class="settings-item">
              <div class="settings-item-info">
                <span class="settings-item-title">${t("Reset Preferences", "Réinitialiser les Préférences")}</span>
                <span class="settings-item-desc">${t("Restore all default settings.", "Restaure tous les paramètres par défaut.")}</span>
              </div>
              <button class="settings-btn-action btn-danger" onclick="resetAllPreferences()">${t("Reset to Defaults", "Réinitialiser")}</button>
            </div>
          </div>
        </div>
        <div class="settings-panel" id="settings-panel-personalization" style="display: ${currentSettingsTab === 'personalization' ? 'block' : 'none'};">
          <h3 class="settings-section-title">${t("Personalization & Themes", "Personnalisation & Thèmes")}</h3>
          <p class="settings-section-desc">${t("Select one of the 5 curated OS aesthetics.", "Sélectionnez l'une des 5 esthétiques du système.")}</p>
          <div class="settings-group">
            <div class="theme-picker-grid">
              <div class="theme-tile ${getActiveTheme() === 'noir' ? 'active' : ''}" onclick="switchTheme('noir')">
                <div class="theme-preview noir-preview"></div>
                <span class="theme-tile-name">Obsidian Noir</span>
              </div>
              <div class="theme-tile ${getActiveTheme() === 'blue' ? 'active' : ''}" onclick="switchTheme('blue')">
                <div class="theme-preview blue-preview"></div>
                <span class="theme-tile-name">Midnight Cobalt</span>
              </div>
              <div class="theme-tile ${getActiveTheme() === 'purple' ? 'active' : ''}" onclick="switchTheme('purple')">
                <div class="theme-preview purple-preview"></div>
                <span class="theme-tile-name">Dark Velvet</span>
              </div>
              <div class="theme-tile ${getActiveTheme() === 'emerald' ? 'active' : ''}" onclick="switchTheme('emerald')">
                <div class="theme-preview emerald-preview"></div>
                <span class="theme-tile-name">Deep Emerald</span>
              </div>
              <div class="theme-tile ${getActiveTheme() === 'amber' ? 'active' : ''}" onclick="switchTheme('amber')">
                <div class="theme-preview amber-preview"></div>
                <span class="theme-tile-name">Smoked Amber</span>
              </div>
            </div>
          </div>
        </div>
        <div class="settings-panel" id="settings-panel-desktop" style="display: ${currentSettingsTab === 'desktop' ? 'block' : 'none'};">
          <h3 class="settings-section-title">${t("Desktop Settings", "Paramètres du Bureau")}</h3>
          <p class="settings-section-desc">${t("Configure desktop icons visibility.", "Configurez la visibilité des icônes du bureau.")}</p>
          <div class="settings-group">
            <div class="settings-item">
              <div class="settings-item-info">
                <span class="settings-item-title">${t("Show Desktop Icons", "Afficher les icônes du bureau")}</span>
                <span class="settings-item-desc">${t("Toggle app shortcut icons on the desktop workspace.", "Affiche ou masque les raccourcis d'applications sur le bureau.")}</span>
              </div>
              <label class="switch"><input type="checkbox" ${iconsChecked} onchange="toggleDesktopIconsVisible(this.checked)"><span class="slider"></span></label>
            </div>
          </div>
        </div>
        <div class="settings-panel" id="settings-panel-accessibility" style="display: ${currentSettingsTab === 'accessibility' ? 'block' : 'none'};">
          <h3 class="settings-section-title">${t("Accessibility", "Accessibilité")}</h3>
          <p class="settings-section-desc">${t("Motion and focus controls for enhanced ergonomics.", "Contrôles de mouvement et de mise au point.")}</p>
          <div class="settings-group">
            <div class="settings-item">
              <div class="settings-item-info">
                <span class="settings-item-title">${t("Reduce Motion", "Réduire les animations")}</span>
                <span class="settings-item-desc">${t("Minimize window transitions and animation effects.", "Minimise les transitions et effets d'animation.")}</span>
              </div>
              <label class="switch"><input type="checkbox" ${motionChecked} onchange="toggleReduceMotion(this.checked)"><span class="slider"></span></label>
            </div>
          </div>
        </div>
        <div class="settings-panel" id="settings-panel-about" style="display: ${currentSettingsTab === 'about' ? 'block' : 'none'};">
          <h3 class="settings-section-title">${t("About MFDAL-OS", "À Propos de MFDAL-OS")}</h3>
          <div class="settings-group">
            <div class="about-sys-spec">
              <div class="spec-row"><span class="spec-label">${t("Edition", "Édition")}</span><span class="spec-val">MFDAL-OS 2.0 (Windows 11 Portfolio)</span></div>
              <div class="spec-row"><span class="spec-label">${t("Developer", "Développeur")}</span><span class="spec-val">El Moufaddal Maadi</span></div>
              <div class="spec-row"><span class="spec-label">${t("Role", "Rôle")}</span><span class="spec-val">Full-Stack Developer & Automation Analyst</span></div>
              <div class="spec-row"><span class="spec-label">${t("Location", "Localisation")}</span><span class="spec-val">Tangier, Morocco</span></div>
              <div class="spec-row"><span class="spec-label">${t("Architecture", "Architecture")}</span><span class="spec-val">Vanilla JS · CSS3 Glassmorphism</span></div>
            </div>
            <div style="margin-top:16px;text-align:right;">
              <button class="settings-btn-action" onclick="openApp('about')">👤 ${t("Open Full Profile", "Ouvrir le Profil")}</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  `;
}

function getActiveTheme() {
  if (document.body.classList.contains('theme-blue')) return 'blue';
  if (document.body.classList.contains('theme-purple')) return 'purple';
  if (document.body.classList.contains('theme-emerald')) return 'emerald';
  if (document.body.classList.contains('theme-amber')) return 'amber';
  return 'noir';
}

function switchTheme(theme) {
  if (typeof setPortfolioTheme === 'function') {
    setPortfolioTheme('theme-' + theme);
  } else {
    document.body.classList.remove('theme-noir','theme-blue','theme-purple','theme-emerald','theme-amber');
    document.body.classList.add('theme-' + theme);
    localStorage.setItem('mfdal_active_theme', 'theme-' + theme);
  }
  const win = document.querySelector('.window[data-name="settings"]');
  if (win) { const b = win.querySelector('.content'); if (b) b.innerHTML = renderSettingsWindow(); }
}

function getSetting(key, defVal) {
  try { const v = localStorage.getItem('mfdal_setting_' + key); return v === null ? defVal : JSON.parse(v); }
  catch (e) { return defVal; }
}
function setSetting(key, val) {
  try { localStorage.setItem('mfdal_setting_' + key, JSON.stringify(val)); }
  catch (e) {}
}
function toggleSettingWelcome(checked) { setSetting('welcome_on_startup', checked); }
function toggleDesktopIconsVisible(checked) {
  setSetting('show_desktop_icons', checked);
  const g = document.getElementById('app-icons-grid');
  if (g) g.style.display = checked ? '' : 'none';
}
function toggleReduceMotion(checked) {
  setSetting('reduce_motion', checked);
  document.body.classList.toggle('reduced-motion', checked);
}
function resetAllPreferences() {
  if (!confirm(t('Reset all settings to defaults?', 'Réinitialiser tous les paramètres ?'))) return;
  ['welcome_on_startup','show_desktop_icons','reduce_motion'].forEach(k => localStorage.removeItem('mfdal_setting_' + k));
  localStorage.removeItem('mfdal_wordle_state');
  localStorage.removeItem('mfdal_active_theme');
  localStorage.removeItem('mfdal_2048_best');
  document.body.classList.remove('reduced-motion');
  const g = document.getElementById('app-icons-grid'); if (g) g.style.display = '';
  switchTheme('noir');
  const w = document.querySelector('.window[data-name="settings"]');
  if (w) { const b = w.querySelector('.content'); if (b) b.innerHTML = renderSettingsWindow(); }
  showToast(t('Settings reset to defaults.', 'Paramètres réinitialisés.'), '⚙');
}

document.addEventListener('DOMContentLoaded', () => {
  if (!getSetting('show_desktop_icons', true)) { const g = document.getElementById('app-icons-grid'); if (g) g.style.display = 'none'; }
  const prefRed = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (getSetting('reduce_motion', prefRed)) document.body.classList.add('reduced-motion');
});

// Single global keyboard listener for Games (Wordle + 2048)
if (!window.__mfdalGamesKeyListenerAttached) {
  window.__mfdalGamesKeyListenerAttached = true;
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) return;

    const gw = document.querySelector('.window[data-name="games"]');
    if (!gw || gw.style.display === 'none') return;

    const wordleView = document.getElementById('wordle-view');
    const g2048View = document.getElementById('g2048-view');

    if (wordleView && wordleView.style.display !== 'none') {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleWordleKey('ENTER');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleWordleKey('BACK');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleWordleKey(e.key.toUpperCase());
      }
    } else if (g2048View && g2048View.style.display !== 'none') {
      const k = e.key.toLowerCase();
      if (e.key === 'ArrowUp' || k === 'w') { e.preventDefault(); move2048('up'); }
      else if (e.key === 'ArrowDown' || k === 's') { e.preventDefault(); move2048('down'); }
      else if (e.key === 'ArrowLeft' || k === 'a') { e.preventDefault(); move2048('left'); }
      else if (e.key === 'ArrowRight' || k === 'd') { e.preventDefault(); move2048('right'); }
    }
  });
}

// ==========================================
// GAMES ENGINE: MINESWEEPER, WORDLE & 2048
// ==========================================
function switchGameTab(tab) {
  currentGameTab = tab;
  document.querySelectorAll('.games-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.games-view').forEach(v => { v.classList.remove('active'); v.style.display = 'none'; });
  const ab = document.getElementById('tab-' + tab + '-btn');
  const av = document.getElementById(tab + '-view');
  if (ab) ab.classList.add('active');
  if (av) { av.classList.add('active'); av.style.display = 'block'; }
}

// ------------------------------------------
// MINESWEEPER
// ------------------------------------------
let msDifficulty='beginner', msRows=9, msCols=9, msMines=10;
let msBoard=[], msRevealed=[], msFlagged=[];
let msGameOver=false, msTimer=0, msTimerInterval=null, msFirstClick=true, msFlagMode=false;
const msConfigs={beginner:{rows:9,cols:9,mines:10},intermediate:{rows:16,cols:16,mines:40},expert:{rows:16,cols:30,mines:99}};

function initMinesweeper(diff) {
  if (diff) msDifficulty = diff;
  const cfg = msConfigs[msDifficulty] || msConfigs.beginner;
  msRows = cfg.rows; msCols = cfg.cols; msMines = cfg.mines;
  msGameOver = false; msFirstClick = true; msTimer = 0;
  clearInterval(msTimerInterval); msTimerInterval = null;
  document.querySelectorAll('.ms-diff-btn').forEach(b => b.classList.remove('active'));
  const ab = Array.from(document.querySelectorAll('.ms-diff-btn')).find(b => b.getAttribute('onclick') && b.getAttribute('onclick').includes(msDifficulty));
  if (ab) ab.classList.add('active');
  const fe = document.getElementById('ms-face'); if (fe) fe.textContent = '😊';
  const te = document.getElementById('ms-timer'); if (te) te.textContent = '000';
  msBoard = Array(msRows).fill(null).map(() => Array(msCols).fill(0));
  msRevealed = Array(msRows).fill(null).map(() => Array(msCols).fill(false));
  msFlagged = Array(msRows).fill(null).map(() => Array(msCols).fill(false));
  updateMsMineCount();
  renderMsBoard();
}
function restartMinesweeper() { initMinesweeper(msDifficulty); }
function toggleMinesweeperFlagMode() {
  msFlagMode = !msFlagMode;
  const btn = document.getElementById('ms-flag-toggle');
  if (btn) {
    btn.classList.toggle('active', msFlagMode);
    btn.textContent = msFlagMode ? '🚩 ' + t('Flag Mode: ON', 'Mode Drapeau : OUI') : '🚩 ' + t('Flag Mode: OFF', 'Mode Drapeau : NON');
  }
}
function updateMsMineCount() {
  let fc = 0;
  for (let r = 0; r < msRows; r++) for (let c = 0; c < msCols; c++) if (msFlagged[r] && msFlagged[r][c]) fc++;
  const rem = msMines - fc;
  const el = document.getElementById('ms-mine-count');
  if (el) { const s = rem < 0 ? '-' : ''; el.textContent = s + String(Math.min(999, Math.abs(rem))).padStart(3, '0'); }
}
function startMsTimer() {
  if (msTimerInterval) return;
  msTimerInterval = setInterval(() => {
    msTimer++;
    const te = document.getElementById('ms-timer');
    if (te) te.textContent = String(Math.min(999, msTimer)).padStart(3, '0');
  }, 1000);
}
function placeMines(fr_, fc_) {
  let placed = 0;
  while (placed < msMines) {
    const r = Math.floor(Math.random() * msRows), c = Math.floor(Math.random() * msCols);
    if (Math.abs(r - fr_) <= 1 && Math.abs(c - fc_) <= 1) continue;
    if (msBoard[r][c] === 'M') continue;
    msBoard[r][c] = 'M'; placed++;
  }
  for (let r = 0; r < msRows; r++) for (let c = 0; c < msCols; c++) {
    if (msBoard[r][c] === 'M') continue;
    let n = 0;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < msRows && nc >= 0 && nc < msCols && msBoard[nr][nc] === 'M') n++;
    }
    msBoard[r][c] = n;
  }
}
function renderMsBoard() {
  const grid = document.getElementById('ms-grid'); if (!grid) return;
  grid.style.gridTemplateColumns = `repeat(${msCols}, 28px)`;
  grid.style.gridTemplateRows = `repeat(${msRows}, 28px)`;
  grid.innerHTML = '';
  for (let r = 0; r < msRows; r++) for (let c = 0; c < msCols; c++) {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'ms-cell'; cell.dataset.r = r; cell.dataset.c = c;
    const rr = r, cc = c;
    cell.addEventListener('click', () => { if (msFlagMode) handleMsRightClick(rr, cc); else handleMsLeftClick(rr, cc); });
    cell.addEventListener('contextmenu', e => { e.preventDefault(); handleMsRightClick(rr, cc); });
    grid.appendChild(cell);
  }
}
function handleMsLeftClick(r, c) {
  if (msGameOver || msFlagged[r][c] || msRevealed[r][c]) return;
  if (msFirstClick) { msFirstClick = false; placeMines(r, c); startMsTimer(); }
  if (msBoard[r][c] === 'M') {
    msGameOver = true; clearInterval(msTimerInterval); msTimerInterval = null;
    const fe = document.getElementById('ms-face'); if (fe) fe.textContent = '😵';
    revealAllMines(r, c); return;
  }
  revealCell(r, c); checkMsWin();
}
function handleMsRightClick(r, c) {
  if (msGameOver || msRevealed[r][c]) return;
  msFlagged[r][c] = !msFlagged[r][c]; updateMsMineCount();
  const cell = document.querySelector(`.ms-cell[data-r="${r}"][data-c="${c}"]`);
  if (cell) { cell.classList.toggle('flagged', msFlagged[r][c]); cell.textContent = msFlagged[r][c] ? '🚩' : ''; }
}
function revealCell(r, c) {
  if (r < 0 || r >= msRows || c < 0 || c >= msCols) return;
  if (msRevealed[r][c] || msFlagged[r][c]) return;
  msRevealed[r][c] = true;
  const cell = document.querySelector(`.ms-cell[data-r="${r}"][data-c="${c}"]`); if (!cell) return;
  cell.classList.add('revealed'); const val = msBoard[r][c];
  if (val > 0) { cell.textContent = val; cell.dataset.val = val; }
  else if (val === 0) { for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr !== 0 || dc !== 0) revealCell(r + dr, c + dc); }
}
function revealAllMines(hr, hc) {
  for (let r = 0; r < msRows; r++) for (let c = 0; c < msCols; c++) {
    const cell = document.querySelector(`.ms-cell[data-r="${r}"][data-c="${c}"]`); if (!cell) continue;
    if (msBoard[r][c] === 'M' && !msFlagged[r][c]) {
      cell.classList.add('revealed', 'mine'); cell.textContent = '💣';
      if (r === hr && c === hc) cell.classList.add('mine-hit');
    } else if (msFlagged[r][c] && msBoard[r][c] !== 'M') {
      cell.classList.add('revealed', 'mine-wrong'); cell.textContent = '❌';
    }
  }
}
function checkMsWin() {
  let u = 0;
  for (let r = 0; r < msRows; r++) for (let c = 0; c < msCols; c++) if (msBoard[r][c] !== 'M' && !msRevealed[r][c]) u++;
  if (u === 0) {
    msGameOver = true; clearInterval(msTimerInterval); msTimerInterval = null;
    const fe = document.getElementById('ms-face'); if (fe) fe.textContent = '😎';
    for (let r = 0; r < msRows; r++) for (let c = 0; c < msCols; c++) if (msBoard[r][c] === 'M' && !msFlagged[r][c]) handleMsRightClick(r, c);
  }
}

// ------------------------------------------
// WORDLE (Real English 5-letter words)
// ------------------------------------------
const WORDLE_ANSWERS = [
  "ABOUT","ABOVE","ACTOR","ACUTE","ADMIT","ADOPT","ADULT","AFTER","AGAIN","AGENT",
  "AGREE","AHEAD","ALARM","ALBUM","ALERT","ALIKE","ALIVE","ALLOW","ALONE","ALONG",
  "ALTER","AMONG","ANGER","ANGLE","ANGRY","APART","APPLE","APPLY","ARENA","ARGUE",
  "ARISE","ARRAY","ASIDE","ASSET","AUDIO","AUDIT","AVOID","AWARD","AWARE","BADLY",
  "BAKER","BASES","BASIC","BASIS","BEACH","BEGAN","BEGIN","BEGUN","BEING","BELOW",
  "BENCH","BILLY","BIRTH","BLACK","BLAME","BLIND","BLOCK","BLOOD","BOARD","BOOST",
  "BOOTH","BOUND","BRAIN","BRAND","BREAD","BREAK","BREED","BRIEF","BRING","BROAD",
  "BROKE","BROWN","BUILD","BUILT","BUYER","CABLE","CALIF","CARRY","CATCH","CAUSE",
  "CHAIN","CHAIR","CHART","CHASE","CHEAP","CHECK","CHEST","CHIEF","CHILD","CHINA",
  "CHOSE","CIVIL","CLAIM","CLASS","CLEAN","CLEAR","CLICK","CLOCK","CLOSE","CLOUD",
  "COACH","COAST","COULD","COUNT","COURT","COVER","CRAFT","CRASH","CREAM","CRIME",
  "CROSS","CROWD","CROWN","CURVE","CYCLE","DAILY","DANCE","DATED","DEALT","DEATH",
  "DEBUT","DELAY","DEPTH","DOING","DOUBT","DOZEN","DRAFT","DRAMA","DRAWN","DREAM",
  "DRESS","DRINK","DRIVE","DROVE","DYING","EAGER","EARLY","EARTH","EIGHT","ELITE",
  "EMPTY","ENEMY","ENJOY","ENTER","ENTRY","EQUAL","ERROR","EVENT","EVERY","EXACT",
  "EXIST","EXTRA","FAITH","FALSE","FAULT","FIBER","FIELD","FIFTH","FIFTY","FIGHT",
  "FINAL","FIRST","FIXED","FLASH","FLEET","FLOOR","FLUID","FOCUS","FORCE","FORTH",
  "FORTY","FORUM","FOUND","FRAME","FRANK","FRAUD","FRESH","FRONT","FRUIT","FULLY",
  "FUNNY","GIANT","GIVEN","GLASS","GLOBE","GOING","GRACE","GRADE","GRAND","GRANT",
  "GRASS","GREAT","GREEN","GROSS","GROUP","GROWN","GUARD","GUESS","GUEST","GUIDE",
  "HAPPY","HARRY","HEART","HEAVY","HENCE","HENRY","HORSE","HOTEL","HOUSE","HUMAN",
  "IDEAL","IMAGE","INDEX","INNER","INPUT","ISSUE","JAPAN","JIMMY","JOINT","JONES",
  "JUDGE","KNOWN","LABEL","LARGE","LASER","LATER","LAUGH","LAYER","LEARN","LEASE",
  "LEAST","LEAVE","LEGAL","LEVEL","LEWIS","LIGHT","LIMIT","LINKS","LIVES","LOCAL",
  "LOGIC","LOOSE","LOWER","LUCKY","LUNCH","LYING","MAGIC","MAJOR","MAKER","MARCH",
  "MARIA","MATCH","MAYBE","MAYOR","MEANT","MEDIA","METAL","MIGHT","MINOR","MINUS",
  "MIXED","MODEL","MONEY","MONTH","MORAL","MOTOR","MOUNT","MOUSE","MOUTH","MOVIE",
  "MUSIC","NEEDS","NEVER","NEWLY","NIGHT","NOISE","NORTH","NOTED","NOVEL","NURSE",
  "OCCUR","OCEAN","OFFER","OFTEN","ORDER","OTHER","OUGHT","PAINT","PANEL","PAPER",
  "PARTY","PEACE","PETER","PHASE","PHONE","PHOTO","PIECE","PILOT","PITCH","PLACE",
  "PLAIN","PLANE","PLANT","PLATE","POINT","POUND","POWER","PRESS","PRICE","PRIDE",
  "PRIME","PRINT","PRIOR","PRIZE","PROOF","PROUD","PROVE","QUEEN","QUICK","QUIET",
  "QUITE","RADIO","RAISE","RANGE","RAPID","RATIO","REACH","REACT","READY","REFER",
  "RIGHT","RIVAL","RIVER","ROBIN","ROGER","ROMAN","ROUGH","ROUND","ROUTE","ROYAL",
  "RURAL","SCALE","SCENE","SCOPE","SCORE","SENSE","SERVE","SEVEN","SHALL","SHAPE",
  "SHARE","SHARP","SHEET","SHELF","SHELL","SHIFT","SHIRT","SHOCK","SHOOT","SHORT",
  "SHOWN","SIGHT","SINCE","SIXTH","SIXTY","SIZED","SKILL","SLEEP","SLIDE","SMALL",
  "SMART","SMILE","SMITH","SMOKE","SOLID","SOLVE","SORRY","SOUND","SOUTH","SPACE",
  "SPARE","SPEAK","SPEED","SPEND","SPENT","SPLIT","SPOKE","SPORT","STAFF","STAGE",
  "STAKE","STAND","START","STATE","STEAM","STEEL","STICK","STILL","STOCK","STONE",
  "STOOD","STORE","STORM","STORY","STRIP","STUCK","STUDY","STUFF","STYLE","SUGAR",
  "SUITE","SUPER","SWEET","TABLE","TAKEN","TASTE","TAXES","TEACH","TEETH","TERRY",
  "TEXAS","THANK","THEFT","THEIR","THEME","THERE","THESE","THICK","THING","THINK",
  "THIRD","THOSE","THREE","THREW","THROW","TIGHT","TIMES","TIRED","TITLE","TODAY",
  "TOPIC","TOTAL","TOUCH","TOUGH","TOWER","TRACK","TRADE","TRAIN","TREAT","TREND",
  "TRIAL","TRIED","TRIES","TRUCK","TRULY","TRUST","TRUTH","TWICE","UNDER","UNDUE",
  "UNION","UNITY","UNTIL","UPPER","UPSET","URBAN","USAGE","USUAL","VALID","VALUE",
  "VIDEO","VIRUS","VISIT","VITAL","VOICE","WASTE","WATCH","WATER","WHEEL","WHERE",
  "WHICH","WHILE","WHITE","WHOLE","WHOSE","WOMAN","WOMEN","WORLD","WORRY","WORSE",
  "WORST","WORTH","WOULD","WOUND","WRITE","WRONG","WROTE","YIELD","YOUNG","YOUTH",
  "ASYNC","CACHE","FLASK","LINUX","PROXY","QUERY","REDIS","SHARD","SPARK","STACK",
  "SWIFT","TOKEN","PIVOT","DEBUG","QUEUE","FETCH","PATCH","GRAPH","CRANE","SLATE"
];
const WORDLE_VALID_SET = new Set(WORDLE_ANSWERS);

let wordleTarget = "", wordleGuesses = [], wordleCurrentGuess = "", wordleIsDaily = true, wordleGameOver = false;

function getDailyWord() {
  const d = new Date(), ds = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  let hash = 0;
  for (let i = 0; i < ds.length; i++) { hash = (hash << 5) - hash + ds.charCodeAt(i); hash |= 0; }
  return { word: WORDLE_ANSWERS[Math.abs(hash) % WORDLE_ANSWERS.length], key: ds };
}

function initWordle(isRandom = false) {
  wordleIsDaily = !isRandom;
  wordleGameOver = false;
  wordleCurrentGuess = "";
  wordleGuesses = [];
  const db = document.getElementById('wordle-mode-daily'), rb = document.getElementById('wordle-mode-random');
  if (db && rb) { db.classList.toggle('active', wordleIsDaily); rb.classList.toggle('active', !wordleIsDaily); }
  const me = document.getElementById('wordle-msg'); if (me) me.textContent = '';

  if (wordleIsDaily) {
    const di = getDailyWord(); wordleTarget = di.word;
    const sv = localStorage.getItem('mfdal_wordle_state');
    if (sv) {
      try {
        const p = JSON.parse(sv);
        if (p.key === di.key) {
          wordleGuesses = Array.isArray(p.guesses) ? p.guesses : [];
          wordleGameOver = Boolean(p.gameOver);
        }
      } catch (e) {}
    }
  } else {
    wordleTarget = WORDLE_ANSWERS[Math.floor(Math.random() * WORDLE_ANSWERS.length)];
  }
  renderWordleBoard();
  renderWordleKeyboard();
  if (wordleGameOver && me) {
    const won = wordleGuesses[wordleGuesses.length - 1] === wordleTarget;
    me.textContent = won ? t('Splendid! Puzzle Solved!', 'Bravo ! Mot trouvé !') : `${t('Answer was', 'La réponse était')} : ${wordleTarget}`;
  }
}

function restartWordle() {
  if (wordleIsDaily) {
    localStorage.removeItem('mfdal_wordle_state');
    initWordle(false);
  } else {
    initWordle(true);
  }
}

function saveWordleState() {
  if (!wordleIsDaily) return;
  const d = new Date(), ds = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  localStorage.setItem('mfdal_wordle_state', JSON.stringify({ key: ds, guesses: wordleGuesses, gameOver: wordleGameOver }));
}

function evaluateWordleGuess(guess, target) {
  const res = Array(5).fill('absent'), tc = target.split(''), gc = guess.split(''), rem = {};
  for (let i = 0; i < 5; i++) {
    if (gc[i] === tc[i]) res[i] = 'correct';
    else rem[tc[i]] = (rem[tc[i]] || 0) + 1;
  }
  for (let i = 0; i < 5; i++) {
    if (res[i] !== 'correct' && rem[gc[i]] > 0) { res[i] = 'present'; rem[gc[i]]--; }
  }
  return res;
}

function renderWordleBoard() {
  const board = document.getElementById('wordle-board'); if (!board) return;
  board.innerHTML = '';
  for (let r = 0; r < 6; r++) {
    const row = document.createElement('div'); row.className = 'wordle-row';
    const guess = wordleGuesses[r] || (r === wordleGuesses.length ? wordleCurrentGuess : "");
    const fb = wordleGuesses[r] ? evaluateWordleGuess(guess, wordleTarget) : [];
    for (let c = 0; c < 5; c++) {
      const tile = document.createElement('div'); tile.className = 'wordle-tile';
      const ch = guess[c] || ""; tile.textContent = ch;
      if (ch) tile.classList.add('pop');
      if (fb[c]) tile.classList.add(fb[c]);
      row.appendChild(tile);
    }
    board.appendChild(row);
  }
}

function renderWordleKeyboard() {
  const kb = document.getElementById('wordle-keyboard'); if (!kb) return;
  kb.innerHTML = '';
  const rows = [["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L"],["ENTER","Z","X","C","V","B","N","M","BACK"]];
  const ls = {};
  wordleGuesses.forEach(g => {
    const fb = evaluateWordleGuess(g, wordleTarget);
    for (let i = 0; i < 5; i++) {
      const ch = g[i], f = fb[i];
      if (f === 'correct') ls[ch] = 'correct';
      else if (f === 'present' && ls[ch] !== 'correct') ls[ch] = 'present';
      else if (f === 'absent' && !ls[ch]) ls[ch] = 'absent';
    }
  });
  rows.forEach(row => {
    const re = document.createElement('div'); re.className = 'wordle-kb-row';
    row.forEach(key => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wordle-key';
      btn.textContent = key === 'BACK' ? '⌫' : (key === 'ENTER' ? t('ENTER', 'ENTRÉE') : key);
      if (key === 'ENTER' || key === 'BACK') btn.classList.add('wide');
      if (ls[key]) btn.classList.add(ls[key]);
      btn.addEventListener('click', () => handleWordleKey(key));
      re.appendChild(btn);
    });
    kb.appendChild(re);
  });
}

function handleWordleKey(key) {
  if (wordleGameOver) return;
  const me = document.getElementById('wordle-msg');
  if (key === 'ENTER') {
    if (wordleCurrentGuess.length < 5) {
      if (me) me.textContent = t('Not enough letters', 'Pas assez de lettres');
      setTimeout(() => { if (me && !wordleGameOver) me.textContent = ''; }, 1500);
      return;
    }
    if (!WORDLE_VALID_SET.has(wordleCurrentGuess)) {
      if (me) me.textContent = t('Not in word list', 'Mot non reconnu');
      setTimeout(() => { if (me && !wordleGameOver) me.textContent = ''; }, 1500);
      return;
    }
    wordleGuesses.push(wordleCurrentGuess);
    const won = wordleCurrentGuess === wordleTarget;
    if (won) {
      wordleGameOver = true;
      if (me) me.textContent = t('Splendid! You won! 🎉', 'Bravo ! Mot trouvé ! 🎉');
    } else if (wordleGuesses.length === 6) {
      wordleGameOver = true;
      if (me) me.textContent = `${t('Game Over! Word was', 'Terminé ! Le mot était')} : ${wordleTarget}`;
    }
    wordleCurrentGuess = "";
    saveWordleState();
    renderWordleBoard();
    renderWordleKeyboard();
  } else if (key === 'BACK') {
    if (wordleCurrentGuess.length > 0) {
      wordleCurrentGuess = wordleCurrentGuess.slice(0, -1);
      renderWordleBoard();
    }
  } else if (/^[A-Z]$/.test(key)) {
    if (wordleCurrentGuess.length < 5) {
      wordleCurrentGuess += key;
      renderWordleBoard();
    }
  }
}

// ------------------------------------------
// 2048 GAME ENGINE
// ------------------------------------------
let g2048Board = [];
let g2048Score = 0;
let g2048Best = 0;
let g2048GameOver = false;
let g2048Won = false;
let g2048KeepPlaying = false;
let g2048TouchStartX = 0;
let g2048TouchStartY = 0;

function init2048() {
  try { g2048Best = parseInt(localStorage.getItem('mfdal_2048_best') || '0', 10) || 0; } catch (e) { g2048Best = 0; }
  g2048Board = Array(4).fill(null).map(() => Array(4).fill(0));
  g2048Score = 0;
  g2048GameOver = false;
  g2048Won = false;
  g2048KeepPlaying = false;
  spawn2048Tile();
  spawn2048Tile();
  hide2048Overlay();
  render2048Board();
  attach2048Touch();
}

function attach2048Touch() {
  const boardEl = document.getElementById('g2048-board');
  if (!boardEl || boardEl.dataset.touchBound) return;
  boardEl.dataset.touchBound = '1';
  boardEl.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    g2048TouchStartX = e.touches[0].clientX;
    g2048TouchStartY = e.touches[0].clientY;
  }, { passive: true });
  boardEl.addEventListener('touchend', (e) => {
    if (!e.changedTouches || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - g2048TouchStartX;
    const dy = e.changedTouches[0].clientY - g2048TouchStartY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      move2048(dx > 0 ? 'right' : 'left');
    } else {
      move2048(dy > 0 ? 'down' : 'up');
    }
  }, { passive: true });
}

function spawn2048Tile() {
  const empty = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (g2048Board[r][c] === 0) empty.push([r, c]);
  if (empty.length === 0) return false;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  g2048Board[r][c] = Math.random() < 0.9 ? 2 : 4;
  return true;
}

function slideAndMerge2048Line(line) {
  const nonZero = line.filter(v => v !== 0);
  const merged = [];
  let gained = 0;
  let i = 0;
  while (i < nonZero.length) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const val = nonZero[i] * 2;
      merged.push(val);
      gained += val;
      i += 2;
    } else {
      merged.push(nonZero[i]);
      i += 1;
    }
  }
  while (merged.length < 4) merged.push(0);
  return { line: merged, gained };
}

function canMove2048() {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (g2048Board[r][c] === 0) return true;
      if (c + 1 < 4 && g2048Board[r][c] === g2048Board[r][c + 1]) return true;
      if (r + 1 < 4 && g2048Board[r][c] === g2048Board[r + 1][c]) return true;
    }
  }
  return false;
}

function move2048(dir) {
  if (g2048GameOver) return;
  if (g2048Won && !g2048KeepPlaying) return;

  let moved = false;
  let totalGained = 0;
  const next = Array(4).fill(null).map(() => Array(4).fill(0));

  for (let i = 0; i < 4; i++) {
    let line = [];
    for (let j = 0; j < 4; j++) {
      if (dir === 'left') line.push(g2048Board[i][j]);
      else if (dir === 'right') line.push(g2048Board[i][3 - j]);
      else if (dir === 'up') line.push(g2048Board[j][i]);
      else if (dir === 'down') line.push(g2048Board[3 - j][i]);
    }
    const { line: out, gained } = slideAndMerge2048Line(line);
    totalGained += gained;
    for (let j = 0; j < 4; j++) {
      if (dir === 'left') { next[i][j] = out[j]; if (next[i][j] !== g2048Board[i][j]) moved = true; }
      else if (dir === 'right') { next[i][3 - j] = out[j]; if (next[i][3 - j] !== g2048Board[i][3 - j]) moved = true; }
      else if (dir === 'up') { next[j][i] = out[j]; if (next[j][i] !== g2048Board[j][i]) moved = true; }
      else if (dir === 'down') { next[3 - j][i] = out[j]; if (next[3 - j][i] !== g2048Board[3 - j][i]) moved = true; }
    }
  }

  if (!moved) return;

  g2048Board = next;
  g2048Score += totalGained;
  if (g2048Score > g2048Best) {
    g2048Best = g2048Score;
    try { localStorage.setItem('mfdal_2048_best', String(g2048Best)); } catch (e) {}
  }

  spawn2048Tile();
  render2048Board();

  if (!g2048Won && !g2048KeepPlaying) {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (g2048Board[r][c] === 2048) {
          g2048Won = true;
          show2048Overlay(
            t('You reached 2048! 🎉', 'Vous avez atteint 2048 ! 🎉'),
            true
          );
          return;
        }
      }
    }
  }

  if (!canMove2048()) {
    g2048GameOver = true;
    show2048Overlay(t('Game Over!', 'Partie terminée !'), false);
  }
}

function continue2048() {
  g2048KeepPlaying = true;
  hide2048Overlay();
}

function show2048Overlay(msg, isWin) {
  const ov = document.getElementById('g2048-overlay');
  const txt = document.getElementById('g2048-overlay-text');
  const act = document.getElementById('g2048-overlay-actions');
  if (!ov || !txt || !act) return;
  txt.textContent = msg;
  act.innerHTML = isWin
    ? `<button class="g2048-restart-btn" onclick="continue2048()">${t('Keep Playing', 'Continuer')}</button>
       <button class="g2048-restart-btn" onclick="init2048()">${t('New Game', 'Nouveau')}</button>`
    : `<button class="g2048-restart-btn" onclick="init2048()">${t('Try Again', 'Rejouer')}</button>`;
  ov.style.display = 'flex';
}

function hide2048Overlay() {
  const ov = document.getElementById('g2048-overlay');
  if (ov) ov.style.display = 'none';
}

function render2048Board() {
  const boardEl = document.getElementById('g2048-board');
  const scoreEl = document.getElementById('g2048-score');
  const bestEl = document.getElementById('g2048-best');
  if (scoreEl) scoreEl.textContent = String(g2048Score);
  if (bestEl) bestEl.textContent = String(g2048Best);
  if (!boardEl) return;

  boardEl.innerHTML = '';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const val = g2048Board[r][c];
      const cell = document.createElement('div');
      cell.className = 'g2048-cell' + (val > 0 ? ` tile-${val > 2048 ? 'super' : val}` : '');
      cell.textContent = val > 0 ? String(val) : '';
      boardEl.appendChild(cell);
    }
  }
}
