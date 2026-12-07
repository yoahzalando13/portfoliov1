// ============================================================
//  TOUT LE CONTENU DU SITE EST ICI.
//  Modifiez ce fichier pour personnaliser le portfolio :
//  aucun composant n'a besoin d'être touché.
// ============================================================

// Logos des outils (bande défilante de l'accueil)
import angularLogo from '../assets/logos/angular.png';
import dockerLogo from '../assets/logos/docker.png';
import githubLogo from '../assets/logos/github.png';
import webflowLogo from '../assets/logos/webflow.png';
import springbootLogo from '../assets/logos/spring-boot.png';
import pythonLogo from '../assets/logos/python.png';
import reactLogo from '../assets/logos/react.png';
import postgresqlLogo from '../assets/logos/postgresql.png';
import phpLogo from '../assets/logos/php.png';
import nodejsLogo from '../assets/logos/nodejs.png';
import notionLogo from '../assets/logos/notion.png';
import mysqlLogo from '../assets/logos/mysql.png';
import laravelLogo from '../assets/logos/laravel.png';
import javaLogo from '../assets/logos/java.png';
import crypto from '../assets/project/crypto.png';
import hoeaona from '../assets/project/hoeaonatableau.png';
import pharmacie from '../assets/project/Pharmacie_gestion.png';
import autocommerce from '../assets/project/auto_commerce_cata.png';

