import fs from 'node:fs';

export function upgrade(pages, { add, head, section, cta, prices, faq, steps, link, contact, eyebrow, assetVer, siteTypesGuide }) {
  const photo = (id, alt, eager = false) => `<img src="/photos/${id}.jpg" alt="${alt}" width="1280" height="${id === 'formation' ? 720 : id === 'ouaga' ? 525 : 853}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const caption = t => `<figcaption>${t} · <a href="/credits/">Crédits ↗</a></figcaption>`;

  const art = t => t === 'zenith'
    ? `<div class="demo-art demo-art-photo"><picture><source srcset="/photos/demo-zenith-cover.webp" type="image/webp"><img src="/photos/demo-zenith-cover.jpg" alt="ZENITH VISION : Agence de Communication Visuelle &amp; Supports Événementiels" class="demo-cover-img" width="720" height="520" loading="lazy" decoding="async"></picture><div class="demo-art-overlay"><small>ZENITH VISION / COMMUNICATION VISUELLE</small><strong>Faites connaître votre marque.<br>En 3 secondes.</strong><span>COMMUNICATION VISUELLE / MARQUAGE GRAND FORMAT / SUPPORTS ÉVÉNEMENTIELS</span></div></div>`
    : t === 'zgl'
    ? `<div class="demo-art demo-art-photo"><picture><source srcset="/photos/demo-zgl-cover.webp" type="image/webp"><img src="/photos/demo-zgl-cover.jpg" alt="ZIDOMA GLOBAL LOGISTICS : Fournitures, Travaux &amp; Maintenance" class="demo-cover-img" width="720" height="520" loading="lazy" decoding="async"></picture><div class="demo-art-overlay"><small>ZIDOMA GLOBAL LOGISTICS / MULTISERVICES</small><strong>Vos équipements.<br>Vos travaux. Nos solutions.</strong><span>FOURNITURES / MAINTENANCE / ÉNERGIE / LOCATION</span></div></div>`
    : `<div class="demo-art demo-art-photo"><picture><source srcset="/photos/demo-restaurant-cover.webp" type="image/webp"><img src="/photos/demo-restaurant-cover.jpg" alt="Savana : Modèle Restaurant &amp; Gastronomie" class="demo-cover-img" width="720" height="520" loading="lazy" decoding="async"></picture><div class="demo-art-overlay"><small>SAVANA / CONCEPT RESTAURANT</small><strong>L’art culinaire d’Afrique.<br>Au cœur de Ouaga.</strong><span>GRILLADES / CUISINE SAHÉLIENNE / LOUNGE</span></div></div>`;

  const demos = [
    ['zenith', 'ZENITH VISION', 'Communication Visuelle & Événementiel', 'Supports grand format (kakémonos grande base 85x200, roll-up dos gris occultant), enseignes et supports événementiels d’entreprise.', 'https://zenith-vision.vercel.app', true],
    ['zgl', 'ZIDOMA GLOBAL LOGISTICS', 'Multiservices & Logistique B2B', 'Fournitures professionnelles certifiées, maintenance industrielle, travaux électriques & climatisation et location de véhicules & engins.', 'https://zidoma-global-logistics.vercel.app', true],
    ['restaurant', 'Savana', 'Restaurant & Gastronomie', 'Une vitrine gourmande pour mettre en valeur les spécialités sahéliennes, la carte et booster les réservations WhatsApp.', '/demos/restaurant/', false]
  ];

  const gallery = () => `<div class="demo-grid">${demos.map(([s, t, c, d, linkUrl, isExt]) => `<article class="demo-card" data-category="${s}" data-tilt><a href="${linkUrl}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="Découvrir le projet ${t}">${art(s)}</a><div class="demo-caption"><span class="tag">${c} · ${isExt ? 'Projet Réel' : 'Démonstration'}</span><h3><a href="${linkUrl}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''}>${t} ↗</a></h3><p>${d}</p></div></article>`).join('')}</div>`;

  // APERÇU SYNTHÉTIQUE & PERCUTANT POUR LA PAGE D'ACCUEIL (PAS DE SURCHARGE COGNITIVE)
  const homePricesOverview = () => `
    <div class="sectionhead">
      <div>
        <span class="eyebrow-cyan">TARIFS CLAIRS &amp; TRANSPARENTS</span>
        <h2>Le bon site web, au juste prix en FCFA.</h2>
      </div>
      <p>Des formules tout compris sans frais cachés. Nom de domaine .com standard et hébergement 1 an offerts*.</p>
    </div>

    <div class="pricing-overview-grid">
      <article class="pricecard">
        <span class="ribbon">Formule Populaire</span>
        <h3>Pack Vitrine Essentiel</h3>
        <p>Idéal pour PME, artisans, cabinets et commerces voulant une présence claire et rapide.</p>
        <div class="price">119 000 <small>FCFA</small></div>
        <p class="price-sub">Création complète · 50% commande / 50% livraison</p>
        <ul>
          <li>Site statique rapide de 3 à 5 pages</li>
          <li>Nom de domaine .com + hébergement 1 an offerts*</li>
          <li>Design moderne 100% adapté aux smartphones</li>
          <li>Bouton WhatsApp 1-clic et formulaire de contact</li>
          <li>SEO local de base inclus</li>
        </ul>
        <div class="pricecard-actions">
          <a class="btn-popy-glass" href="/tarifs/#estimateur">Configurer cette formule ↗</a>
        </div>
        <p class="note"><strong>Délai :</strong> 3 à 7 jours ouvrés</p>
      </article>

      <article class="pricecard featured">
        <span class="ribbon">Recommandé Entreprises</span>
        <h3>Pack Vitrine Pro + Admin</h3>
        <p>Pour modifier vous-même certains textes et photos en toute autonomie.</p>
        <div class="price">250 000 à 450 000 <small>FCFA</small></div>
        <p class="price-sub">Selon volume de pages (5 à 10 pages) · Espace Admin inclus</p>
        <ul>
          <li>Tout ce qui est inclus dans le Pack Essentiel</li>
          <li>Tableau de bord administrateur simple et sécurisé</li>
          <li>Modification autonome de certains textes et photos</li>
          <li>Nombre de pages évolutif jusqu'à 10 pages</li>
          <li>Formation de 30 minutes offerte</li>
        </ul>
        <div class="pricecard-actions">
          <a class="btn-popy-primary" href="/tarifs/#estimateur"><span>Configurer avec Espace Admin</span> <span class="btn-arrow">↗</span></a>
        </div>
        <p class="note"><strong>Délai :</strong> 7 à 14 jours ouvrés</p>
      </article>

      <article class="pricecard">
        <span class="ribbon">Option Métier</span>
        <h3>Option Espace Membre</h3>
        <p>Pour les plateformes avec comptes membres privés, rôles et dépôt de dossiers.</p>
        <div class="price">+200 000 à +550 000 <small>FCFA</small></div>
        <p class="price-sub">Supplément cumulable sur Pack Essentiel ou Pro</p>
        <ul>
          <li>Authentification sécurisée (Firebase / Cloud)</li>
          <li>Définition et gestion des rôles (Admin, Membres...)</li>
          <li>Espace privé pour dépôt et suivi de dossiers</li>
          <li>Protection et chiffrement des données sensibles</li>
        </ul>
        <div class="pricecard-actions">
          <a class="btn-popy-glass" href="/tarifs/#estimateur">Ajouter cette option ↗</a>
        </div>
        <p class="note"><strong>Délai :</strong> +5 à 10 jours ouvrés</p>
      </article>
    </div>

    <div class="pricing-cta-center">
      <a href="/tarifs/#estimateur" class="btn-popy-primary">
        <span>Lancer l'Estimateur en direct &amp; calculer mon total</span> <span class="btn-arrow">↗</span>
      </a>
      <a href="/tarifs/" class="btn-popy-glass">
        <span>Consulter le guide pédagogique &amp; tous les tarifs</span> <span class="arrow">→</span>
      </a>
    </div>
  `;

  // MISE EN PAGE DE L'ACCUEIL : AÉRÉE, DYNAMIQUE & PUNCHY
  const homePage = pages.find(p => p.slug === '/');
  if (homePage) {
    homePage.body = `
      <section class="hero-v2">
        <div class="wrap hero-grid">
          <div class="hero-copy">
            <div class="hero-pill-badge">
              <span class="badge-dot-cyan"></span>
              <span>WEB AFRICA · SITES WEB &amp; SOLUTIONS DIGITALES · OUAGADOUGOU</span>
            </div>
            <h1>Gagnez en crédibilité et attirez des clients avec <span class="gradient-cyan">un site web &amp; des solutions digitales sur mesure.</span></h1>
            <p class="hero-intro">Nous concevons des sites vitrines professionnels, des boutiques en ligne et des solutions digitales sur mesure adaptées au Burkina Faso, directement connectés à votre WhatsApp.</p>
            <div class="actions">
              <a href="/configurateur/" class="btn-popy-primary">
                <span>Configurer mon devis en direct</span> <span class="btn-arrow">↗</span>
              </a>
              <a class="btn-popy-glass" href="https://wa.me/22669291337?text=Bonjour%20WebAfrica%2C%20j'ai%20un%20projet%20de%20site%20web%20ou%20de%20solution%20digitale%20et%20je%20souhaite%20en%20discuter." target="_blank" rel="noopener noreferrer">
                <span>Discuter sur WhatsApp</span> <span class="wa-dot"></span>
              </a>
            </div>
            <div class="hero-points">
              <span class="tech-chip"><svg class="tech-chip-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> Pack Vitrine dès 119 000 FCFA</span>
              <span class="tech-chip"><svg class="tech-chip-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> Domaine .com + hébergement 1 an offerts*</span>
              <span class="tech-chip"><svg class="tech-chip-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg> 100% Fluide sur smartphone</span>
            </div>
          </div>
          <div class="hero-scene" data-tilt>
            <div class="hero-devices-showcase">
              <picture>
                <source srcset="/photos/devices-hero.webp?v=${assetVer}" type="image/webp">
                <img src="/photos/devices-hero.png?v=${assetVer}" alt="Site WEB AFRICA affiché sur ordinateur portable et smartphone" width="1024" height="612" fetchpriority="high" decoding="async" class="hero-devices-img">
              </picture>
            </div>
          </div>
        </div>
        <div class="wrap hero-bottom">
          <span>OUAGADOUGOU · BURKINA FASO</span>
          <a href="#demos">Voir nos démonstrations en direct ↓</a>
        </div>
      </section>

      <div class="service-ribbon" aria-hidden="true">
        <div class="ribbon-track">
          <span>SITES VITRINES CLÉ EN MAIN</span><i class="dot-glow">·</i>
          <span>SOLUTIONS DIGITALES SUR MESURE</span><i class="dot-glow">·</i>
          <span>CONFIGURATEUR DE DEVIS EN DIRECT</span><i class="dot-glow">·</i>
          <span>OUTILS MÉTIERS &amp; CALCULATEURS</span><i class="dot-glow">·</i>
          <span>RÉFÉRENCEMENT LOCAL GOOGLE</span><i class="dot-glow">·</i>
          <span>COMMANDES WHATSAPP</span><i class="dot-glow">·</i>
          <span>ESPACES MEMBRES SÉCURISÉS</span><i class="dot-glow">·</i>
          <span>MAINTENANCE PRO</span><i class="dot-glow">·</i>
          <span>SITES VITRINES CLÉ EN MAIN</span><i class="dot-glow">·</i>
          <span>SOLUTIONS DIGITALES SUR MESURE</span><i class="dot-glow">·</i>
          <span>CONFIGURATEUR DE DEVIS EN DIRECT</span><i class="dot-glow">·</i>
          <span>OUTILS MÉTIERS &amp; CALCULATEURS</span><i class="dot-glow">·</i>
          <span>RÉFÉRENCEMENT LOCAL GOOGLE</span><i class="dot-glow">·</i>
          <span>COMMANDES WHATSAPP</span><i class="dot-glow">·</i>
          <span>ESPACES MEMBRES SÉCURISÉS</span><i class="dot-glow">·</i>
          <span>MAINTENANCE PRO</span><i class="dot-glow">·</i>
        </div>
      </div>

      <section class="popy-metrics-section">
        <div class="wrap">
          <div class="metrics-grid">
            <div class="metric-item">
              <strong class="metric-num" data-counter="119000">119 000 <small>FCFA</small></strong>
              <span class="metric-label">Pack Vitrine Essentiel</span>
              <p class="metric-sub">3 à 5 pages, domaine .com, hébergement 1 an &amp; SEO inclus</p>
            </div>
            <div class="metric-item">
              <strong class="metric-num">3 à 7 <small>Jours</small></strong>
              <span class="metric-label">Délais de livraison express</span>
              <p class="metric-sub">Process rigoureux et validation directe</p>
            </div>
            <div class="metric-item">
              <strong class="metric-num">&lt; 1 <small>Seconde</small></strong>
              <span class="metric-label">Chargement ultra-rapide</span>
              <p class="metric-sub">Zéro lenteur sur les réseaux mobiles 3G/4G</p>
            </div>
            <div class="metric-item">
              <strong class="metric-num">1-Clic</strong>
              <span class="metric-label">Commandes WhatsApp</span>
              <p class="metric-sub">Vos visiteurs deviennent des clients sans friction</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section popy-calc-spotlight">
        <div class="wrap">
          <div class="calc-spotlight-box">
            <div class="calc-spotlight-left">
              <span class="eyebrow-cyan">ESTIMATEUR EN DIRECT</span>
              <h2>Estimez votre projet en 30 secondes chrono.</h2>
              <p>Fini les devis opaques et les attentes interminables. Choisissez votre formule (Vitrine Essentiel, Vitrine Pro + Admin, Espace Membre, SEO) : votre tarif exact en FCFA se calcule en temps réel avec synthèse complète pour WhatsApp.</p>
              <div class="calc-features-list">
                <span><svg class="check-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="20 6 9 17 4 12"/></svg> 100% transparent &amp; sans engagement</span>
                <span><svg class="check-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="20 6 9 17 4 12"/></svg> Calcul dynamique selon vos options (Vitrine, Admin, Espace Membre)</span>
                <span><svg class="check-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="20 6 9 17 4 12"/></svg> Synthèse complète prête à envoyer sur WhatsApp</span>
              </div>
              <div class="calc-cta-group">
                <a href="/tarifs/#estimateur" class="btn-popy-primary">
                  <span>Lancer l'Estimateur en direct</span> <span class="btn-arrow">↗</span>
                </a>
              </div>
            </div>
            <div class="calc-spotlight-right">
              <div class="calc-mini-preview">
                <div class="preview-header">
                  <span class="preview-dot red"></span>
                  <span class="preview-dot yellow"></span>
                  <span class="preview-dot green"></span>
                  <span class="preview-title">webafrica-bf.com/configurateur/</span>
                </div>
                <div class="preview-content">
                  <div class="preview-row">
                    <span>Formule choisie</span>
                    <strong>Pack Vitrine Essentiel</strong>
                  </div>
                  <div class="preview-row">
                    <span>Volume de pages</span>
                    <strong>3 à 5 pages incluses</strong>
                  </div>
                  <div class="preview-row">
                    <span>Espace Admin</span>
                    <strong>Optionnel (Pro dès 250k)</strong>
                  </div>
                  <div class="preview-row">
                    <span>Domaine + Hébergement</span>
                    <strong>Offerts la 1ʳᵉ année*</strong>
                  </div>
                  <div class="preview-total-box">
                    <span>MONTANT TOTAL ESTIMÉ</span>
                    <strong>119 000 <small>FCFA</small></strong>
                    <small class="preview-terms">50% commande · 50% livraison</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section demo-section" id="demos">
        <div class="wrap">
          <div class="sectionhead">
            <div>
              <span class="eyebrow-cyan">PORTFOLIO &amp; RÉALISATIONS</span>
              <h2>Nos projets réels &amp; démonstrations : projetez-vous tout de suite.</h2>
            </div>
            <p>Découvrez nos réalisations concrètes pour des entreprises au Burkina Faso ainsi que nos prototypes sectoriels : affichage smartphone ultra-fluide, outils sur mesure et conversion WhatsApp.</p>
          </div>
          ${gallery()}
          <div class="section-foot">
            ${link('demonstrations', 'Explorer toutes les démonstrations ↗', 'btn-popy-glass')}
            <p>Des prototypes complets adaptés aux réalités du marché sahélien.</p>
          </div>
        </div>
      </section>

      <section class="section expertise-v2" id="expertises">
        <div class="wrap">
          <div class="sectionhead">
            <div>
              <span class="eyebrow-cyan">NOS EXPERTISES DIGITALES</span>
              <h2>Tout pour donner de la force et du prestige à votre entreprise.</h2>
            </div>
            <p>Des outils modernes et percutants pour développer votre notoriété et déclencher des prises de contact concrètes.</p>
          </div>
          <div class="expertise-bento-grid">
            ${[
              ['01', 'Sites vitrines professionnels', 'Clairs, ultra-rapides sur smartphone et connectés directement à votre WhatsApp.', 'site-vitrine', 'site', `<svg class="bento-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`, 'Dès 119 000 FCFA'],
              ['02', 'Solutions Digitales sur mesure', 'Outils internes, calculateurs de devis, automatisations et capture de prospects.', 'solutions-digitales', 'solutions', `<svg class="bento-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`, 'Sur devis'],
              ['03', 'Référencement local Google', 'Des pages optimisées pour être trouvé facilement à Ouagadougou et au Burkina.', 'seo-local', 'seo', `<svg class="bento-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`, 'Audit dès 50 000 FCFA'],
              ['04', 'Boutiques & e-commerce', 'Catalogues interactifs, paniers d’achat et commandes directes reliées à WhatsApp.', 'site-e-commerce', 'ecommerce', `<svg class="bento-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`, 'Sur devis']
            ].map(([n, t, d, s, b, icon, price]) => `
              <article class="bento-card">
                <div class="bento-top">
                  <span class="bento-num">${n} / EXPERTISE</span>
                  <span class="bento-arrow">↗</span>
                </div>
                <div class="bento-icon-popy" aria-hidden="true">${icon}</div>
                <h3>${t}</h3>
                <p>${d}</p>
                <div class="bento-footer">
                  <span class="bento-price-tag">${price}</span>
                  ${link('services/' + s, 'Découvrir le service ↗', 'textlink')}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      ${section(homePricesOverview(), 'pricing-v2')}
      ${section(`<span class="eyebrow-cyan">MÉTHODE DE TRAVAIL</span><h2>Comment on avance ensemble, étape par étape.</h2>${steps()}`, 'process-v2')}
      ${section(`<h2>Questions fréquentes</h2>${faq(3)}`)}
      ${cta()}
    `;
  }

  // MISE À JOUR PROPRE DES PAGES DÉMONSTRATIONS (ZÉRO DUPLICATION AVEC RÉALISATIONS)
  for (const p of pages) {
    if (p.slug === 'demonstrations') {
      p.title = 'Nos réalisations & démonstrations | WEB AFRICA';
      p.body = head('Notre savoir-faire.<br>Vos prochaines idées.', 'Des réalisations concrètes et des concepts originaux pour montrer comment nous organisons les contenus, construisons une identité et préparons le contact.', 'Portfolio & Réalisations') +
        section(`<p class="demo-intro"><strong>Des réalisations et démonstrations conçues pour votre secteur.</strong> ZENITH VISION, ZIDOMA GLOBAL LOGISTICS et le concept Savana sont des modèles réels et fonctionnels adaptés aux entreprises du Burkina Faso. Chaque site est consultable en direct.</p><div class="filters" aria-label="Filtrer les démonstrations"><button aria-pressed="true" data-filter="all">Tout explorer</button><button aria-pressed="false" data-filter="zenith">Communication Visuelle</button><button aria-pressed="false" data-filter="zgl">Logistique &amp; B2B</button><button aria-pressed="false" data-filter="restaurant">Restaurant</button></div>${gallery()}`) +
        cta();
    } else if (p.slug.startsWith('demonstrations/')) {
      const type = p.slug.split('/')[1];
      const match = demos.find(d => d[0] === type);
      if (match) {
        const [, name, sector, desc, linkUrl, isExt] = match;
        p.title = `${name} | WEB AFRICA`;
        p.body = head(`${name}<br>${sector}.`, desc, 'Réalisation & Démonstration WEB AFRICA') +
          section(`<div class="demo-detail-art" data-tilt>${art(type)}</div><div class="split demo-detail"><article class="prose"><h2>L’intention</h2><p>${desc}</p><h2>Les choix graphiques</h2><p>${type === 'zenith' ? 'Kakémonos grande base 85x200, roll-up dos gris occultant et identités de marque adaptées aux événements d’entreprise.' : type === 'zgl' ? 'Codes industriels et multiservices B2B, valorisant les équipements certifiés, la maintenance et les engins lourds.' : 'Ambiance chaleureuse aux tons terre cuite et or, photographies de viandes braisées savoureuses et boutons WhatsApp directs pour éveiller l’appétit.'}</p><h2>Le parcours proposé</h2><ol><li>Découvrir l’expertise et les prestations phares de l’entreprise.</li><li>Consulter les réalisations et solutions techniques adaptées.</li><li>Prendre contact ou demander une cotation directement sur WhatsApp.</li></ol><h2>Ce que vous voyez ici</h2><p>${isExt ? 'Un projet réel et fonctionnel conçu pour l’entreprise, consultable directement en ligne.' : 'Un prototype sectoriel prêt à l’emploi pour vous projeter avant personnalisation.'}</p></article><aside class="aside"><h3>Une direction qui vous parle ?</h3><p>Adaptons une solution similaire à votre secteur d’activité et à vos objectifs.</p>${contact('Préparer mon brief', 'btn-popy-primary', '?offre=Pack%20Vitrine%20Essentiel')}<p><a class="btn-popy-glass" href="${linkUrl}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''}>${isExt ? 'Visiter le site en ligne ↗' : 'Visiter le site de démonstration ↗'}</a></p>${link('demonstrations', 'Toutes les démonstrations', 'textlink')}</aside></div>`) +
          cta();
      }
    }

    if (p.slug === 'creation-site-web-ouagadougou') {
      p.body = p.body.replace('<div class="split">', `<figure class="local-page-photo">${photo('architecture', 'Bâtiments du 2iE à Ouagadougou en 2010')}${caption('2iE, Ouagadougou · Audrey Kameni / SuSanA, 2010. Illustration, sans partenariat.')}</figure><div class="split">`);
    }
  }

  const privacy = pages.find(p => p.slug === 'confidentialite');
  if (privacy) {
    privacy.body = head('Votre confiance<br>commence par la clarté.', 'Quelles informations sont utilisées, quand et pourquoi.', 'Politique de confidentialité') +
      section(`<article class="prose"><h2>Responsable du traitement</h2><p>Le traitement des demandes est assuré par <strong>KOANDA ABDOUL SALAM</strong>, sous le nom commercial <strong>WEB AFRICA</strong> (Agence de création web &amp; solutions digitales).<br>Adresse professionnelle : quartier Garghin, Ouagadougou, Burkina Faso.<br>WhatsApp &amp; Téléphone : <a href="https://wa.me/22669291337">+226 69 29 13 37</a><br>Téléphone direct : <a href="tel:+22665414899">+226 65 41 48 99</a><br>E-mail : <a href="mailto:contact@webafrica-bf.com">contact@webafrica-bf.com</a>.</p><h2>Les informations demandées</h2><p>Les formulaires de contact et questionnaires de brief recueillent des coordonnées professionnelles, des détails de projet, un budget indicatif, un calendrier et d’éventuels liens vers vos contenus. Les champs marqués * sont utiles pour établir un devis précis. Ne transmettez jamais de mot de passe ni d’information bancaire sensible.</p><h2>Avant votre envoi</h2><p>Les réponses sont préparées uniquement dans votre navigateur. Le site ne dispose pas de base de données de prospection ni d’enregistrement automatique à votre insu. Vous validez vous-même l’envoi final dans WhatsApp ou par e-mail.</p><h2>Après votre envoi</h2><p>Les données reçues sont utilisées exclusivement pour étudier votre projet, élaborer votre proposition et échanger avec vous. Elles ne sont ni vendues ni cédées à des tiers.</p><h2>Hébergement et services tiers</h2><p>Le site est hébergé par <strong>Hostinger International Ltd.</strong> (61 Lordou Vironos Street, 6023 Larnaca, Chypre - www.hostinger.com) assurant les connexions sécurisées HTTPS. WhatsApp et votre messagerie appliquent leurs propres conditions d'utilisation. Les polices d'écriture et visuels sont servis localement.</p><h2>Conservation et droits</h2><p>Vous disposez d’un droit permanent d’accès, de rectification ou de suppression des informations transmises en écrivant à <a href="mailto:contact@webafrica-bf.com">contact@webafrica-bf.com</a> ou par WhatsApp.</p><h2>Cookies &amp; Respect de la vie privée</h2><p>Ce site n'utilise aucun cookie publicitaire ni traceur d'audience invasif. Les préférences de réduction des animations de votre appareil (<code>prefers-reduced-motion</code>) sont respectées automatiquement et nativement en silence.</p><h2>Autorité de référence</h2><p>Vous pouvez vous renseigner auprès de la <a href="https://cil.bf/" target="_blank" rel="noopener noreferrer">Commission de l’Informatique et des Libertés du Burkina Faso (CIL)</a>.</p><p class="note">Notice mise à jour en octobre 2026. Prestations de création de sites web et solutions digitales par Abdoul Salam Koanda.</p></article>`);
  }

  const credits = JSON.parse(fs.readFileSync('photo-credits.json', 'utf8'));
  const creditsPage = pages.find(p => p.slug === 'credits');
  if (creditsPage) {
    creditsPage.body = head('Des images réelles.<br>Des auteurs crédités.', 'Ces photographies documentent le contexte local. Aucun partenariat, témoignage ou statut de client n’est sous-entendu.', 'Crédits photographiques') +
      section(`<div class="credits-grid">${credits.map(c => `<article>${photo(c.id, c.title.replaceAll('"', '&quot;'))}<h2>${c.id === 'architecture' ? 'Architecture à Ouagadougou' : c.id === 'formation' ? 'Formation Wiki Loves Africa 2025' : c.id === 'weaving' ? 'Design &amp; création web · Ouagadougou' : 'Ouagadougou–Loumbila'}</h2><p>${c.id === 'architecture' ? 'Audrey Kameni / SuSanA Secretariat ; recadrage de Saga City' : c.author.replace(/<[^>]+>/g, '')} · <a href="${c.licenseUrl}" target="_blank" rel="noopener noreferrer">${c.license}</a></p><p>Version réduite, cadrage d’affichage selon l’écran. Aucun visage généré ou remplacé. Les adaptations éventuelles de la photographie restent sous la licence indiquée.</p><a class="textlink" href="${c.url}" target="_blank" rel="noopener noreferrer">Source et licence</a></article>`).join('')}</div><p class="note">Maquettes et formes en relief créées pour WEB AFRICA. Marques de démonstration fictives. Logo fourni par le propriétaire. Polices DM Sans et Manrope sous licence SIL Open Font License, hébergées localement.</p>`);
  }
}
