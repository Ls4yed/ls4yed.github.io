// ==========================================================================
// RÉGLAGE : images des projets
// false = icônes 3D animées à la place des photos (les fichiers projectN.png restent dans le dépôt)
// true  = affiche les vraies images project1.png ... project6.png
// ==========================================================================
const SHOW_PROJECT_IMAGES = false;

// Animations toujours actives
const motion = true;

// ==========================================================================
// MENU MOBILE
// ==========================================================================
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

function closeMenu() {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
}

menuIcon.onclick = (e) => {
    e.stopPropagation();
    const sw = document.getElementById('lang-switcher');
    if (sw) sw.classList.remove('open');
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Clic en dehors du menu (zone vide, autre bouton...) : le menu se ferme
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar, #menu-icon')) closeMenu();
});
window.addEventListener('scroll', () => { if (navbar.classList.contains('active')) closeMenu(); }, { passive: true });

let navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    };
});

// ==========================================================================
// TRADUCTIONS (FR / EN / DE)
// ==========================================================================
const translations = {
    fr: {
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_services: "Services",
        nav_projects: "Travaux",
        nav_contact: "Contact",
        stats_title: "Visites du <span>site</span>",
        proj_intro: "Quelques travaux pratiques que j'ai réalisés.",
        btn_contact: "Me contacter",
        dv3_d: "Scripts Shell sous Linux et scripts sous Windows pour automatiser des tâches.",
        dv3_t: "Scripts Linux et Windows",
        dv2_d: "Mise en place de tâches automatisées sur Android.",
        dv2_t: "Automatisation Android",
        dv1_d: "Conception et tests d'applications Android avec Kotlin et Flutter.",
        dv1_t: "Applications Android",
        dev_intro: "Mes projets personnels autour d'Android, de Linux et de Windows.",
        dev_title: "Développement et <span>automatisation</span>",
        btn_work: "Voir mes travaux",
        hero_dev: "Je conçois aussi des applications Android, de l'automatisation et des scripts Linux →",
        nav_dev: "Développement",
        digital_desc: "En parallèle de mes activités techniques, je conçois et expérimente des projets numériques : applications Android, automatisation et scripts Linux.",
        digital_title: "Projets <span>numériques</span>",
        sk_b: "Développement & automatisation",
        sk_a: "Équipements & systèmes",
        skills_title: "Mes <span>Compétences</span>",
        srv6_desc: "Panneaux solaires, onduleurs et batteries.",
        srv6_title: "Énergie solaire",
        srv5_desc: "Installations électriques, câblage et raccordements.",
        srv5_title: "Électricité bâtiment",
        srv4_desc: "Caméras de surveillance, contrôle d'accès, biométrie et clôtures électriques.",
        srv4_title: "Sécurité électronique",
        domains_title: "Mes <span>services</span>",
        nav_skills: "Compétences",
        home_title: "Bienvenue sur mon <span>Portfolio</span>",
        home_subtitle: "<span>LS4YEDTECH</span> · Technicien polyvalent",
        home_desc: "Technicien basé à Lomé, au Togo.",
        btn_hire: "M'embaucher",
        about_title: "À propos de <span>moi</span>",
        about_title_span: "Moi",
        about_desc: "Je suis <strong>GBADAMASSI El-sayed</strong>, technicien polyvalent à Lomé, au Togo. <strong>LS4YEDTECH</strong> est ma marque personnelle : c'est le nom sous lequel je présente mon travail.",
        btn_readmore: "Voir mes services",
        srv1_title: "Informatique",
        srv1_desc: "Réparation d'ordinateurs, installation de Windows et de Linux, dépannage.",
        srv2_title: "Réseaux et Wi-Fi",
        srv2_desc: "Installation et dépannage de réseaux locaux et Wi-Fi.",
        srv3_title: "Fibre optique",
        srv3_desc: "Soudure de fibres optiques.",
        projects_title: "Mes <span>travaux</span>",
        proj1_title: "Réparation d'ordinateurs",
        proj1_desc: "Diagnostic et réparation de pannes matérielles sur ordinateurs de bureau et portables : remplacement de composants, nettoyage et tests de stabilité.",
        proj2_title: "Installation de Windows et Linux",
        proj2_desc: "Installation et configuration de Windows 10/11 et de distributions Linux, partitionnement du disque et paramétrage après installation.",
        proj3_title: "Câblage réseau RJ45",
        proj3_desc: "Sertissage de câbles RJ45 droits et croisés, raccordement de prises murales et test de continuité avec un testeur de câble.",
        proj4_title: "Réseau local (LAN)",
        proj4_desc: "Mise en place d'un réseau local : adressage IP, connexion de plusieurs postes, partage de ressources et tests de connectivité.",
        proj5_title: "Soudure de fibre optique",
        proj5_desc: "Soudure par fusion de fibres optiques.",
        proj6_title: "Ce site portfolio",
        proj6_desc: "Conception de ce portfolio en HTML, CSS et JavaScript pour présenter mon travail.",
        btn_project: "Voir le projet",
        contact_title: "Me <span>contacter</span>",
        ph_name: "Votre nom",
        ph_email: "Votre e-mail",
        ph_phone: "Votre téléphone (facultatif)",
        ph_subject: "Sujet",
        ph_message: "Votre message...",
        btn_send: "Envoyer",
        footer_faq: "FAQ",
        footer_copy: "© 2026 LS4YEDTECH · GBADAMASSI El-sayed",
        stats_title_span: "Site",
        stats_day: "Hier",
        stats_week: "7 jours",
        stats_month: "Ce mois",
        stats_total: "Total",
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_services: "Services",
        nav_projects: "Work",
        nav_contact: "Contact",
        stats_title: "Site <span>visits</span>",
        proj_intro: "A few hands-on jobs I have done.",
        btn_contact: "Contact me",
        dv3_d: "Shell scripts on Linux and scripts on Windows to automate tasks.",
        dv3_t: "Linux and Windows scripts",
        dv2_d: "Setting up automated tasks on Android.",
        dv2_t: "Android automation",
        dv1_d: "Design and testing of Android apps with Kotlin and Flutter.",
        dv1_t: "Android apps",
        dev_intro: "My personal projects around Android, Linux and Windows.",
        dev_title: "Development and <span>automation</span>",
        btn_work: "See my work",
        hero_dev: "I also build Android apps, automation and Linux scripts →",
        nav_dev: "Development",
        digital_desc: "Alongside my technical work, I design and experiment with digital projects: Android apps, automation and Linux scripts.",
        digital_title: "Digital <span>Projects</span>",
        sk_b: "Development & automation",
        sk_a: "Equipment & systems",
        skills_title: "My <span>Skills</span>",
        srv6_desc: "Solar panels, inverters and batteries.",
        srv6_title: "Solar energy",
        srv5_desc: "Electrical installations, wiring and connections.",
        srv5_title: "Building electrical work",
        srv4_desc: "Security cameras, access control, biometrics and electric fences.",
        srv4_title: "Electronic security",
        domains_title: "My <span>services</span>",
        nav_skills: "Skills",
        home_title: "Welcome to my <span>Portfolio</span>",
        home_subtitle: "<span>LS4YEDTECH</span> · Versatile technician",
        home_desc: "Technician based in Lomé, Togo.",
        btn_hire: "Hire Me",
        about_title: "About <span>me</span>",
        about_title_span: "Me",
        about_desc: "I am <strong>GBADAMASSI El-sayed</strong>, a versatile technician in Lomé, Togo. <strong>LS4YEDTECH</strong> is my personal brand: it is the name under which I present my work.",
        btn_readmore: "See my services",
        srv1_title: "Computers",
        srv1_desc: "Computer repair, Windows and Linux installation, troubleshooting.",
        srv2_title: "Networks and Wi-Fi",
        srv2_desc: "Setting up and troubleshooting local networks and Wi-Fi.",
        srv3_title: "Fiber optics",
        srv3_desc: "Fiber optic splicing.",
        projects_title: "My <span>work</span>",
        proj1_title: "Computer repair",
        proj1_desc: "Diagnosis and repair of hardware faults on desktop and laptop computers: component replacement, cleaning and stability tests.",
        proj2_title: "Windows and Linux installation",
        proj2_desc: "Installation and configuration of Windows 10/11 and Linux distributions, disk partitioning and post-installation setup.",
        proj3_title: "RJ45 network cabling",
        proj3_desc: "Crimping of straight and crossover RJ45 cables, wall socket connection and continuity testing with a cable tester.",
        proj4_title: "Local network (LAN)",
        proj4_desc: "Local network setup: IP addressing, connecting several workstations, resource sharing and connectivity tests.",
        proj5_title: "Fiber optic splicing",
        proj5_desc: "Fusion splicing of optical fibers.",
        proj6_title: "This portfolio website",
        proj6_desc: "Design of this portfolio in HTML, CSS and JavaScript to present my work.",
        btn_project: "View Project",
        contact_title: "Contact <span>me</span>",
        ph_name: "Your name",
        ph_email: "Your email",
        ph_phone: "Your phone (optional)",
        ph_subject: "Subject",
        ph_message: "Your message...",
        btn_send: "Send",
        footer_faq: "FAQ",
        footer_copy: "© 2026 LS4YEDTECH · GBADAMASSI El-sayed",
        stats_title_span: "Statistics",
        stats_day: "Yesterday",
        stats_week: "7 days",
        stats_month: "This month",
        stats_total: "Total",
    },
    de: {
        nav_home: "Startseite",
        nav_about: "Über mich",
        nav_services: "Leistungen",
        nav_projects: "Arbeiten",
        nav_contact: "Kontakt",
        stats_title: "Besuche der <span>Website</span>",
        proj_intro: "Einige praktische Arbeiten, die ich gemacht habe.",
        btn_contact: "Kontakt aufnehmen",
        dv3_d: "Shell-Skripte unter Linux und Skripte unter Windows zur Automatisierung von Aufgaben.",
        dv3_t: "Linux- und Windows-Skripte",
        dv2_d: "Einrichtung automatisierter Aufgaben auf Android.",
        dv2_t: "Android-Automatisierung",
        dv1_d: "Entwurf und Tests von Android-Apps mit Kotlin und Flutter.",
        dv1_t: "Android-Apps",
        dev_intro: "Meine persönlichen Projekte rund um Android, Linux und Windows.",
        dev_title: "Entwicklung und <span>Automatisierung</span>",
        btn_work: "Meine Arbeiten ansehen",
        hero_dev: "Ich entwickle auch Android-Apps, Automatisierungen und Linux-Skripte →",
        nav_dev: "Entwicklung",
        digital_desc: "Neben meiner technischen Arbeit entwerfe und erprobe ich digitale Projekte: Android-Apps, Automatisierung und Linux-Skripte.",
        digital_title: "Digitale <span>Projekte</span>",
        sk_b: "Entwicklung & Automatisierung",
        sk_a: "Geräte & Systeme",
        skills_title: "Meine <span>Kompetenzen</span>",
        srv6_desc: "Solarmodule, Wechselrichter und Batterien.",
        srv6_title: "Solarenergie",
        srv5_desc: "Elektroinstallationen, Verkabelung und Anschlüsse.",
        srv5_title: "Gebäudeelektrik",
        srv4_desc: "Überwachungskameras, Zutrittskontrolle, Biometrie und Elektrozäune.",
        srv4_title: "Sicherheitstechnik",
        domains_title: "Meine <span>Leistungen</span>",
        nav_skills: "Kompetenzen",
        home_title: "Willkommen in meinem <span>Portfolio</span>",
        home_subtitle: "<span>LS4YEDTECH</span> · Vielseitiger Techniker",
        home_desc: "Techniker in Lomé, Togo.",
        btn_hire: "Einstellen",
        about_title: "Über <span>mich</span>",
        about_title_span: "mich",
        about_desc: "Ich bin <strong>GBADAMASSI El-sayed</strong>, ein vielseitiger Techniker in Lomé, Togo. <strong>LS4YEDTECH</strong> ist meine persönliche Marke: Unter diesem Namen zeige ich meine Arbeit.",
        btn_readmore: "Meine Leistungen",
        srv1_title: "Computer",
        srv1_desc: "Computerreparatur, Installation von Windows und Linux, Fehlerbehebung.",
        srv2_title: "Netzwerke und WLAN",
        srv2_desc: "Aufbau und Fehlerbehebung lokaler Netzwerke und WLAN.",
        srv3_title: "Glasfaser",
        srv3_desc: "Spleißen von Glasfasern.",
        projects_title: "Meine <span>Arbeiten</span>",
        proj1_title: "Computerreparatur",
        proj1_desc: "Diagnose und Reparatur von Hardwarefehlern an Desktop- und Laptop-Computern: Austausch von Komponenten, Reinigung und Stabilitätstests.",
        proj2_title: "Windows- und Linux-Installation",
        proj2_desc: "Installation und Konfiguration von Windows 10/11 und Linux-Distributionen, Partitionierung der Festplatte und Einrichtung nach der Installation.",
        proj3_title: "RJ45-Netzwerkverkabelung",
        proj3_desc: "Crimpen von geraden und gekreuzten RJ45-Kabeln, Anschluss von Wanddosen und Durchgangsprüfung mit einem Kabeltester.",
        proj4_title: "Lokales Netzwerk (LAN)",
        proj4_desc: "Einrichtung eines lokalen Netzwerks: IP-Adressierung, Anbindung mehrerer Arbeitsplätze, Ressourcenfreigabe und Verbindungstests.",
        proj5_title: "Glasfaser spleißen",
        proj5_desc: "Fusionsspleißen von Glasfasern.",
        proj6_title: "Diese Portfolio-Website",
        proj6_desc: "Entwurf dieses Portfolios mit HTML, CSS und JavaScript, um meine Arbeit zu zeigen.",
        btn_project: "Projekt ansehen",
        contact_title: "Kontakt <span>aufnehmen</span>",
        ph_name: "Ihr Name",
        ph_email: "Ihre E-Mail",
        ph_phone: "Ihre Telefonnummer (optional)",
        ph_subject: "Betreff",
        ph_message: "Ihre Nachricht...",
        btn_send: "Senden",
        footer_faq: "FAQ",
        footer_copy: "© 2026 LS4YEDTECH · GBADAMASSI El-sayed",
        stats_title_span: "Statistiken",
        stats_day: "Gestern",
        stats_week: "7 Tage",
        stats_month: "Dieser Monat",
        stats_total: "Gesamt",
    }
};

