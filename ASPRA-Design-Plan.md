# ASPRA - Plan de Design Amélioré

## 1. Design Overview

**Project Name:** ASPRA HVAC Solutions  
**Type:** Site vitrine d'entreprise HVAC (Chauffage, Ventilation, Climatisation)  
**Style:** Dark Tech Premium avec Glassmorphism et effets néon  
**Primary Headline/Tagline:** "Maîtrisez Votre Climat. Ingénierie HVAC de Précision."

---

## 2. Visual Identity

### Color Palette

**Primary Colors:**
- Background Primary: #0a0a0a (Noir profond)
- Background Secondary: #141414 (Noir légèrement plus clair)
- Accent Primary: #3742fa (Bleu néon - Climatisation)
- Accent Secondary: #ff4757 (Rouge néon - Chauffage)
- Accent Tertiary: #2ed573 (Vert néon - Ventilation)

**Text Colors:**
- Text Primary: #ffffff (Blanc pur)
- Text Secondary: #d1d5db (Gris clair)
- Text Muted: #6b7280 (Gris moyen)

**Special Effects:**
- Glass Background: rgba(20, 25, 35, 0.7)
- Glass Border: rgba(255, 255, 255, 0.1)
- Glow Blue: rgba(55, 66, 250, 0.4)
- Glow Red: rgba(255, 71, 87, 0.4)
- Glow Green: rgba(46, 213, 115, 0.4)

### Typography

**Font Families:**
- Headings: 'Montserrat', sans-serif (Weights: 400, 700, 800)
- Body: 'Open Sans', sans-serif (Weights: 400, 600)

**Font URLs:**
```
Google Fonts: https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&family=Open+Sans:wght@400;600&display=swap
```

**Type Scale:**
- Hero Title: 5.5rem (88px), weight 800, letter-spacing -2px
- H2 Section: 3rem (48px), weight 800
- H3 Card: 2rem (32px), weight 700
- Body: 1rem (16px), line-height 1.6
- Small: 0.875rem (14px)

### Core Message
Expertise technique HVAC alliant précision, innovation et confort. Design premium qui reflète la qualité des services.

---

## 3. Section Structure

**Total Sections:** 8

**Section Flow:**
1. **Section 1: Hero** - Première impression avec particules animées - **pin: true**
2. **Section 2: Stats** - Chiffres clés animés - **pin: false**
3. **Section 3: Services** - Cartes glassmorphism - **pin: false**
4. **Section 4: Pourquoi Nous** - Avantages concurrentiels - **pin: false**
5. **Section 5: Processus** - Étapes de travail - **pin: false**
6. **Section 6: Témoignages** - Carousel avis clients - **pin: false**
7. **Section 7: Contact** - Formulaire interactif - **pin: false**
8. **Section 8: Footer** - Informations légales - **pin: false**

### Persistent Elements (visible across all sections):
- **Navigation Bar:** Fixed header avec logo + menu + bouton CTA
- **Scroll Progress Bar:** Barre fine en haut de l'écran
- **Custom Cursor:** Curseur personnalisé avec effet de survol
- **Mobile Menu:** Hamburger menu avec animation

**Navigation Pattern:**
- Smooth scroll vers les ancres
- Header qui change au scroll (background + taille)
- Menu mobile slide-in depuis la droite

---

## 4. Tech Stack

**Fixed Stack:**
- Build Tool: Vite
- Framework: React
- Animation: GSAP + ScrollTrigger

**Additional Libraries:**
- Lenis: Pour smooth scroll premium
- Particles.js: Effet de particules dans le hero
- Intersection Observer: Pour les animations au scroll

---

## 5. Section-by-Section Design

### Section 1: Hero

**pin:** `true`

**Section Purpose:** Première impression immersive avec effet de particules et animation de texte.

**Composition:**
- **Layout:** Full viewport (100vw × 100vh), flexbox centré à gauche
- **Background:** Canvas avec particules animées (bleu/rouge) + dégradés floutés
- **Content Position:** Texte aligné à gauche avec padding-left: 10%
- **Z-index Layers:**
  - z-0: Canvas particules
  - z-1: Dégradés floutés (bleu/rouge)
  - z-2: Contenu texte

