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
        dv3_d: "J'écris des scripts Shell pour automatiser des tâches sous Linux.",
        dv3_t: "Scripts Linux",
        dv2_d: "Je programme des tâches qui se lancent toutes seules sur Android.",
        dv2_t: "Automatisation Android",
        dv1_d: "Je crée et je teste des applications Android avec Kotlin et Flutter.",
        dv1_t: "Applications Android",
        dev_intro: "Mes projets personnels autour d'Android et de Linux.",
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
        srv2_desc: "Installation de réseaux locaux et Wi-Fi, avec du matériel Ubiquiti, MikroTik et TP-Link.",
        srv3_title: "Télécoms et fibre optique",
        srv3_desc: "Préparation, soudure et raccordement de fibres optiques.",
        projects_title: "Mes <span>travaux</span>",
        proj1_title: "Réparation d'ordinateurs",
        proj1_desc: "Je trouve la panne, je répare ou je remplace la pièce, puis je teste que tout fonctionne.",
        proj2_title: "Installation de Windows et Linux",
        proj2_desc: "J'installe le système, je prépare le disque et je règle les paramètres de départ.",
        proj3_title: "Câbles réseau RJ45",
        proj3_desc: "Je fabrique des câbles réseau, je branche des prises murales et je teste le signal.",
        proj4_title: "Réseau local (LAN)",
        proj4_desc: "Je relie plusieurs ordinateurs pour qu'ils communiquent et partagent des fichiers.",
        proj5_title: "Fibre optique",
        proj5_desc: "Je prépare et je raccorde des fibres, puis je mesure la qualité du signal.",
        proj6_title: "Ce site portfolio",
        proj6_desc: "J'ai créé ce site en HTML, CSS et JavaScript pour présenter mon travail.",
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
        dv3_d: "I write Shell scripts to automate tasks on Linux.",
        dv3_t: "Linux scripts",
        dv2_d: "I set up tasks that run by themselves on Android.",
        dv2_t: "Android automation",
        dv1_d: "I build and test Android apps with Kotlin and Flutter.",
        dv1_t: "Android apps",
        dev_intro: "My personal projects around Android and Linux.",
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
        srv2_desc: "Setting up local networks and Wi-Fi, with Ubiquiti, MikroTik and TP-Link equipment.",
        srv3_title: "Telecoms and fiber optics",
        srv3_desc: "Preparing, splicing and connecting optical fibers.",
        projects_title: "My <span>work</span>",
        proj1_title: "Computer repair",
        proj1_desc: "I find the fault, repair or replace the part, then test that everything works.",
        proj2_title: "Windows and Linux installation",
        proj2_desc: "I install the system, prepare the disk and set the first settings.",
        proj3_title: "RJ45 network cables",
        proj3_desc: "I make network cables, connect wall sockets and test the signal.",
        proj4_title: "Local network (LAN)",
        proj4_desc: "I connect several computers so they can talk to each other and share files.",
        proj5_title: "Fiber optics",
        proj5_desc: "I prepare and connect fibers, then measure the signal quality.",
        proj6_title: "This portfolio website",
        proj6_desc: "I built this site with HTML, CSS and JavaScript to present my work.",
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
        dv3_d: "Ich schreibe Shell-Skripte, um Aufgaben unter Linux zu automatisieren.",
        dv3_t: "Linux-Skripte",
        dv2_d: "Ich richte Aufgaben ein, die auf Android von selbst laufen.",
        dv2_t: "Android-Automatisierung",
        dv1_d: "Ich baue und teste Android-Apps mit Kotlin und Flutter.",
        dv1_t: "Android-Apps",
        dev_intro: "Meine persönlichen Projekte rund um Android und Linux.",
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
        srv2_desc: "Aufbau lokaler Netzwerke und WLAN, mit Geräten von Ubiquiti, MikroTik und TP-Link.",
        srv3_title: "Telekom und Glasfaser",
        srv3_desc: "Vorbereiten, Spleißen und Anschließen von Glasfasern.",
        projects_title: "Meine <span>Arbeiten</span>",
        proj1_title: "Computerreparatur",
        proj1_desc: "Ich finde den Fehler, repariere oder tausche das Teil und teste, ob alles läuft.",
        proj2_title: "Windows- und Linux-Installation",
        proj2_desc: "Ich installiere das System, bereite die Festplatte vor und stelle die Grundeinstellungen ein.",
        proj3_title: "RJ45-Netzwerkkabel",
        proj3_desc: "Ich fertige Netzwerkkabel, schließe Wanddosen an und teste das Signal.",
        proj4_title: "Lokales Netzwerk (LAN)",
        proj4_desc: "Ich verbinde mehrere Computer, damit sie miteinander sprechen und Dateien teilen.",
        proj5_title: "Glasfaser",
        proj5_desc: "Ich bereite Fasern vor, schließe sie an und messe die Signalqualität.",
        proj6_title: "Diese Portfolio-Website",
        proj6_desc: "Ich habe diese Seite mit HTML, CSS und JavaScript gebaut, um meine Arbeit zu zeigen.",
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
    const ic = el.dataset.icon, front = el.dataset.front || '#ffa133';
    const n = el.closest('.orbit, .stat-card') ? 3 : 5;
    const step = 12 / (n - 1);
    const layers = Array.from({ length: n }, (_, k) =>
        `<i class="bx ${ic}" style="transform:translateZ(${(-k * step).toFixed(1)}px);color:color-mix(in srgb, ${front}, #2e1200 ${Math.round(k * 80 / (n - 1))}%)"></i>`).join('');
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
        ctx.fillStyle = 'rgba(255,140,0,.65)';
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
            ctx.strokeStyle = `rgba(255, 122, 0,${(0.07 + l * 0.07).toFixed(2)})`;
            ctx.stroke(paths[l]);
        }
        if (ptr.x > 0) {
            ctx.strokeStyle = 'rgba(255,170,60,.4)';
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