// ==========================================================================
// FONCTION D'APPLICATION DES TRADUCTIONS
// ==========================================================================
function applyLanguage(lang) {
    const t = translations[lang];
    if (!t) return;

    // Textes classiques
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            el.innerHTML = t[key];
        }
    });

    // Placeholders des inputs
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key] !== undefined) {
            el.placeholder = t[key];
        }
    });

    // Value du bouton submit
    document.querySelectorAll('[data-i18n-value]').forEach(el => {
        const key = el.getAttribute('data-i18n-value');
        if (t[key] !== undefined) {
            el.value = t[key];
        }
    });

    // Mettre à jour l'attribut lang du HTML
    document.documentElement.lang = lang;

    // Sauvegarder le choix
    localStorage.setItem('lang', lang);
}

// ==========================================================================
// SON DE CLIC
// ==========================================================================
// Réglages du son : CLICK_SOUND = false pour le couper, SOUND_ON = éléments qui font du bruit
const CLICK_SOUND = true;
const SOUND_ON = '.btn, .gradient-btn, input[type="submit"], .navbar a, #menu-icon, .lang-selected, .lang-dropdown li';

const clickSound = new Audio('click.wav');
clickSound.preload = 'auto';

document.addEventListener('click', (e) => {
    if (!CLICK_SOUND || !e.target.closest(SOUND_ON)) return;
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
});