export const profile = {
    name: 'Rakotondrazafy Luc',
    initials: 'LR',
    role: 'Développeur Full-Stack & Développeur mobile',
    available: 'Disponible pour un stage ou une alternance',
    email: 'lucrakorondrazafy@gmail.com',
    location: 'Travail en remote ou sur site',
    socials: [
        { label: 'GitHub', href: 'https://github.com/yoahzalando13/' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rakotondrazafyluc/' },
    ],
};

export const navLinks = [
    { to: '/', label: 'Accueil' },
    { to: '/about', label: 'À propos' },
    { to: '/projects', label: 'Projets' },
    { to: '/skills', label: 'Compétences' },
    { to: '/contact', label: 'Contact' },
];

/* ---------------- ACCUEIL ---------------- */

// Cartes du carrousel 3D de l'accueil.
// rgb (optionnel) : couleur de la carte "R, G, B". Sans rgb, la carte suit le thème
// (noire en mode jour, blanche en mode nuit). Ex. pour un carrousel arc-en-ciel :
// rgb: "142, 249, 252", puis "142, 252, 204", "252, 208, 142"…
export const services = [
    { tag: 'Front-end', title: 'Interfaces responsive', icon: 'code' },
    { tag: 'Motion', title: 'Animations GSAP', icon: 'spark' },
    { tag: 'Back-end', title: 'APIs & Traitement', icon: 'server' },
    { tag: 'Sécurité', title: 'Auth & Crypto', icon: 'lock' },
    { tag: 'Design', title: 'Maquettes UI', icon: 'pen' },
    { tag: 'Données', title: 'Bases SQL', icon: 'db' },
    { tag: 'Mobile', title: 'Android-studio', icon: 'phone' },
    { tag: 'DevOps', title: 'Déploiement', icon: 'rocket' },
];

// Outils affichés dans la bande de logos de l'accueil (ajoutez/retirez librement)
export const techLogos = [
    { name: 'Angular', src: angularLogo },
    { name: 'Docker', src: dockerLogo },
    { name: 'GitHub', src: githubLogo },
    { name: 'Webflow', src: webflowLogo },
    { name: 'Spring Boot', src: springbootLogo },
    { name: 'Python', src: pythonLogo },
    { name: 'React', src: reactLogo },
    { name: 'PostgreSQL', src: postgresqlLogo },
    { name: 'PHP', src: phpLogo },
    { name: 'Node.js', src: nodejsLogo },
    { name: 'Notion', src: notionLogo },
    { name: 'MySQL', src: mysqlLogo },
    { name: 'Laravel', src: laravelLogo },
    { name: 'Java', src: javaLogo },
];

// Section « texte révélé mot par mot ». Les mots-clés sont surlignés.
export const manifesto = {
    paragraphs: [
        "Une bonne interface ne se contente pas d'être jolie. Elle guide, elle surprend et elle donne envie de rester.",
        "Le problème ? Trop de sites se ressemblent et s'oublient en trois secondes. Mon approche est différente : chaque animation a une raison d'exister.",
    ],
    // mot (en minuscules, sans ponctuation) -> couleur de surlignage
    keywords: { problème: '#E3122C', différente: '#B00E22', raison: '#7A0A18' },
};

/* ---------------- PROJETS ---------------- */

export const projects = [
    {
        id: 'cryptochat',
        number: '01',
        category: 'Sécurité · Back-end',
        title: 'CryptoChat',
        subtitle: 'Messagerie chiffrée de bout en bout',
        description:
            "Application de chat où chaque message est chiffré avant d'être stocké. Seul le destinataire peut le lire.",
        points: [
            'Chiffrement hybride RSA-OAEP + AES-GCM',
            "Contrôle d'intégrité par empreinte SHA-256",
            'Une paire de clés PEM par utilisateur',
        ],
        stack: ['Django', 'Python', 'cryptography'],
        year: '2026',
        color: '#FFFFFF',
        visual: ['#0A0A0A', '#E3122C'],
        image: crypto,
        sticker: 'Securité',
        link: 'https://github.com/yoahzalando13/crypto/tree/main',
    },
    {
        id: 'motion-lab',
        number: '02',
        category: 'Motion · Front-end',
        title: 'Auto commerce',
        subtitle: 'Achat des pièces auto en ligne',
        description:
            "Une page produit pilotée par le scroll : textes découpés, sections épinglées et vidéo qui s'agrandit.",
        points: [
            'Front site web responsive',
            'sorti sur android avec expo go',
            "assistance IA sur la reconnaissance d'image",
        ],
        stack: ['React', 'Spring-boot', 'MySQL'],
        year: '2025',
        color: '#0A0A0A',
        dark: true, // carte sombre : texte clair
        visual: ['#E3122C', '#FF5A6A'],
        image: autocommerce,
        sticker: 'achat en ligne',
        link: 'https://github.com/yoahzalando13/Pieces_auto',
    },
    {
        id: 'meteo-live',
        number: '03',
        category: 'Data · Front-end',
        title: 'Hoe aona?',
        subtitle: 'Une site pour lutter contre les désinformations',
        description:
            'Prévisions, graphiques et alertes dans une interface claire, mise à jour en continu.',
        points: [
            "Verification d'info sur des sources scientifiques",
            'Une application cree sur android studio',
            'AI content detection',
        ],
        stack: ['Angular', 'API', 'Python'],
        year: '2026',
        color: '#E3122C',
        dark: true,
        visual: ['#0A0A0A', '#3A3A3A'],
        image: hoeaona,
        sticker: 'Lutte desinformation',
        link: 'https://github.com/yoahzalando13/Hoe-aona',
    },
    {
        id: 'shopflow',
        number: '04',
        category: 'Full-stack',
        title: 'Pharmacie gestion',
        subtitle: "Gestion d'achat, de vente et de stock",
        description: 'Catalogue, panier et paiement, avec un back-office pour gérer les commandes.',
        points: [
            'Paiement sécurisé et webhooks',
            'Base de données relationnelle',
            "Back-office d'administration",
        ],
        stack: ['Angular', 'SQLite', 'Django'],
        year: '2025',
        color: '#F2F2F2',
        visual: ['#7A0A18', '#E3122C'],
        image: pharmacie,
        sticker: 'SHOP',
        link: 'https://github.com/yoahzalando13/pharmacie_gestion',
    },
];

export const otherProjects = [
    { title: 'Générateur de palettes', type: 'Outil web', year: '2025' },
    { title: 'Clone de Kanban', type: 'Application React', year: '2025' },
    { title: 'API de réservation', type: 'Django REST', year: '2024' },
    { title: 'Jeu du serpent', type: 'Canvas JavaScript', year: '2024' },
    { title: 'Site vitrine restaurant', type: 'HTML / CSS / GSAP', year: '2024' },
];

/* ---------------- À PROPOS ---------------- */

export const about = {
    intro: "Je suis étudiant en informatique et développeur passionné par l'endroit où le code rencontre le design. J'aime les interfaces qui se sentent vivantes, et les systèmes solides qui tournent derrière.",
    second: 'Mon terrain de jeu : React et GSAP côté interface, Python et Django côté serveur, avec une vraie curiosité pour la sécurité et la cryptographie.',
    stats: [
        { value: 3, suffix: '+', label: 'années à coder' },
        { value: 24, suffix: '', label: 'projets terminés' },
        { value: 9, suffix: '', label: 'technologies maîtrisées' },
        { value: 100, suffix: '%', label: 'curiosité' },
    ],
    timeline: [
        {
            year: '2023',
            title: 'Premières lignes de code',
            text: 'HTML, CSS et JavaScript : premiers sites, premiers bugs, premières victoires.',
        },
        {
            year: '2024',
            title: 'Licence en informatique',
            text: 'Algorithmique, bases de données, réseaux. Découverte de React et de Python.',
        },
        {
            year: '2025',
            title: 'Projets & freelance',
            text: 'Sites vitrines animés et API pour de petites entreprises. Découverte de GSAP.',
        },
        {
            year: '2026',
            title: 'Spécialisation',
            text: "Sécurité des applications et motion design. Recherche d'un stage.",
        },
    ],
    values: [
        {
            title: 'Securite',
            text: 'je mets en place des sécurités depuis les hachages des mots de passes au messages envoyés entre collegues ',
            color: '#FFFFFF',
            rotate: -3,
        },
        {
            title: 'Le design',
            text: 'Je donne une touche de raffinement unique au designe de votre site avec mes méthodes',
            color: '#E3122C',
            dark: true,
            rotate: 2,
        },
        {
            title: 'La qualité',
            text: "j'apporte des analyses avancés afin d'avoir une stratégie plus élaborieux ",
            color: '#0A0A0A',
            dark: true,
            rotate: -1,
        },
    ],
};

/* ---------------- COMPÉTENCES ---------------- */

export const skillCategories = [
    {
        title: 'Front-end',
        color: '#0A0A0A',
        ink: '#FFFFFF',
        items: ['React 19', 'JavaScript (ES2024)', 'HTML sémantique', 'CSS moderne', 'Next.js'],
    },
    {
        title: 'Animation',
        color: '#E3122C',
        ink: '#FFFFFF',
        items: ['GSAP', 'ScrollTrigger', 'SplitText', 'Lenis', 'CSS keyframes'],
    },
    {
        title: 'Back-end',
        color: '#FFFFFF',
        ink: '#0A0A0A',
        items: ['Laravel', 'Django', 'Node.js', 'API REST', 'PostgreSQL'],
    },
    {
        title: 'Sécurité',
        color: '#0A0A0A',
        ink: '#FFFFFF',
        items: ['AES-GCM', 'RSA-OAEP', 'SHA-256 / HMAC', 'Gestion des clés', 'OWASP Top 10'],
    },
    {
        title: 'Outils',
        color: '#E3122C',
        ink: '#FFFFFF',
        items: ['Git & GitHub', 'Figma', 'Vite', 'Linux', 'VS Code'],
    },
];

export const skillLevels = [
    { name: 'HTML & CSS', level: 92 },
    { name: 'React', level: 88 },
    { name: 'Java & Spring-boot', level: 87 },
    { name: 'GSAP & animation', level: 84 },
    { name: 'Python & Django', level: 80 },
    { name: 'Php & Laravel', level: 80 },
    { name: 'Cryptographie appliquée', level: 70 },
];

export const skillTags = [
    [
        'Responsive',
        'Accessibilité',
        'Composants',
        'Hooks',
        'Context API',
        'React Router',
        'Vite',
        'Tailwind',
    ],
    [
        'Timelines',
        'Easing',
        'Stagger',
        'Pinning',
        'Scrub',
        'Parallax',
        'Text reveal',
        'Micro-interactions',
    ],
    ['REST', 'ORM', 'Auth', 'Tests', 'Chiffrement', 'Hachage', 'Git flow', 'Déploiement'],
];
