# Portfolio animé — React + GSAP · version ROUGE & NOIR

Portfolio de 5 pages (Accueil, À propos, Projets, Compétences, Contact) construit
sur les mêmes principes que la page « GSAP Animations Course » de jsmastery :
GSAP + ScrollTrigger + SplitText pour le scroll, Lenis pour le défilement fluide,
CSS pour les boucles et les survols.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # version de production dans dist/
```

Node.js 18 ou plus récent est nécessaire.

## Personnaliser

**Tout le contenu est dans `src/data/content.js`** : nom, e-mail, liens, projets,
compétences, parcours… Aucun composant n'a besoin d'être modifié.

- Votre photo : dans `src/pages/About.jsx`, remplacez le bloc `portrait__initials`
  par `<img src="/photo.jpg" alt="Votre nom" />` et placez `photo.jpg` dans `public/`.
- Couleurs et polices : variables en haut de `src/index.css` (`--bg`, `--ink`…).
  Version rouge & noir : le noir domine (mode nuit par défaut) et le rouge `--red: #e3122c`
  sert d'accent (boutons, mots en italique, carrousel, transitions, curseur, logo).
  Changez `--red`, `--red-dark` et `--red-rgb` en haut de `index.css` pour une autre teinte.
- Logo : `src/assets/` contient le monogramme LR en noir et en blanc (fond transparent)
  et le logo complet ; `public/favicon.png` sert d'icône d'onglet.
- Formulaire : sans serveur, il ouvre la messagerie du visiteur (mailto).
  Pour un vrai envoi, branchez Formspree ou EmailJS dans `onSubmit` (`src/pages/Contact.jsx`).

## Mode jour / nuit

- L'interrupteur est dans la barre de navigation (`src/components/ThemeToggle.jsx`).
- Le thème est porté par `data-theme="dark"` sur `<html>` ; le CSS redéfinit seulement
  les variables (`--bg`, `--ink`, `--surface`…) dans le bloc `[data-theme="dark"]`.
- Le choix est mémorisé (localStorage) et appliqué avant l'affichage dans `src/main.jsx`.
  Dans cette version, le site s'ouvre en mode nuit par défaut.
- Le logo noir est inversé en blanc la nuit avec `filter: invert(1)`.

## Carrousel 3D (accueil)

`src/components/ServiceRing.jsx` + bloc « Carrousel 3D » dans `index.css`.
Les cartes viennent de `services` dans `content.js` ; ajoutez `rgb: "142, 249, 252"`
à une carte pour lui donner une couleur fixe (sinon elle suit le thème).

## Bande de logos (accueil)

Les logos sont dans `src/assets/logos/` et listés dans `techLogos` (`content.js`).
Pour en ajouter un : déposez le PNG dans ce dossier, importez-le en haut de `content.js`
et ajoutez `{ name: "Nom", src: monLogo }` à la liste.

## Structure

```
src/
├── main.jsx               point d'entrée (React + routeur)
├── App.jsx                les 5 routes
├── index.css              tout le style
├── lib/gsap.js            enregistre GSAP et ses plugins UNE seule fois
├── data/content.js        tout le contenu du site
├── components/
│   ├── SmoothScroll.jsx   Lenis branché sur l'horloge de GSAP
│   ├── Transition.jsx     transition entre les pages + écran d'intro
│   ├── Layout.jsx         barre de progression, nav, footer, curseur
│   ├── Navbar.jsx         se cache au scroll, menu mobile animé
│   ├── ThemeToggle.jsx    interrupteur jour / nuit
│   ├── ServiceRing.jsx    carrousel 3D des services (CSS)
│   ├── Footer.jsx
│   ├── Cursor.jsx         curseur qui suit la souris (gsap.quickTo)
│   ├── Magnetic.jsx       boutons « magnétiques »
│   ├── SplitHeading.jsx   titres révélés ligne par ligne (SplitText)
│   ├── Reveal.jsx         apparition en cascade au scroll
│   ├── Marquee.jsx        bande de texte infinie (100 % CSS)
│   ├── LogoMarquee.jsx    bande de logos infinie (100 % CSS)
│   ├── WordReveal.jsx     texte révélé mot par mot, section épinglée
│   ├── Showcase.jsx       panneau qui grandit jusqu'au plein écran
│   ├── StackCards.jsx     cartes empilées (projets)
│   ├── Counter.jsx        compteurs animés
│   └── Shapes.jsx         formes SVG décoratives et icônes
└── pages/
    ├── Home.jsx  About.jsx  Projects.jsx  Skills.jsx  Contact.jsx
```

## Quelle animation sur quelle page ?

| Page | Effets |
|---|---|
| Accueil | intro, titre ligne par ligne, carrousel 3D des services, marquee CSS, texte mot par mot épinglé, panneau qui grandit |
| À propos | portrait en parallaxe, compteurs, frise qui se dessine au scroll, cartes qui se penchent |
| Projets | cartes empilées épinglées, liste avec survol CSS |
| Compétences | défilement horizontal épinglé (`containerAnimation`), barres de niveau, colonnes qui défilent |
| Contact | libellés flottants (CSS), bouton magnétique, copie de l'e-mail, marquee géant |

## Règles suivies (les mêmes que jsmastery)

1. On n'anime que `transform` et `opacity` (rapides pour le navigateur).
2. Les **boucles** (marquees, flottements, rotation) sont en CSS, le **scroll** est géré par GSAP.
3. L'**état de départ** est écrit dans le CSS (ex. `.bar__fill { transform: scaleX(0) }`).
4. Chaque animation est créée dans `useGSAP`, qui la nettoie automatiquement
   quand on change de page (pas de fuite de ScrollTrigger).
5. `prefers-reduced-motion` est respecté : Lenis et les boucles CSS sont coupés.