// ==========================================================================
// STATISTIQUES GOATCOUNTER
// ==========================================================================
const GOAT_CODE = 'ls4yed';

function formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

// GoatCounter : /counter/TOTAL.json = total du site, avec ?start=...&end=... (AAAA-MM-JJ) pour une période
async function fetchCount(start, end) {
    const params = new URLSearchParams();
    if (start) params.set('start', formatDate(start));
    if (end) params.set('end', formatDate(end));
    const q = params.toString() ? `?${params}` : '';
    try {
        const res = await fetch(`https://${GOAT_CODE}.goatcounter.com/counter/TOTAL.json${q}`);
        if (res.ok) {
            const data = await res.json();
            return data.count ?? '--';
        }
    } catch (e) {}
    return '--';
}

async function fetchStats() {
    const today = new Date();
    const daysAgo = n => { const d = new Date(today); d.setDate(d.getDate() - n); return d; };
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const num = v => parseInt(String(v).replace(/\D/g, ''), 10);

    // On ne demande que la date de début : "Hier" = visites depuis hier - visites depuis aujourd'hui
    const [sinceYesterday, sinceToday, week, month, total] = await Promise.all([
        fetchCount(daysAgo(1)), fetchCount(today), fetchCount(daysAgo(7)), fetchCount(monthStart), fetchCount()
    ]);
    const day = (isNaN(num(sinceYesterday)) || isNaN(num(sinceToday))) ? '--' : Math.max(0, num(sinceYesterday) - num(sinceToday));

    countUp('visitors-day', day);
    countUp('visitors-week', week);
    countUp('visitors-month', month);
    countUp('visitors-total', total);
}

