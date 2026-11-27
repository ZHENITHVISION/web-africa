/**
 * CONFIGURATEUR DE DEVIS - TEMPLATE HTML
 * Architecture tarifaire officielle WEB AFRICA :
 * - Étape 1 : Choix du Pack principal
 *   * Pack Vitrine Essentiel (119 000 FCFA, 3 à 5 pages, domaine .com + hébergement inclus la 1ʳᵉ année)
 *   * Pack Croissance PME (220 000 FCFA, jusqu'à 8 pages, 3 à 5 emails pro, fiche Google Maps, 1 vidéo pub IA, 1 mois de suivi offert)
 * - Étape 2 : Volume de pages
 * - Étape 3 : Suivi & Croissance (Aucun 0 F, Mensuel 20 000 FCFA/mois, Trimestriel 50 000 FCFA/trimestre)
 * - Étape 4 : Référencement SEO (Base inclus 0 FCFA ou Spécifique ciblé +15 000 FCFA)
 * - Étape 5 : Besoins spécifiques complémentaires (Sur devis)
 * - Étape 6 : Récapitulatif complet et SOMME TOTALE EN BAS
 */

export function getConfigurateurHtml(isSubSection = false) {
  const heroHtml = isSubSection ? '' : `
  <section class="config-hero-sober">
    <div class="config-container">
      <div class="breadcrumb">
        <a href="/">Accueil</a> <span aria-hidden="true"> / </span> Estimateur
      </div>
      <div class="eyebrow">WEB AFRICA · Ouagadougou, Burkina Faso</div>
      <h1>Estimez votre projet de site web en direct.</h1>
      <p class="lead">Choisissez votre pack et vos options. Votre devis se calcule automatiquement en temps réel et votre récapitulatif complet s'affiche juste en bas de la page.</p>
    </div>
  </section>`;

  return `
<div class="config-page ${isSubSection ? 'config-page-embedded' : ''}">
  ${heroHtml}

  <div class="config-container config-flow-container">
    <form id="configurator-form" class="config-vertical-flow" onsubmit="return false;">
      
      <!-- ÉTAPE 1 : CHOIX DU PACK PRINCIPAL -->
      <section class="config-block" id="block-site">
        <span class="config-step-number">Étape 1 · Votre formule principale</span>
        <h2>Choisissez votre pack de site web</h2>
        <p class="config-block-desc">Sélectionnez la formule adaptée aux objectifs de votre entreprise au Burkina Faso :</p>

        <div class="formula-rectangles-grid">
          <!-- Rectangle Pack Vitrine Essentiel -->
          <label class="formula-box selected" for="site-essentiel">
            <input type="radio" name="site_type" value="essentiel" id="site-essentiel" checked>
            <div class="formula-box-content">
              <span class="formula-box-tag">Prix d'entrée · 3 à 5 pages</span>
              <h3 class="formula-box-title">Pack Vitrine Essentiel</h3>
              <div class="formula-box-price">119 000 <span>FCFA</span></div>
              <p class="formula-box-detail">3 à 5 pages, domaine .com + hébergement inclus la 1ʳᵉ année, WhatsApp 1-clic, SEO local de base, livraison 3 à 7 jours (sans suivi mensuel inclus).</p>
            </div>
          </label>

          <!-- Rectangle Pack Croissance PME -->
          <label class="formula-box" for="site-croissance">
            <input type="radio" name="site_type" value="croissance" id="site-croissance">
            <div class="formula-box-content">
              <span class="formula-box-tag">Recommandé Entreprises · Jusqu'à 8 pages</span>
              <h3 class="formula-box-title">Pack Croissance PME</h3>
              <div class="formula-box-price">220 000 <span>FCFA</span></div>
              <p class="formula-box-detail">Jusqu'à 8 pages, 3 à 5 emails pro contact@entreprise.com, création/optimisation fiche Google Maps, 1 vidéo pub IA de lancement, 1 mois de suivi offert, livraison 5 à 10 jours.</p>
            </div>
          </label>
        </div>

        <!-- SÉLECTEUR DE PAGES POUR PACK VITRINE ESSENTIEL (3 à 5 incluses, puis +20 000 FCFA/page suppl.) -->
        <div class="pages-picker-wrap" id="pages-essentiel-substep">
          <div class="pages-picker-header">
            <div>
              <label class="pages-picker-title">Nombre de pages pour votre Pack Vitrine Essentiel :</label>
              <p class="pages-picker-subtitle">Le forfait comprend 3 à 5 pages incluses (Accueil, Services, Présentation, Contact...). Pages supplémentaires à +20 000 FCFA/page.</p>
            </div>
            <div class="pages-current-badge" id="badge-pages-essentiel">3 pages (Inclus dans 119 000 FCFA)</div>
          </div>

          <div class="pages-buttons-grid">
            <label class="page-btn-item selected" for="pe-3">
              <input type="radio" name="pages_essentiel" value="3" id="pe-3" checked>
              <span class="p-num">3 pages</span>
              <span class="p-sub">Inclus</span>
            </label>
            <label class="page-btn-item" for="pe-4">
              <input type="radio" name="pages_essentiel" value="4" id="pe-4">
              <span class="p-num">4 pages</span>
              <span class="p-sub">Inclus</span>
            </label>
            <label class="page-btn-item" for="pe-5">
              <input type="radio" name="pages_essentiel" value="5" id="pe-5">
              <span class="p-num">5 pages</span>
              <span class="p-sub">Inclus</span>
            </label>
            <label class="page-btn-item" for="pe-6">
              <input type="radio" name="pages_essentiel" value="6" id="pe-6">
              <span class="p-num">6 pages</span>
              <span class="p-sub">+20 000 F</span>
            </label>
            <label class="page-btn-item" for="pe-7">
              <input type="radio" name="pages_essentiel" value="7" id="pe-7">
              <span class="p-num">7 pages</span>
              <span class="p-sub">+40 000 F</span>
            </label>
            <label class="page-btn-item" for="pe-8">
              <input type="radio" name="pages_essentiel" value="8" id="pe-8">
              <span class="p-num">8 pages</span>
              <span class="p-sub">+60 000 F</span>
            </label>
          </div>
        </div>

        <!-- SÉLECTEUR DE PAGES POUR PACK CROISSANCE PME (5 à 8 pages incluses dans 220 000 FCFA) -->
        <div class="pages-picker-wrap" id="pages-croissance-substep" style="display:none;">
          <div class="pages-picker-header">
            <div>
              <label class="pages-picker-title">Nombre de pages pour votre Pack Croissance PME :</label>
              <p class="pages-picker-subtitle">Votre pack inclut jusqu'à 8 pages sur mesure dans le tarif de 220 000 FCFA (Accueil, Services, À propos, Réalisations, FAQ, Contact, etc.).</p>
            </div>
            <div class="pages-current-badge" id="badge-pages-croissance">8 pages incluses (220 000 FCFA)</div>
          </div>

          <div class="pages-buttons-grid">
            <label class="page-btn-item" for="pc-5">
              <input type="radio" name="pages_croissance" value="5" id="pc-5">
              <span class="p-num">5 pages</span>
              <span class="p-sub">Inclus</span>
            </label>
            <label class="page-btn-item" for="pc-6">
              <input type="radio" name="pages_croissance" value="6" id="pc-6">
              <span class="p-num">6 pages</span>
              <span class="p-sub">Inclus</span>
            </label>
            <label class="page-btn-item" for="pc-7">
              <input type="radio" name="pages_croissance" value="7" id="pc-7">
              <span class="p-num">7 pages</span>
              <span class="p-sub">Inclus</span>
            </label>
            <label class="page-btn-item selected" for="pc-8">
              <input type="radio" name="pages_croissance" value="8" id="pc-8" checked>
              <span class="p-num">8 pages</span>
              <span class="p-sub">Inclus</span>
            </label>
          </div>
        </div>
      </section>

      <!-- ÉTAPE 2 : SUIVI & CROISSANCE (MAINTENANCE & GOOGLE MAPS) -->
      <section class="config-block" id="block-suivi">
        <span class="config-step-number">Étape 2 · Tranquillité &amp; Accompagnement</span>
        <h2>Suivi &amp; Croissance (Maintenance &amp; Google Maps)</h2>
        <p class="config-block-desc">Gardez votre site à jour, sécurisé et optimisé sur Google Maps (1 mois de suivi offert est déjà inclus dans le Pack Croissance PME) :</p>

        <div class="options-list">
          <!-- Aucun suivi récurrent -->
          <label class="option-row selected" for="suivi-none">
            <input type="radio" name="suivi_plan" value="none" id="suivi-none" checked>
            <div class="option-body">
              <div class="option-head">
                <strong>Sans abonnement de suivi récurrent</strong>
                <span class="option-price-tag tag-inclus">0 FCFA</span>
              </div>
              <p>Livraison clé en main sans engagement mensuel (1 mois de suivi initial reste offert si vous choisissez le Pack Croissance PME).</p>
            </div>
          </label>

          <!-- Suivi & Croissance Mensuel : 20 000 FCFA / mois -->
          <label class="option-row" for="suivi-mensuel">
            <input type="radio" name="suivi_plan" value="mensuel" id="suivi-mensuel">
            <div class="option-body">
              <div class="option-head">
                <strong>Suivi &amp; Croissance Mensuel (+20 000 FCFA / mois)</strong>
                <span class="option-price-tag">+20 000 FCFA/mois</span>
              </div>
              <p>2 mises à jour par mois, sauvegardes et sécurité, optimisation continue de votre fiche Google Maps et support prioritaire WhatsApp.</p>
            </div>
          </label>

          <!-- Suivi & Croissance Trimestriel : 50 000 FCFA / trimestre -->
          <label class="option-row" for="suivi-trimestriel">
            <input type="radio" name="suivi_plan" value="trimestriel" id="suivi-trimestriel">
            <div class="option-body">
              <div class="option-head">
                <strong>Suivi &amp; Croissance Trimestriel (+50 000 FCFA / trimestre)</strong>
                <span class="option-price-tag">+50 000 FCFA/trim.</span>
              </div>
              <p>Le même accompagnement complet (2 mises à jour/mois, sauvegardes/sécurité, Google Maps, support prioritaire WhatsApp) avec tarif trimestriel avantageux.</p>
            </div>
          </label>
        </div>
      </section>

      <!-- ÉTAPE 3 : RÉFÉRENCEMENT NATUREL (SEO) -->
      <section class="config-block" id="block-seo">
        <span class="config-step-number">Étape 3 · Référencement Google (SEO)</span>
        <h2>Niveau de visibilité Google</h2>
        <p class="config-block-desc">Sélectionnez le niveau d'optimisation pour les recherches locales au Burkina Faso :</p>

        <div class="options-list">
          <label class="option-row selected" for="seo-base">
            <input type="radio" name="seo_level" value="base" id="seo-base" checked>
            <div class="option-body">
              <div class="option-head">
                <strong>SEO local de base inclus dans votre pack</strong>
                <span class="option-price-tag tag-inclus">Inclus (0 FCFA)</span>
              </div>
              <p>Titres, balises métadonnées, structure sémantique HTML5 et balisage Schema.org pour le référencement local à Ouagadougou et au Burkina Faso.</p>
            </div>
          </label>

          <label class="option-row" for="seo-cible">
            <input type="radio" name="seo_level" value="cible" id="seo-cible">
            <div class="option-body">
              <div class="option-head">
                <strong>SEO spécifique par cible (+15 000 FCFA)</strong>
                <span class="option-price-tag">+15 000 FCFA</span>
              </div>
              <p>Recherche sémantique approfondie, mots-clés de niche ciblés sur vos activités stratégiques et optimisation du maillage interne.</p>
            </div>
          </label>
        </div>
      </section>

      <!-- ÉTAPE 4 : BESOINS SPÉCIFIQUES COMPLÉMENTAIRES (SUR DEVIS) -->
      <section class="config-dark-box" id="block-custom">
        <span class="config-step-number" style="color:#38bdf8;">Étape 4 · Options complémentaires sur mesure</span>
        <h2>Besoins spécifiques (Sur devis)</h2>
        <p class="config-dark-desc">
          Ces éléments complémentaires sont étudiés selon votre besoin exact. <strong>Ils ne sont pas comptés dans le total automatique ci-dessous.</strong> Cochez ceux qui vous intéressent :
        </p>

        <div class="dark-options-grid">
          <div class="dark-option-card">
            <div class="dark-option-head">
              <strong>Vidéo publicitaire IA supplémentaire</strong>
              <span class="dark-badge-devis">Sur devis</span>
            </div>
            <p>Vidéo promotionnelle courte supplémentaire (1 vidéo est déjà incluse dans le Pack Croissance PME).</p>
            <label class="dark-option-check">
              <input type="checkbox" name="custom_interests" value="Vidéo publicitaire IA supplémentaire">
              <span>Mentionner dans mon devis</span>
            </label>
          </div>

          <div class="dark-option-card">
            <div class="dark-option-head">
              <strong>Catalogue de produits</strong>
              <span class="dark-badge-devis">Sur devis</span>
            </div>
            <p>Présentation structurée de vos articles avec photos, fiches détaillées, prix en FCFA et commande directe via WhatsApp.</p>
            <label class="dark-option-check">
              <input type="checkbox" name="custom_interests" value="Catalogue de produits">
              <span>Mentionner dans mon devis</span>
            </label>
          </div>

          <div class="dark-option-card">
            <div class="dark-option-head">
              <strong>Système de réservation</strong>
              <span class="dark-badge-devis">Sur devis</span>
            </div>
            <p>Prise de rendez-vous en ligne avec créneaux ou réservation de prestation directe.</p>
            <label class="dark-option-check">
              <input type="checkbox" name="custom_interests" value="Système de réservation">
              <span>Mentionner dans mon devis</span>
            </label>
          </div>

          <div class="dark-option-card">
            <div class="dark-option-head">
              <strong>Version bilingue (FR / EN)</strong>
              <span class="dark-badge-devis">Sur devis</span>
            </div>
            <p>Traduction et double navigation français / anglais pour vos partenaires internationaux.</p>
            <label class="dark-option-check">
              <input type="checkbox" name="custom_interests" value="Version bilingue (FR / EN)">
              <span>Mentionner dans mon devis</span>
            </label>
          </div>
        </div>
      </section>

      <!-- ÉTAPE 5 : RÉCAPITULATIF PROFORMA & SOMME TOTALE (JUSTE EN BAS) -->
      <section class="config-final-summary" id="final-summary-block">
        <div class="summary-top-header">
          <div>
            <span class="config-step-number" style="color:#047857;">Récapitulatif en direct</span>
            <h2>Détail de votre devis &amp; Somme Totale</h2>
            <p class="summary-top-desc">Voici la synthèse complète de votre configuration. Le montant total en FCFA se calcule en direct.</p>
          </div>
          <span class="summary-agency-tag">WEB AFRICA</span>
        </div>

        <div class="summary-proforma-table" id="proforma-lines">
          <!-- Rempli en direct par configurateur.js -->
        </div>

        <div class="summary-custom-notes" id="proforma-custom-notes" style="display:none;">
          <div class="summary-custom-head">
            <strong>Options complémentaires cochées (À chiffrer sur devis) :</strong>
          </div>
          <div class="summary-custom-tags" id="proforma-custom-list"></div>
        </div>

        <div class="summary-total-banner">
          <div class="total-banner-left">
            <span class="total-banner-label">Montant Total Estimé</span>
            <div class="total-banner-price" id="proforma-total-price">119 000 <small>FCFA</small></div>
            <div class="total-banner-terms">Conditions de règlement : <strong>50% à la commande · 50% à la livraison</strong> après validation.</div>
          </div>
          <div class="total-banner-right">
            <a class="btn-whatsapp-primary" id="btn-whatsapp" href="https://wa.me/22669291337" target="_blank" rel="noopener noreferrer">
              <span>Échanger avec WEB AFRICA sur WhatsApp</span>
              <span class="arrow-sym">→</span>
            </a>
            <button type="button" class="btn-copy-secondary" id="btn-copy">
              Copier les détails de ce devis
            </button>
            <p id="copy-status" class="summary-copy-msg" role="status"></p>
          </div>
        </div>

        <div class="summary-footer-signature">
          <div class="signature-person">
            <strong>WEB AFRICA · Agence web &amp; solutions digitales</strong>
            <span>Nom de domaine .com standard et hébergement inclus la 1ʳᵉ année (renouvellement année 2 à la charge du client)</span>
          </div>
          <div class="signature-contacts">
            <span>Téléphone &amp; WhatsApp : <strong>+226 69 29 13 37</strong> / <strong>+226 65 41 48 99</strong></span>
            <span>Quartier Garghin, Ouagadougou, Burkina Faso · Réponse sous 24h ouvrées.</span>
          </div>
        </div>
      </section>

    </form>
  </div>
</div>
`;
}
