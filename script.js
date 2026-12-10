// ==========================================================================
// RÉGLAGE : images des projets
// false = icônes 3D animées à la place des photos (les fichiers projectN.png restent dans le dépôt)
// true  = affiche les vraies images project1.png ... project6.png
// ==========================================================================
const SHOW_PROJECT_IMAGES = false;

// ==========================================================================
// MENU MOBILE
// ==========================================================================
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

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
        nav_projects: "Projets",
        nav_contact: "Contact",
        dv3_d: "Création et utilisation de scripts Shell pour automatiser des tâches sous Linux.",
        dv3_t: "Scripts Linux",
        dv2_d: "Mise en place de tâches et de scénarios automatisés sur Android.",
        dv2_t: "Automatisation Android",
        dv1_d: "Conception, prototypes et tests d'applications Android, avec Kotlin et Flutter.",
        dv1_t: "Applications Android",
        dev_intro: "En parallèle de mes activités techniques, je conçois et expérimente des projets numériques : applications Android, automatisation et scripts Linux.",
        dev_title: "Développement & <span>Automatisation</span>",
        btn_work: "Mes réalisations",
        hero_dev: "Je conçois aussi des applications Android, de l'automatisation et des scripts Linux →",
        nav_dev: "Développement",
        digital_desc: "En parallèle de mes activités techniques, je conçois et expérimente des projets numériques : applications Android, automatisation et scripts Linux.",
        digital_title: "Projets <span>numériques</span>",
        sk_b: "Développement & automatisation",
        sk_a: "Équipements & systèmes",
        skills_title: "Mes <span>Compétences</span>",
        srv6_desc: "Panneaux solaires, onduleurs, batteries et installations photovoltaïques.",
        srv6_title: "Énergie Photovoltaïque",
        srv5_desc: "Installations électriques du bâtiment, câblage et raccordements.",
        srv5_title: "Électricité Bâtiment",
        srv4_desc: "Vidéosurveillance (IP, analogique, DVR/NVR, PTZ), contrôle d'accès, biométrie, clôtures électriques.",
        srv4_title: "Sécurité Électronique",
        domains_title: "Domaines d'activité",
        nav_skills: "Compétences",
        home_title: "Bienvenue sur mon <span>Portfolio</span>",
        home_subtitle: "<span>LS4YEDTECH</span> · Technicien polyvalent",
        home_desc: "Technicien basé à Lomé (Togo) : maintenance informatique, réseaux et Wi-Fi, fibre optique, vidéosurveillance, électricité bâtiment et énergie solaire.",
        btn_hire: "M'embaucher",
        about_title: "À propos de <span>Moi</span>",
        about_title_span: "Moi",
        about_desc: "Je suis <strong>GBADAMASSI El-sayed</strong>, technicien polyvalent basé à Lomé (Togo). <strong>LS4YEDTECH</strong> est ma marque personnelle : elle regroupe mes activités, mes interventions et mes projets.",
        btn_readmore: "En savoir plus",
        srv1_title: "Informatique & Maintenance",
        srv1_desc: "Maintenance matérielle et logicielle, diagnostic et dépannage, installation de Windows et Linux.",
        srv2_title: "Réseaux & Wi-Fi",
        srv2_desc: "Réseaux locaux, routeurs et points d'accès Wi-Fi, équipements Ubiquiti, MikroTik et TP-Link.",
        srv3_title: "Télécoms & Fibre Optique",
        srv3_desc: "Préparation et raccordement de fibres, soudure par fusion, notions FTTH.",
        projects_title: "Mes <span>Projets</span>",
        proj1_title: "Diagnostic & Réparation PC",
        proj1_desc: "Identification et résolution de pannes matérielles sur des ordinateurs de bureau et portables : remplacement de composants, nettoyage, tests de stabilité.",
        proj2_title: "Installation OS Windows & Linux",
        proj2_desc: "Installation et configuration complète de systèmes d'exploitation Windows 10/11 et distributions Linux, partitionnement de disque et paramétrage post-installation.",
        proj3_title: "Câblage Réseau RJ45",
        proj3_desc: "Réalisation de câbles réseau droits et croisés RJ45, raccordement de prises murales et test de continuité avec un testeur de câble réseau.",
        proj4_title: "Configuration Réseau Local (LAN)",
        proj4_desc: "Mise en place d'un réseau local : configuration des adresses IP, connexion de plusieurs postes, partage de ressources et test de connectivité.",
        proj5_title: "Fibre Optique",
        proj5_desc: "Types de fibres, connecteurs, raccordement et mesures de puissance optique.",
        proj6_title: "Portfolio Web Personnel",
        proj6_desc: "Conception et développement de ce portfolio en HTML, CSS et JavaScript pour présenter mon parcours, mes compétences et mes réalisations.",
        btn_project: "Voir le projet",
        contact_title: "Écrivez-<span>moi</span>",
        ph_name: "Nom complet",
        ph_email: "Adresse email",
        ph_phone: "Numéro de téléphone",
        ph_subject: "Sujet",
        ph_message: "Votre message...",
        btn_send: "Envoyer le message",
        footer_faq: "FAQ",
        footer_copy: "© 2026 LS4YEDTECH · G. El-sayed | Tous droits réservés",
        stats_title_span: "Site",
        stats_day: "Hier",
        stats_week: "7 derniers jours",
        stats_month: "Ce mois-ci",
        stats_total: "Total"
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_contact: "Contact",
        dv3_d: "Writing and using Shell scripts to automate tasks on Linux.",
        dv3_t: "Linux Scripts",
        dv2_d: "Setting up automated tasks and scenarios on Android.",
        dv2_t: "Android Automation",
        dv1_d: "Design, prototypes and testing of Android apps, with Kotlin and Flutter.",
        dv1_t: "Android Apps",
        dev_intro: "Alongside my technical work, I design and experiment with digital projects: Android apps, automation and Linux scripts.",
        dev_title: "Development & <span>Automation</span>",
        btn_work: "My work",
        hero_dev: "I also build Android apps, automation and Linux scripts →",
        nav_dev: "Development",
        digital_desc: "Alongside my technical work, I design and experiment with digital projects: Android apps, automation and Linux scripts.",
        digital_title: "Digital <span>Projects</span>",
        sk_b: "Development & automation",
        sk_a: "Equipment & systems",
        skills_title: "My <span>Skills</span>",
        srv6_desc: "Solar panels, inverters, batteries and photovoltaic installations.",
        srv6_title: "Photovoltaic Energy",
        srv5_desc: "Building electrical installations, wiring and connections.",
        srv5_title: "Building Electrical Work",
        srv4_desc: "CCTV (IP, analog, DVR/NVR, PTZ), access control, biometrics, electric fences.",
        srv4_title: "Electronic Security",
        domains_title: "Fields of work",
        nav_skills: "Skills",
        home_title: "Welcome to my <span>Portfolio</span>",
        home_subtitle: "<span>LS4YEDTECH</span> · Versatile technician",
        home_desc: "Technician based in Lomé (Togo): IT maintenance, networks and Wi-Fi, fiber optics, CCTV, building electrical work and solar energy.",
        btn_hire: "Hire Me",
        about_title: "About <span>Me</span>",
        about_title_span: "Me",
        about_desc: "I am <strong>GBADAMASSI El-sayed</strong>, a versatile technician based in Lomé (Togo). <strong>LS4YEDTECH</strong> is my personal brand: it brings together my activities, interventions and projects.",
        btn_readmore: "Read More",
        srv1_title: "IT & Maintenance",
        srv1_desc: "Hardware and software maintenance, diagnosis and troubleshooting, Windows and Linux installation.",
        srv2_title: "Networks & Wi-Fi",
        srv2_desc: "Local networks, routers and Wi-Fi access points, Ubiquiti, MikroTik and TP-Link equipment.",
        srv3_title: "Telecoms & Fiber Optics",
        srv3_desc: "Fiber preparation and connection, fusion splicing, FTTH basics.",
        projects_title: "My <span>Projects</span>",
        proj1_title: "PC Diagnosis & Repair",
        proj1_desc: "Identification and resolution of hardware faults on desktops and laptops: component replacement, cleaning, stability testing.",
        proj2_title: "OS Installation: Windows & Linux",
        proj2_desc: "Full installation and configuration of Windows 10/11 and Linux distributions, disk partitioning and post-installation setup.",
        proj3_title: "RJ45 Network Cabling",
        proj3_desc: "Creating straight and crossover RJ45 cables, wall socket wiring and continuity testing with a cable tester.",
        proj4_title: "Local Area Network (LAN) Setup",
        proj4_desc: "Setting up a local network: IP address configuration, connecting multiple workstations, resource sharing and connectivity testing.",
        proj5_title: "Fiber Optics",
        proj5_desc: "Fiber types, connectors, splicing and optical power measurements.",
        proj6_title: "Personal Web Portfolio",
        proj6_desc: "Design and development of this portfolio in HTML, CSS and JavaScript to showcase my background, technical skills and achievements.",
        btn_project: "View Project",
        contact_title: "Write to <span>me</span>",
        ph_name: "Full Name",
        ph_email: "Email Address",
        ph_phone: "Phone Number",
        ph_subject: "Subject",
        ph_message: "Your message...",
        btn_send: "Send Message",
        footer_faq: "FAQ",
        footer_copy: "© 2026 LS4YEDTECH · G. El-sayed | All Rights Reserved",
        stats_title_span: "Statistics",
        stats_day: "Last day",
        stats_week: "Last week",
        stats_month: "This month",
        stats_total: "Total"
    },
    de: {
        nav_home: "Startseite",
        nav_about: "Über mich",
        nav_services: "Leistungen",
        nav_projects: "Projekte",
        nav_contact: "Kontakt",
        dv3_d: "Erstellen und Nutzen von Shell-Skripten zur Automatisierung unter Linux.",
        dv3_t: "Linux-Skripte",
        dv2_d: "Einrichtung automatisierter Aufgaben und Abläufe auf Android.",
        dv2_t: "Android-Automatisierung",
        dv1_d: "Entwurf, Prototypen und Tests von Android-Apps mit Kotlin und Flutter.",
        dv1_t: "Android-Apps",
        dev_intro: "Neben meiner technischen Arbeit entwerfe und erprobe ich digitale Projekte: Android-Apps, Automatisierung und Linux-Skripte.",
        dev_title: "Entwicklung & <span>Automatisierung</span>",
        btn_work: "Meine Arbeiten",
        hero_dev: "Ich entwickle auch Android-Apps, Automatisierungen und Linux-Skripte →",
        nav_dev: "Entwicklung",
        digital_desc: "Neben meiner technischen Arbeit entwerfe und erprobe ich digitale Projekte: Android-Apps, Automatisierung und Linux-Skripte.",
        digital_title: "Digitale <span>Projekte</span>",
        sk_b: "Entwicklung & Automatisierung",
        sk_a: "Geräte & Systeme",
        skills_title: "Meine <span>Kompetenzen</span>",
        srv6_desc: "Solarmodule, Wechselrichter, Batterien und Photovoltaikanlagen.",
        srv6_title: "Photovoltaik",
        srv5_desc: "Elektroinstallationen im Gebäude, Verkabelung und Anschlüsse.",
        srv5_title: "Gebäudeelektrik",
        srv4_desc: "Videoüberwachung (IP, analog, DVR/NVR, PTZ), Zutrittskontrolle, Biometrie, Elektrozäune.",
        srv4_title: "Sicherheitstechnik",
        domains_title: "Tätigkeitsbereiche",
        nav_skills: "Kompetenzen",
        home_title: "Willkommen in meinem <span>Portfolio</span>",
        home_subtitle: "<span>LS4YEDTECH</span> · Vielseitiger Techniker",
        home_desc: "Techniker in Lomé (Togo): IT-Wartung, Netzwerke und WLAN, Glasfaser, Videoüberwachung, Gebäudeelektrik und Solarenergie.",
        btn_hire: "Einstellen",
        about_title: "Über <span>mich</span>",
        about_title_span: "mich",
        about_desc: "Ich bin <strong>GBADAMASSI El-sayed</strong>, ein vielseitiger Techniker in Lomé (Togo). <strong>LS4YEDTECH</strong> ist meine persönliche Marke: Sie bündelt meine Tätigkeiten, Einsätze und Projekte.",
        btn_readmore: "Mehr lesen",
        srv1_title: "IT & Wartung",
        srv1_desc: "Hardware- und Softwarewartung, Diagnose und Fehlerbehebung, Installation von Windows und Linux.",
        srv2_title: "Netzwerke & WLAN",
        srv2_desc: "Lokale Netzwerke, Router und WLAN-Access-Points, Geräte von Ubiquiti, MikroTik und TP-Link.",
        srv3_title: "Telekom & Glasfaser",
        srv3_desc: "Vorbereitung und Anschluss von Glasfasern, Fusionsspleißen, FTTH-Grundlagen.",
        projects_title: "Meine <span>Projekte</span>",
        proj1_title: "PC-Diagnose & Reparatur",
        proj1_desc: "Erkennung und Behebung von Hardware-Fehlern an Desktop- und Laptop-Computern: Komponentenaustausch, Reinigung, Stabilitätstests.",
        proj2_title: "OS-Installation: Windows & Linux",
        proj2_desc: "Vollständige Installation und Konfiguration von Windows 10/11 und Linux-Distributionen, Festplattenpartitionierung und Einrichtung nach der Installation.",
        proj3_title: "RJ45-Netzwerkverkabelung",
        proj3_desc: "Herstellung von geraden und gekreuzten RJ45-Kabeln, Wanddosen-Verdrahtung und Durchgangsprüfung mit einem Kabeltester.",
        proj4_title: "Lokales Netzwerk (LAN) einrichten",
        proj4_desc: "Aufbau eines lokalen Netzwerks: IP-Konfiguration, Verbindung mehrerer Arbeitsplätze, Ressourcenteilung und Konnektivitätstests.",
        proj5_title: "Glasfaser",
        proj5_desc: "Fasertypen, Steckverbinder, Spleißen und optische Leistungsmessungen.",
        proj6_title: "Persönliches Web-Portfolio",
        proj6_desc: "Gestaltung und Entwicklung dieses Portfolios in HTML, CSS und JavaScript zur Präsentation meines Werdegangs, meiner Fähigkeiten und Leistungen.",
        btn_project: "Projekt ansehen",
        contact_title: "Schreiben Sie <span>mir</span>",
        ph_name: "Vollständiger Name",
        ph_email: "E-Mail-Adresse",
        ph_phone: "Telefonnummer",
        ph_subject: "Betreff",
        ph_message: "Ihre Nachricht...",
        btn_send: "Nachricht senden",
        footer_faq: "FAQ",
        footer_copy: "© 2026 LS4YEDTECH · G. El-sayed | Alle Rechte vorbehalten",
        stats_title_span: "Statistiken",
        stats_day: "Letzter Tag",
        stats_week: "Letzte Woche",
        stats_month: "Diesen Monat",
        stats_total: "Gesamt"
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

    const [day, week, month, total] = await Promise.all([
        fetchCount(daysAgo(1), daysAgo(1)),   // Hier
        fetchCount(daysAgo(7), today),        // 7 derniers jours
        fetchCount(monthStart, today),        // Ce mois-ci
        fetchCount()                          // Total
    ]);

    document.getElementById('visitors-day').textContent = day;
    document.getElementById('visitors-week').textContent = week;
    document.getElementById('visitors-month').textContent = month;
    document.getElementById('visitors-total').textContent = total;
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
// ARRIÈRE-PLAN ANIMÉ : réseau de points reliés (thème réseaux)
// ==========================================================================
(function () {
    const c = document.getElementById('bg-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const LINK = 140 * 140;
    let w = 0, h = 0, pts = [], running = false;

    function resize() {
        const widthChanged = innerWidth !== w;
        w = innerWidth; h = innerHeight;
        c.width = w * dpr; c.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (widthChanged || !pts.length) {
            const n = Math.min(70, Math.round(w * h / 16000));
            pts = Array.from({ length: n }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
            }));
        }
        draw();
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
            if (!reduce) { p.x += p.vx; p.y += p.vy; }
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        for (let i = 0; i < pts.length; i++) {
            const a = pts[i];
            ctx.fillStyle = 'rgba(234,88,12,.7)';
            ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.283); ctx.fill();
            for (let j = i + 1; j < pts.length; j++) {
                const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
                if (d < LINK) {
                    ctx.strokeStyle = `rgba(234,88,12,${0.22 * (1 - d / LINK)})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
        }
    }

    function loop() {
        if (document.hidden || reduce) { running = false; return; }
        draw();
        requestAnimationFrame(loop);
    }
    function start() { if (!running && !reduce) { running = true; requestAnimationFrame(loop); } }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', start);
    resize();
    start();
})();