// Lancer au chargement et actualiser toutes les 5 minutes
fetchStats();
setInterval(fetchStats, 300000);

// ==========================================================================
// INITIALISATION DU SÉLECTEUR DE LANGUE CUSTOM
// ==========================================================================
const langSwitcher = document.getElementById('lang-switcher');
const langSelected = langSwitcher.querySelector('.lang-selected');
const langItems = langSwitcher.querySelectorAll('.lang-dropdown li');

const flagMap = {
    fr: { img: 'https://flagcdn.com/w20/fr.png', label: 'FR' },
    en: { img: 'https://flagcdn.com/w20/gb.png', label: 'EN' },
    de: { img: 'https://flagcdn.com/w20/de.png', label: 'DE' }
};

function updateSelectedFlag(lang) {
    const f = flagMap[lang];
    langSelected.innerHTML = `
        <img src="${f.img}" alt="${f.label}" class="flag-img">
        <span>${f.label}</span>
        <i class="bx bx-chevron-down"></i>
    `;
}

// Toggle dropdown
langSelected.addEventListener('click', (e) => {
    e.stopPropagation();
    closeMenu();
    langSwitcher.classList.toggle('open');
});

// Fermer si clic dehors
document.addEventListener('click', () => {
    langSwitcher.classList.remove('open');
});

