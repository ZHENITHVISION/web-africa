/**
 * CONFIGURATEUR DE DEVIS - WEB AFRICA
 * Calculateur exact en temps réel · Approche humaine & transparente
 * Contact WhatsApp officiel WEB AFRICA : +226 69 29 13 37
 */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '22669291337';

  const form = document.getElementById('configurator-form');
  if (!form) return;

  // Sélecteurs Formule Principale
  const siteRadios = form.querySelectorAll('input[name="site_type"]');
  const pagesEssentielSubstep = document.getElementById('pages-essentiel-substep');
  const pagesEssentielRadios = form.querySelectorAll('input[name="pages_essentiel"]');
  const badgePagesEssentiel = document.getElementById('badge-pages-essentiel');

  const pagesCroissanceSubstep = document.getElementById('pages-croissance-substep');
  const pagesCroissanceRadios = form.querySelectorAll('input[name="pages_croissance"]');
  const badgePagesCroissance = document.getElementById('badge-pages-croissance');

  // Sélecteurs Suivi & Croissance
  const suiviRadios = form.querySelectorAll('input[name="suivi_plan"]');

  // Sélecteurs SEO
  const seoRadios = form.querySelectorAll('input[name="seo_level"]');

  // Sélecteurs Besoins Spécifiques (Sur devis)
  const customChecks = form.querySelectorAll('input[name="custom_interests"]');

  // DOM Récapitulatif Final en bas
  const proformaLines = document.getElementById('proforma-lines');
  const proformaTotalPrice = document.getElementById('proforma-total-price');
  const proformaCustomNotes = document.getElementById('proforma-custom-notes');
  const proformaCustomList = document.getElementById('proforma-custom-list');
  const btnWhatsapp = document.getElementById('btn-whatsapp');
  const btnCopy = document.getElementById('btn-copy');
  const copyStatus = document.getElementById('copy-status');

  function initFromURL() {
    const params = new URLSearchParams(window.location.search);
    const site = params.get('site');
    if (site && ['essentiel', 'croissance'].includes(site)) {
      const r = form.querySelector(`input[name="site_type"][value="${site}"]`);
      if (r) r.checked = true;
    }

    const pe = params.get('pe');
    if (pe) {
      const r = form.querySelector(`input[name="pages_essentiel"][value="${pe}"]`);
      if (r) r.checked = true;
    }

    const pc = params.get('pc');
    if (pc) {
      const r = form.querySelector(`input[name="pages_croissance"][value="${pc}"]`);
      if (r) r.checked = true;
    }

    const suivi = params.get('suivi');
    if (suivi && ['none', 'mensuel', 'trimestriel'].includes(suivi)) {
      const r = form.querySelector(`input[name="suivi_plan"][value="${suivi}"]`);
      if (r) r.checked = true;
    }

    const seo = params.get('seo');
    if (seo && ['base', 'cible'].includes(seo)) {
      const r = form.querySelector(`input[name="seo_level"][value="${seo}"]`);
      if (r) r.checked = true;
    }

    const custom = params.get('custom');
    if (custom) {
      const items = custom.split(';');
      customChecks.forEach(cb => {
        if (items.includes(cb.value)) cb.checked = true;
      });
    }
  }

  function syncURL(site, pagesNum, suivi, seo, customItems) {
    const params = new URLSearchParams();
    if (site) params.set('site', site);
    if (site === 'essentiel' && pagesNum && pagesNum !== '3') params.set('pe', pagesNum);
    if (site === 'croissance' && pagesNum && pagesNum !== '8') params.set('pc', pagesNum);
    if (suivi && suivi !== 'none') params.set('suivi', suivi);
    if (seo && seo !== 'base') params.set('seo', seo);
    if (customItems.length > 0) params.set('custom', customItems.join(';'));

    const query = params.toString() ? '?' + params.toString() : window.location.pathname;
    window.history.replaceState({}, '', query);
  }

  function formatFCFA(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA';
  }

  function recalculate() {
    // 1. Choix de la formule principale
    const siteInput = form.querySelector('input[name="site_type"]:checked');
    const site = siteInput ? siteInput.value : 'essentiel';

    // 2. Nombre de pages et calcul formule
    let pagesNum = '3';
    let baseFormulaCost = 119000;
    let extraPages = 0;
    let extraPagesCost = 0;
    let formulaTotal = 119000;

    if (site === 'essentiel') {
      const peInput = form.querySelector('input[name="pages_essentiel"]:checked');
      pagesNum = peInput ? peInput.value : '3';
      const p = parseInt(pagesNum, 10) || 3;
      baseFormulaCost = 119000;
      if (p > 5) {
        extraPages = p - 5;
        extraPagesCost = extraPages * 20000;
      }
      formulaTotal = baseFormulaCost + extraPagesCost;
    } else {
      const pcInput = form.querySelector('input[name="pages_croissance"]:checked');
      pagesNum = pcInput ? pcInput.value : '8';
      baseFormulaCost = 220000;
      formulaTotal = 220000;
    }

    // 3. Suivi & Croissance
    const suiviInput = form.querySelector('input[name="suivi_plan"]:checked');
    const suivi = suiviInput ? suiviInput.value : 'none';
    let suiviCost = 0;
    if (suivi === 'mensuel') suiviCost = 20000;
    else if (suivi === 'trimestriel') suiviCost = 50000;

    // 4. Référencement SEO
    const seoInput = form.querySelector('input[name="seo_level"]:checked');
    const seo = seoInput ? seoInput.value : 'base';
    const seoCost = seo === 'cible' ? 15000 : 0;

    // 5. Options sur devis
    const customItems = [];
    customChecks.forEach(cb => {
      if (cb.checked) customItems.push(cb.value);
    });

    // Mise à jour visuelle des sélections de formule
    document.querySelectorAll('.formula-box').forEach(box => {
      const r = box.querySelector('input[name="site_type"]');
      if (r && r.checked) box.classList.add('selected');
      else box.classList.remove('selected');
    });

    // Basculement entre sélecteur Essentiel et sélecteur Croissance PME
    if (site === 'essentiel') {
      if (pagesEssentielSubstep) pagesEssentielSubstep.style.display = 'block';
      if (pagesCroissanceSubstep) pagesCroissanceSubstep.style.display = 'none';

      const p = parseInt(pagesNum, 10) || 3;
      if (badgePagesEssentiel) {
        if (p <= 5) {
          badgePagesEssentiel.textContent = `${p} pages (Inclus dans 119 000 FCFA)`;
        } else {
          badgePagesEssentiel.textContent = `${p} pages (Total formule : ${formatFCFA(formulaTotal)})`;
        }
      }
      document.querySelectorAll('#pages-essentiel-substep .page-btn-item').forEach(item => {
        const r = item.querySelector('input[name="pages_essentiel"]');
        if (r && r.checked) item.classList.add('selected');
        else item.classList.remove('selected');
      });
    } else {
      if (pagesEssentielSubstep) pagesEssentielSubstep.style.display = 'none';
      if (pagesCroissanceSubstep) pagesCroissanceSubstep.style.display = 'block';

      const p = parseInt(pagesNum, 10) || 8;
      if (badgePagesCroissance) {
        badgePagesCroissance.textContent = `${p} pages incluses (220 000 FCFA)`;
      }
      document.querySelectorAll('#pages-croissance-substep .page-btn-item').forEach(item => {
        const r = item.querySelector('input[name="pages_croissance"]');
        if (r && r.checked) item.classList.add('selected');
        else item.classList.remove('selected');
      });
    }

    // Mise à jour visuelle des lignes d'options
    document.querySelectorAll('.option-row').forEach(row => {
      const r = row.querySelector('input[type="radio"]');
      if (r && r.checked) row.classList.add('selected');
      else row.classList.remove('selected');
    });

    // Total net
    const total = formulaTotal + suiviCost + seoCost;

    renderProforma({
      site,
      pagesNum,
      extraPages,
      extraPagesCost,
      formulaTotal,
      suivi,
      suiviCost,
      seo,
      seoCost,
      total,
      customItems
    });

    syncURL(site, pagesNum, suivi, seo, customItems);
  }

  function renderProforma(state) {
    if (!proformaLines) return;

    let linesHtml = '';

    // Ligne 1 : Formule de site
    if (state.site === 'essentiel') {
      const p = parseInt(state.pagesNum, 10) || 3;
      const extraText = p > 5
        ? ` (${state.extraPages} page${state.extraPages > 1 ? 's' : ''} suppl. à +20 000 F/page)`
        : ' (3 à 5 pages incluses)';
      linesHtml += `
        <div class="summary-row">
          <div class="summary-row-left">
            <strong>Pack Vitrine Essentiel (${state.pagesNum} pages)</strong>
            <p>Domaine .com + hébergement inclus la 1ʳᵉ année${extraText} · WhatsApp 1-clic · Livraison 3 à 7 jours</p>
          </div>
          <div class="summary-row-right">${formatFCFA(state.formulaTotal)}</div>
        </div>
      `;
    } else {
      linesHtml += `
        <div class="summary-row">
          <div class="summary-row-left">
            <strong>Pack Croissance PME (${state.pagesNum} pages)</strong>
            <p>3 à 5 emails pro · Fiche Google Maps · 1 vidéo pub IA · 1 mois de suivi offert · Domaine &amp; hébergement inclus la 1ʳᵉ année</p>
          </div>
          <div class="summary-row-right">${formatFCFA(state.formulaTotal)}</div>
        </div>
      `;
    }

    // Ligne 2 : Suivi & Croissance
    if (state.suivi === 'mensuel') {
      linesHtml += `
        <div class="summary-row">
          <div class="summary-row-left">
            <strong>Suivi &amp; Croissance Mensuel</strong>
            <p>2 mises à jour/mois, sauvegardes/sécurité, optimisation continue Google Maps, support prioritaire WhatsApp</p>
          </div>
          <div class="summary-row-right">+20 000 FCFA / mois</div>
        </div>
      `;
    } else if (state.suivi === 'trimestriel') {
      linesHtml += `
        <div class="summary-row">
          <div class="summary-row-left">
            <strong>Suivi &amp; Croissance Trimestriel</strong>
            <p>2 mises à jour/mois, sauvegardes/sécurité, optimisation continue Google Maps, support prioritaire WhatsApp (forfait 3 mois)</p>
          </div>
          <div class="summary-row-right">+50 000 FCFA / trimestre</div>
        </div>
      `;
    } else {
      linesHtml += `
        <div class="summary-row">
          <div class="summary-row-left">
            <strong>Suivi &amp; Croissance</strong>
            <p>${state.site === 'croissance' ? '1 mois de suivi initial offert avec le Pack Croissance PME (sans engagement ensuite)' : 'Sans suivi mensuel inclus'}</p>
          </div>
          <div class="summary-row-right free">0 FCFA</div>
        </div>
      `;
    }

    // Ligne 3 : Référencement naturel
    if (state.seo === 'cible') {
      linesHtml += `
        <div class="summary-row">
          <div class="summary-row-left">
            <strong>SEO spécifique par cible</strong>
            <p>Mots-clés de niche ciblés et optimisation sémantique approfondie pour accélérer la découverte locale</p>
          </div>
          <div class="summary-row-right">+15 000 FCFA</div>
        </div>
      `;
    } else {
      linesHtml += `
        <div class="summary-row">
          <div class="summary-row-left">
            <strong>Référencement local de base</strong>
            <p>Titres, balises métadonnées et structure sémantique inclus dans votre pack</p>
          </div>
          <div class="summary-row-right free">Inclus (0 FCFA)</div>
        </div>
      `;
    }

    proformaLines.innerHTML = linesHtml;

    if (state.customItems.length > 0) {
      proformaCustomNotes.style.display = 'block';
      proformaCustomList.innerHTML = state.customItems
        .map(item => `<span class="summary-custom-pill">${item} (Sur devis)</span>`)
        .join('');
    } else {
      proformaCustomNotes.style.display = 'none';
      proformaCustomList.innerHTML = '';
    }

    // Affichage du grand montant total en bas avec pulsation subtile B2B (150ms scale 1.03)
    const formattedTotal = state.total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    if (proformaTotalPrice) {
      proformaTotalPrice.innerHTML = `${formattedTotal} <small>FCFA</small>`;
      proformaTotalPrice.classList.remove('price-pulse');
      void proformaTotalPrice.offsetWidth;
      proformaTotalPrice.classList.add('price-pulse');
    }

    const siteLabel = state.site === 'essentiel'
      ? `Pack Vitrine Essentiel (${state.pagesNum} pages)`
      : `Pack Croissance PME (${state.pagesNum} pages, emails pro, Google Maps, 1 vidéo pub IA, 1 mois suivi offert)`;

    let suiviLabel = state.site === 'croissance' ? '1 mois offert inclus (sans abonnement)' : 'Sans suivi mensuel';
    if (state.suivi === 'mensuel') suiviLabel = 'Suivi & Croissance Mensuel (+20 000 FCFA/mois)';
    else if (state.suivi === 'trimestriel') suiviLabel = 'Suivi & Croissance Trimestriel (+50 000 FCFA/trimestre)';

    const seoLabel = state.seo === 'cible'
      ? 'SEO spécifique par cible (+15 000 FCFA)'
      : 'SEO local de base (Inclus 0 FCFA)';

    const customText = state.customItems.length > 0
      ? `\n- Options complémentaires (Sur devis) : ${state.customItems.join(', ')}`
      : '';

    const waText = `Bonjour WEB AFRICA,

Je viens d'estimer mon devis sur votre configurateur en direct :

- Formule choisie : ${siteLabel} [${formatFCFA(state.formulaTotal)}]
- Suivi & Croissance : ${suiviLabel}
- Référencement Google : ${seoLabel}${customText}

Montant Total Estimé : ${formatFCFA(state.total)}
(Modalités : 50% à la commande · 50% à la livraison · Domaine .com et hébergement inclus la 1ʳᵉ année)

Je souhaite échanger avec vous pour concrétiser ce projet.`;

    if (btnWhatsapp) {
      btnWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    }

    if (btnCopy) {
      btnCopy.onclick = async function () {
        try {
          await navigator.clipboard.writeText(waText);
          if (copyStatus) {
            copyStatus.textContent = 'Détails du devis copiés dans le presse-papier.';
            setTimeout(() => { copyStatus.textContent = ''; }, 3500);
          }
        } catch (e) {
          if (copyStatus) {
            copyStatus.textContent = 'Sélectionnez le texte pour le copier manuellement.';
          }
        }
      };
    }
  }

  form.addEventListener('change', recalculate);
  form.addEventListener('input', recalculate);

  document.querySelectorAll('.formula-box').forEach(box => {
    box.style.cursor = 'pointer';
    box.addEventListener('click', () => {
      const radio = box.querySelector('input[name="site_type"]');
      if (radio && !radio.checked) {
        radio.checked = true;
        recalculate();
      }
    });
  });

  document.querySelectorAll('.page-btn-item').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const radio = item.querySelector('input[type="radio"]');
      if (radio && !radio.checked) {
        radio.checked = true;
        recalculate();
      }
    });
  });

  document.querySelectorAll('.option-row').forEach(row => {
    row.style.cursor = 'pointer';
    row.addEventListener('click', () => {
      const radio = row.querySelector('input[type="radio"]');
      if (radio && !radio.checked) {
        radio.checked = true;
        recalculate();
      }
    });
  });

  initFromURL();
  recalculate();
})();