**Content:**
- **Headline:** "Maîtrisez" (ligne 1) + "Votre Climat." (ligne 2 avec dégradé)
- **Subheadline:** "Ingénierie HVAC de précision. Chauffage, Ventilation et Climatisation pour espaces exigeants."
- **CTA Button:** "Démarrer un projet" (bouton néon bleu)

**Visual Elements:**
- Particules flottantes (bleu et rouge, taille 2-4px)
- Orbe bleue diffuse en haut à droite (animation breathing)
- Orbe rouge diffuse en bas à gauche (animation breathing)
- Barre verticale bleue à gauche du sous-titre

**Auto-Play Entrance Animation (on page load):**
- **Headline Line 1:** Fade in + slide from bottom (y: 50 → 0), duration: 0.8s, ease: power3.out
- **Headline Line 2:** Fade in + slide from bottom (y: 50 → 0), duration: 0.8s, delay: 0.2s, ease: power3.out
- **Subheadline:** Fade in + slide from left (x: -30 → 0), duration: 0.6s, delay: 0.4s
- **CTA Button:** Scale from 0.8 → 1 + fade in, duration: 0.5s, delay: 0.6s, ease: back.out(1.7)
- **Particules:** Start animation immédiatement

**Scroll-Driven Element Animation (scroll controls exit only):**
- **Trigger:** Section top hits top of viewport
- **Exit Animation (when scrolling down, 0% to 100% of scroll):**
  - Headline: opacity 1 → 0, y: 0 → -100px
  - Subheadline: opacity 1 → 0, y: 0 → -80px
  - CTA: opacity 1 → 0, scale: 1 → 0.8
  - Particules: opacity 1 → 0.3

**Implementation Notes:**
- Canvas particles avec requestAnimationFrame
- Dégradés avec ::before et ::after
- Texte avec text-shadow pour détachement

---

### Section 2: Stats

**pin:** `false`

**Section Purpose:** Montrer l'expertise via des chiffres impressionnants avec animation de comptage.

**Composition:**
- **Layout:** Full width, padding: 100px 5%
- **Background:** #0a0a0a avec subtle gradient
- **Grid:** 4 colonnes sur desktop, 2 sur tablet, 1 sur mobile
- **Gap:** 40px entre les stats

**Content:**
- **Stat 1:** "15+" / "Années d'expérience"
- **Stat 2:** "500+" / "Projets réalisés"
- **Stat 3:** "98%" / "Clients satisfaits"
- **Stat 4:** "24/7" / "Support technique"

**Visual Elements:**
- Chiffres en gras (font-size: 4rem, Montserrat 800)
- Labels en gris (font-size: 1rem)
- Ligne néon sous chaque chiffre (couleur alternée)
- Icônes FontAwesome au-dessus

**Scroll-Driven Element Animation:**
- **Trigger:** Section enters viewport (start: "top 80%")
- **Animation:**
  - Chiffres: Comptage animé de 0 à valeur finale, duration: 2s, ease: power2.out
  - Labels: Fade in + slide up (y: 20 → 0), stagger: 0.1s
  - Lignes néon: ScaleX de 0 → 1, transform-origin: left

**Implementation Notes:**
- Intersection Observer pour déclencher le comptage
- GSAP pour animation fluide des chiffres

---

### Section 3: Services

**pin:** `false`

**Section Purpose:** Présenter les 3 services HVAC avec cartes glassmorphism interactives.

**Composition:**
- **Layout:** Full width, padding: 100px 5%
- **Background:** #0a0a0a
- **Header:** Titre aligné à gauche
- **Grid:** 3 colonnes égales, gap: 40px