// Choisir une langue
langItems.forEach(item => {
    item.addEventListener('click', () => {
        const lang = item.getAttribute('data-lang');
        applyLanguage(lang);
        updateSelectedFlag(lang);
        langSwitcher.classList.remove('open');
    });
});

// Charger la langue sauvegardée ou FR par défaut
const savedLang = localStorage.getItem('lang') || 'fr';
updateSelectedFlag(savedLang);
applyLanguage(savedLang);

// ==========================================================================
// IMAGES DES PROJETS (activées / désactivées par SHOW_PROJECT_IMAGES)
// ==========================================================================
if (SHOW_PROJECT_IMAGES) {
    document.querySelectorAll('.project-visual').forEach(v => {
        v.classList.add('has-img');
        v.innerHTML = `<img src="${v.dataset.img}" alt="${v.dataset.alt || ''}" loading="lazy">`;
    });
}

// ==========================================================================
// ICÔNES 3D : quelques couches empilées (volume) qui se balancent
// ==========================================================================
document.querySelectorAll('.icon3d').forEach(el => {
    const ic = el.dataset.icon, front = el.dataset.front || '#f0a15a';
    const n = el.closest('.orbit, .stat-card') ? 3 : 5;
    const step = 12 / (n - 1);
    const layers = Array.from({ length: n }, (_, k) =>
        `<i class="bx ${ic}" style="transform:translateZ(${(-k * step).toFixed(1)}px);color:color-mix(in srgb, ${front}, #2a1408 ${Math.round(k * 80 / (n - 1))}%)"></i>`).join('');
    el.innerHTML = `<div class="i3" style="animation-delay:${-(Math.random() * 4).toFixed(2)}s">${layers}</div>`;
});