**Content:**
- **Section Title:** "Expertise" / "Technique."
- **Card 1 - Chauffage:**
  - Numéro: "01"
  - Titre: "/ Chauffage"
  - Description: "Installation haute performance. Pompes à chaleur et systèmes thermiques avancés pour une gestion énergétique optimale."
  - Couleur: Rouge (#ff4757)
- **Card 2 - Ventilation:**
  - Numéro: "02"
  - Titre: "/ Ventilation"
  - Description: "Qualité d'air pure. Systèmes VMC double flux industriels et résidentiels pour un environnement sain et contrôlé."
  - Couleur: Vert (#2ed573)
- **Card 3 - Climatisation:**
  - Numéro: "03"
  - Titre: "/ Climatisation"
  - Description: "Refroidissement de précision. Solutions VRV, split et gainables invisibles pour un confort absolu sans nuisance sonore."
  - Couleur: Bleu (#3742fa)

**Visual Elements:**
- Cartes avec background: rgba(20, 25, 35, 0.7)
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Backdrop-filter: blur(15px)
- Barre verticale colorée à gauche (4px)
- Numéro en grand (4rem) avec opacité 0.05 en background

**Scroll-Driven Element Animation:**
- **Trigger:** Section enters viewport (start: "top 75%")
- **Animation:**
  - Titre: Fade in + slide from left (x: -50 → 0)
  - Cards: Stagger reveal, fade in + slide up (y: 60 → 0), stagger: 0.15s

**Hover Effects:**
- Card: translateY(-15px) + scale(1.02) + border-color change
- Barre verticale: Change de couleur (gris → couleur service)
- Ombre: box-shadow avec couleur du service

**Implementation Notes:**
- CSS transitions pour hover (0.6s cubic-bezier)
- GSAP ScrollTrigger pour reveal

---

### Section 4: Pourquoi Nous

**pin:** `false`

**Section Purpose:** Différenciation concurrentielle avec icônes et texte.

**Composition:**
- **Layout:** Full width, padding: 100px 5%
- **Background:** Dégradé subtil (#0a0a0a → #0f0f0f)
- **Grid:** 2x2 sur desktop, 1 colonne sur mobile
- **Gap:** 60px

**Content:**
- **Section Title:** "Pourquoi" / "Choisir ASPRA ?"
- **Avantage 1:** "Expertise Certifiée" - "Techniciens qualifiés et certifiés avec formation continue aux dernières technologies HVAC."
- **Avantage 2:** "Solutions Sur Mesure" - "Chaque projet est unique. Nous concevons des solutions adaptées à vos besoins spécifiques."
- **Avantage 3:** "Énergie Durable" - "Optimisation énergétique pour réduire votre empreinte carbone et vos factures."
- **Avantage 4:** "Service Rapide" - "Intervention rapide et efficace. Disponibilité 24/7 pour les urgences."

**Visual Elements:**
- Icônes FontAwesome (2rem) avec couleur néon
- Titre avantage (1.5rem, bold)
- Description (1rem, gris)
- Ligne de séparation subtile entre les items

**Scroll-Driven Element Animation:**
- **Trigger:** Section enters viewport (start: "top 80%")
- **Animation:**
  - Titre: Fade in + slide up (y: 40 → 0)
  - Avantages: Stagger reveal, fade in + slide from bottom (y: 50 → 0), stagger: 0.1s
  - Icônes: Scale de 0.8 → 1 avec effet bounce

**Implementation Notes:**
- CSS Grid pour layout responsive
- GSAP pour animations stagger

---

### Section 5: Processus

**pin:** `false`

**Section Purpose:** Montrer les étapes de travail avec timeline visuelle.

**Composition:**
- **Layout:** Full width, padding: 100px 5%
- **Background:** #0a0a0a
- **Timeline:** Ligne verticale centrale avec étapes alternées gauche/droite

**Content:**
- **Section Title:** "Notre" / "Processus"
- **Étape 1:** "01. Consultation" - "Analyse de vos besoins et étude technique sur site."
- **Étape 2:** "02. Conception" - "Élaboration de la solution optimale avec plans détaillés."
- **Étape 3:** "03. Installation" - "Mise en œuvre par nos techniciens certifiés."
- **Étape 4:** "04. Maintenance" - "Suivi et entretien pour garantir la performance."

**Visual Elements:**
- Ligne verticale centrale (2px, dégradé bleu)
- Cercles numérotés (50px, border néon)
- Cards d'étapes avec glassmorphism
- Flèches connectant les étapes

**Scroll-Driven Element Animation:**
- **Trigger:** Section enters viewport (start: "top 80%")
- **Animation:**
  - Ligne centrale: ScaleY de 0 → 1, transform-origin: top
  - Cercles: Fade in + scale de 0 → 1, stagger: 0.2s
  - Cards: Slide from side (x: ±50 → 0), stagger: 0.2s

**Implementation Notes:**
- Flexbox pour alternance gauche/droite
- GSAP pour animation de la timeline

---

### Section 6: Témoignages

**pin:** `false`

**Section Purpose:** Social proof avec carousel de témoignages clients.

**Composition:**
- **Layout:** Full width, padding: 100px 5%
- **Background:** #0a0a0a avec dégradé subtil
- **Carousel:** 1 témoignage visible, navigation dots + flèches

**Content:**
- **Section Title:** "Ils Nous" / "Font Confiance"
- **Témoignage 1:**
  - Texte: "ASPRA a transformé notre système de climatisation. Professionnalisme impeccable et résultats au-delà de nos attentes."
  - Auteur: "Jean Dupont"
  - Société: "TechCorp Belgium"
- **Témoignage 2:**
  - Texte: "Installation de chauffage rapide et efficace. L'équipe est compétente et à l'écoute. Je recommande vivement."
  - Auteur: "Marie Martin"
  - Société: "Résidence Les Jardins"
- **Témoignage 3:**
  - Texte: "Service de ventilation industrielle de haute qualité. Respect des délais et des normes."
  - Auteur: "Pierre Lambert"
  - Société: "InduManufacturing"

**Visual Elements:**
- Guillemets décoratifs (opacité 0.1, grand format)
- Card glassmorphism pour le témoignage
- Avatar cercle (60px)
- Navigation dots (actif = plein, inactif = contour)
- Flèches latérales (précédent/suivant)

**Scroll-Driven Element Animation:**
- **Trigger:** Section enters viewport (start: "top 80%")
- **Animation:**
  - Titre: Fade in + slide up
  - Carousel: Fade in + scale de 0.95 → 1

**Carousel Animation:**
- Transition entre slides: Fade + slide horizontal (x: ±100 → 0)
- Duration: 0.5s, ease: power2.inOut
- Auto-play: 5 secondes entre chaque slide

**Implementation Notes:**
- React state pour slide actif
- GSAP pour transitions
- setInterval pour auto-play

---

### Section 7: Contact

**pin:** `false`

**Section Purpose:** Formulaire de contact interactif avec validation.

**Composition:**
- **Layout:** Full width, padding: 100px 5%
- **Background:** #000
- **Grid:** 2 colonnes (info + formulaire) sur desktop, 1 sur mobile
- **Gap:** 80px

**Content:**
- **Section Title:** "Contactez-" / "Nous"
- **Sous-titre:** "Prêt à maîtriser votre climat ? Discutons de votre projet."
- **Infos contact:**
  - Email: info@aspra.be
  - Téléphone: +32 2 123 45 67
  - Adresse: Bruxelles & Wallonie
- **Formulaire:**
  - Nom (input text)
  - Email (input email)
  - Téléphone (input tel)
  - Service (select: Chauffage, Ventilation, Climatisation, Autre)
  - Message (textarea)
  - Bouton: "Envoyer ma demande"

**Visual Elements:**
- Inputs avec background transparent + border néon
- Focus: Border coloré + légère lueur
- Icônes à côté des infos contact
- Bouton avec effet de remplissage au hover

**Scroll-Driven Element Animation:**
- **Trigger:** Section enters viewport (start: "top 80%")
- **Animation:**
  - Titre: Fade in + slide from left
  - Infos: Fade in + slide from bottom, stagger: 0.1s
  - Formulaire: Fade in + slide from right (x: 50 → 0)

**Hover Effects:**
- Inputs: Border color intensifié
- Bouton: Background se remplit + glow

**Implementation Notes:**
- Validation côté client
- AJAX pour soumission sans rechargement
- Messages de succès/erreur

---

### Section 8: Footer

**pin:** `false`

**Section Purpose:** Informations légales et liens utiles.

**Composition:**
- **Layout:** Full width, padding: 40px 5%
- **Background:** #050505
- **Grid:** 3 colonnes (logo + liens + social)

**Content:**
- **Logo:** ASPRA
- **Tagline:** "Chauffage - Ventilation - Air Conditionné"
- **Liens:** Mentions légales, Politique de confidentialité
- **Copyright:** "© 2024 ASPRA SPRL. Tous droits réservés."
- **Social:** LinkedIn, Facebook

**Visual Elements:**
- Border-top subtile (#111)
- Texte en gris (#444)
- Icônes social avec hover effect

**Scroll-Driven Element Animation:**
- **Trigger:** Section enters viewport
- **Animation:** Fade in simple

---

## 6. Animation System

### Motion Language (Site-wide)

**Primary Easing:**
- Default: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out)
- Bounce: `cubic-bezier(0.34, 1.56, 0.64, 1)`
- Smooth: `cubic-bezier(0.25, 0.8, 0.25, 1)`

**Duration Scale:**
- Micro: 200ms (hover states)
- Standard: 400-600ms (transitions)
- Dramatic: 800-1000ms (section reveals)

**Stagger Patterns:**
- Cards: 100-150ms entre chaque
- List items: 80-100ms entre chaque
- Text lines: 150-200ms entre chaque

### Element Entry Direction Rules

| Element Position | Entry Direction |
|-----------------|-----------------|
| Left-aligned | Slide from left (-50px) |
| Right-aligned | Slide from right (+50px) |
| Centered | Slide from bottom (+60px) |
| Top elements | Slide from top (-40px) |

### Scroll Behavior

**Smooth Scroll:**
- Library: Lenis
- Lerp: 0.1
- Wheel multiplier: 0.7

**Parallax Effects:**
- Background elements: 0.3x scroll speed
- Decorative elements: 0.5x scroll speed

---

## 7. Asset Inventory

### Image Treatment (apply to ALL images)

**Dark Theme Integration:**
- Overlay sombre sur les images (rgba(0,0,0,0.3))
- Contraste augmenté
- Saturation légèrement réduite

### Images Required

**logo.png:**
- Purpose: Logo ASPRA
- Position: Header + Footer
- Dimensions: 200x75px
- Color Treatment: White/light version for dark background
- Prompt: "Professional HVAC company logo, minimalist design, abstract climate control symbol, blue and red gradient accents, clean typography, transparent background, suitable for dark theme website"

**hero-bg.jpg (optional):**
- Purpose: Background hero (si on veut remplacer le canvas)
- Position: Section 1 background
- Dimensions: 1920x1080px
- Color Treatment: Dark overlay + blue/red accents
- Prompt: "Abstract dark technology background, subtle blue and red neon glows, geometric patterns, HVAC theme, professional corporate aesthetic, 4K quality"

### Procedural Graphics

**Canvas Particles (Section 1):**
- Render: HTML5 Canvas
- Motion: Floating particles with connection lines
- Specs: 50-80 particles, bleu/rouge, vitesse lente

**Gradient Orbs (Section 1):**
- Render: CSS ::before/::after
- Motion: Animation breathing (scale + translate)
- Specs: 800px diameter, blur 60px, opacity 0.12-0.15

**Scroll Progress Bar:**
- Render: CSS + JS
- Motion: ScaleX based on scroll position
- Specs: 3px height, bleu néon, fixed top

---

## 8. Layout & Spacing

**Container:**
- Max-width: 1400px
- Padding: 0 5% (responsive)

**Section Spacing:**
- Padding vertical: 100px par défaut
- Padding réduit sur mobile: 60px

**Responsive Breakpoints:**
- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

**Grid System:**
- Desktop: 12 colonnes
- Gap: 24-40px selon le contexte

---

## 9. Complete Copy Document

### Persistent/Navigation
- Logo: "ASPRA"
- Nav Items: "Accueil", "Services", "À propos", "Contact"
- CTA Button: "Devis gratuit"

### Section 1: Hero
- Headline: "Maîtrisez" / "Votre Climat."
- Subheadline: "Ingénierie HVAC de précision. Chauffage, Ventilation et Climatisation pour espaces exigeants."
- CTA: "Démarrer un projet"

### Section 2: Stats
- Stat 1: "15+" / "Années d'expérience"
- Stat 2: "500+" / "Projets réalisés"
- Stat 3: "98%" / "Clients satisfaits"
- Stat 4: "24/7" / "Support technique"

### Section 3: Services
- Title: "Expertise" / "Technique."
- Card 1: "01" / "/ Chauffage" / "Installation haute performance. Pompes à chaleur et systèmes thermiques avancés pour une gestion énergétique optimale."
- Card 2: "02" / "/ Ventilation" / "Qualité d'air pure. Systèmes VMC double flux industriels et résidentiels pour un environnement sain et contrôlé."
- Card 3: "03" / "/ Climatisation" / "Refroidissement de précision. Solutions VRV, split et gainables invisibles pour un confort absolu sans nuisance sonore."

### Section 4: Pourquoi Nous
- Title: "Pourquoi" / "Choisir ASPRA ?"
- Item 1: "Expertise Certifiée" / "Techniciens qualifiés et certifiés avec formation continue aux dernières technologies HVAC."
- Item 2: "Solutions Sur Mesure" / "Chaque projet est unique. Nous concevons des solutions adaptées à vos besoins spécifiques."
- Item 3: "Énergie Durable" / "Optimisation énergétique pour réduire votre empreinte carbone et vos factures."
- Item 4: "Service Rapide" / "Intervention rapide et efficace. Disponibilité 24/7 pour les urgences."

### Section 5: Processus
- Title: "Notre" / "Processus"
- Step 1: "01. Consultation" / "Analyse de vos besoins et étude technique sur site."
- Step 2: "02. Conception" / "Élaboration de la solution optimale avec plans détaillés."
- Step 3: "03. Installation" / "Mise en œuvre par nos techniciens certifiés."
- Step 4: "04. Maintenance" / "Suivi et entretien pour garantir la performance."

### Section 6: Témoignages
- Title: "Ils Nous" / "Font Confiance"
- Testimonial 1: "ASPRA a transformé notre système de climatisation. Professionnalisme impeccable et résultats au-delà de nos attentes." / "Jean Dupont" / "TechCorp Belgium"
- Testimonial 2: "Installation de chauffage rapide et efficace. L'équipe est compétente et à l'écoute. Je recommande vivement." / "Marie Martin" / "Résidence Les Jardins"
- Testimonial 3: "Service de ventilation industrielle de haute qualité. Respect des délais et des normes." / "Pierre Lambert" / "InduManufacturing"

### Section 7: Contact
- Title: "Contactez-" / "Nous"
- Subtitle: "Prêt à maîtriser votre climat ? Discutons de votre projet."
- Email: "info@aspra.be"
- Phone: "+32 2 123 45 67"
- Address: "Bruxelles & Wallonie"
- Form fields: "Nom", "Email", "Téléphone", "Service", "Message"
- Button: "Envoyer ma demande"

### Section 8: Footer
- Tagline: "Chauffage - Ventilation - Air Conditionné"
- Copyright: "© 2024 ASPRA SPRL. Tous droits réservés."
- Links: "Mentions légales", "Politique de confidentialité"

---

## 10. Quality Metrics

- ✓ **Hero Impact:** Particules animées + animations d'entrée spectaculaires
- ✓ **Visual Hierarchy:** Typographie massive, contrastes forts
- ✓ **Content Clarity:** Messages courts et impactants
- ✓ **Animation Polish:** GSAP + ScrollTrigger pour animations fluides
- ✓ **Professional Finish:** Glassmorphism, néon effects, micro-interactions
- ✓ **Responsive:** Mobile-first approach
- ✓ **Performance:** Optimized animations, lazy loading
- ✓ **Accessibility:** ARIA labels, focus states, reduced motion support