// ==========================================================================
// APPARITION AU DÉFILEMENT
// ==========================================================================
const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add('in');
    io.unobserve(el);
    setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }, 1700);
}), { threshold: 0.12 });
document.querySelectorAll('.heading, .section-intro, .about-img, .about-content, .service-box, .dev-card, .project-card, .stat-card, .contact form').forEach(el => {
    el.classList.add('reveal');
    el.style.transitionDelay = ((Array.prototype.indexOf.call(el.parentNode.children, el) % 6) * 0.1) + 's';
    io.observe(el);
});

// ==========================================================================
// INCLINAISON 3D DES CARTES (souris ou doigt)
// ==========================================================================
document.querySelectorAll('.service-box, .project-card, .dev-card, .stat-card').forEach(card => {
    let raf = 0, rect = null, ex = 0, ey = 0;
    card.addEventListener('pointerenter', () => { rect = card.getBoundingClientRect(); card.classList.add('tilting'); });
    card.addEventListener('pointermove', e => {
        ex = e.clientX; ey = e.clientY;
        if (raf || !rect) return;
        raf = requestAnimationFrame(() => {
            raf = 0;
            if (!rect) return;
            const x = (ex - rect.left) / rect.width - 0.5, y = (ey - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(80rem) rotateX(${(-y * 12).toFixed(1)}deg) rotateY(${(x * 12).toFixed(1)}deg) scale(1.02)`;
        });
    });
    ['pointerleave', 'pointercancel'].forEach(ev => card.addEventListener(ev, () => {
        rect = null; card.style.transform = ''; card.classList.remove('tilting');
    }));
});

// ==========================================================================
// TEXTE QUI S'ÉCRIT (accueil) : les domaines défilent
// ==========================================================================
const typedEl = document.getElementById('typed');
let tIdx = 0, tPos = 0, tDel = false;
function typeLoop() {
    const dict = translations[document.documentElement.lang] || translations.fr;
    const words = ['srv1_title', 'srv2_title', 'srv3_title', 'srv4_title', 'srv5_title', 'srv6_title'].map(k => dict[k]);
    const word = words[tIdx % words.length];
    if (!motion) { typedEl.textContent = word; tIdx++; setTimeout(typeLoop, 2500); return; }
    tPos += tDel ? -1 : 1;
    typedEl.textContent = word.slice(0, tPos);
    let delay = tDel ? 35 : 75;
    if (!tDel && tPos >= word.length) { tDel = true; delay = 1500; }
    else if (tDel && tPos <= 0) { tDel = false; tIdx++; delay = 350; }
    setTimeout(typeLoop, delay);
}
typeLoop();

// ==========================================================================
// COMPTEURS QUI S'INCRÉMENTENT (statistiques)
// ==========================================================================
function countUp(id, val) {
    const el = document.getElementById(id), n = parseInt(String(val).replace(/\D/g, ''), 10);
    if (!motion || isNaN(n)) { el.textContent = val; return; }
    const t0 = performance.now(), dur = 1300;
    (function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else el.textContent = val;
    })(t0);
}

// ==========================================================================
// ARRIÈRE-PLAN ANIMÉ : réseau de points reliés (léger, en pause pendant le défilement)
// ==========================================================================
(function () {
    const c = document.getElementById('bg-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    const LINK = 130 * 130, PTR = 150, FRAME = 1000 / 30;
    const ptr = { x: -999, y: -999 };
    let w = 0, h = 0, pts = [], running = false, last = 0, lastScroll = 0;

    window.addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });
    ['pointerup', 'pointercancel'].forEach(ev => window.addEventListener(ev, () => { ptr.x = ptr.y = -999; }, { passive: true }));
    window.addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive: true });

    function resize() {
        // on ignore les changements de hauteur seuls (barre d'adresse du téléphone qui apparaît / disparaît)
        if (w && innerWidth === w && innerHeight <= h) return;
        w = innerWidth; h = Math.max(innerHeight, h);
        c.width = w; c.height = h;
        c.style.height = h + 'px';
        const n = Math.min(55, Math.round(w * h / 17000));
        if (pts.length !== n) {
            pts = Array.from({ length: n }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                vx: (Math.random() - .5) * 1.1, vy: (Math.random() - .5) * 1.1
            }));
        }
        draw();
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
            p.x += p.vx; p.y += p.vy;
            const dx = ptr.x - p.x, dy = ptr.y - p.y, d = Math.hypot(dx, dy);
            if (d < PTR && d > 1) { p.x += dx / d * 0.7; p.y += dy / d * 0.7; }
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
        ctx.fillStyle = 'rgba(236,140,70,.5)';
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
            const a = pts[i];
            ctx.moveTo(a.x + 2, a.y); ctx.arc(a.x, a.y, 2, 0, 6.283);
            for (let j = i + 1; j < pts.length; j++) {
                const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
                if (d < LINK) {
                    const lv = Math.min(3, Math.floor((1 - d / LINK) * 4));
                    paths[lv].moveTo(a.x, a.y); paths[lv].lineTo(b.x, b.y);
                }
            }
        }
        ctx.fill();
        for (let l = 0; l < 4; l++) {
            ctx.strokeStyle = `rgba(226, 123, 54,${(0.07 + l * 0.07).toFixed(2)})`;
            ctx.stroke(paths[l]);
        }
        if (ptr.x > 0) {
            ctx.strokeStyle = 'rgba(240,170,100,.35)';
            ctx.beginPath();
            for (const a of pts) if (Math.hypot(a.x - ptr.x, a.y - ptr.y) < PTR) { ctx.moveTo(a.x, a.y); ctx.lineTo(ptr.x, ptr.y); }
            ctx.stroke();
        }
    }

    function loop(now) {
        if (document.hidden) { running = false; return; }
        requestAnimationFrame(loop);
        if (now - last < FRAME || now - lastScroll < 150) return;   // 30 i/s max, pause pendant le défilement
        last = now;
        draw();
    }
    window.startBg = function () { if (!running) { running = true; requestAnimationFrame(loop); } };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', window.startBg);
    resize();
    window.startBg();
})();

// ==========================================================================
// ANIMATIONS EN PAUSE QUAND L'ÉLÉMENT N'EST PAS À L'ÉCRAN
// ==========================================================================
const pauseIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '120px' });
document.querySelectorAll('.icon3d, .cube-scene, .home-img').forEach(el => pauseIO.observe(el));
