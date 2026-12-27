/* ==========================================================
   main.js — fait fonctionner toutes les pages du site
   (normalement pas besoin de toucher ici : modifie js/data.js)
   ========================================================== */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const PAGE = document.body.dataset.page;

const nomPays = (() => {
  let dn; try { dn = new Intl.DisplayNames(['fr'], { type: 'region' }); } catch (e) {}
  return code => { try { return dn ? dn.of(code) : code; } catch (e) { return code; } };
})();
const dateFr = d => {
  if (!d) return '';
  const parts = d.split('-');
  const opts = parts.length === 2 ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' };
  try { return new Date(d + (parts.length === 2 ? '-01' : '') + 'T12:00').toLocaleDateString('fr-FR', opts); } catch (e) { return d; }
};
const joursEntre = (a, b) => (a && b) ? Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5) : null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ECH = typeof ECHANGES !== 'undefined' ? ECHANGES : [];
const TIMB = typeof TIMBRES !== 'undefined' ? TIMBRES : [];

/* --- tache d'aquarelle quand il n'y a pas encore de photo --- */
const PALETTES = [
  ['#c49a86', '#d9c2a5', '#e8d9c8'], ['#a8a493', '#c9b8a3', '#e3dbcd'], ['#b89a8f', '#d3bfae', '#ece1d4'],
  ['#c2a682', '#c49a86', '#ebe0cf'], ['#a3a891', '#bfa898', '#e1ddcf'], ['#c9ab9c', '#b3a08f', '#efe4d8']
];
const hash = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
function placeholder(label) {
  const [a, b, c] = PALETTES[hash(label) % PALETTES.length];
  return `<div class="ph" style="--a:${a};--b:${b};--c2:${c}"><em>${esc(label)}</em></div>`;
}
const imgOu = (src, label) => src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">` : placeholder(label);

/* ================= MENU (le même sur toutes les pages) ================= */
const MENU = [
  { href: 'index.html', label: 'Accueil', c: 'var(--ink)', pages: ['index'] },
  { href: 'postcrossing.html', label: 'Postcrossing', c: 'var(--rose)', pages: ['postcrossing', 'postcrossing-recues', 'postcrossing-envoyees'],
    sous: [
      { href: 'postcrossing-recues.html', label: 'Cartes reçues' },
      { href: 'postcrossing-envoyees.html', label: 'Cartes envoyées' },
      { href: 'postcrossing.html#carte', label: 'La carte du monde' }
    ] },
  { href: 'echange-direct.html', label: 'Échange direct', c: 'var(--sage)', pages: ['echange-direct', 'echange-recues', 'echange-envoyees'],
    sous: [
      { href: 'echange-recues.html', label: 'Cartes reçues' },
      { href: 'echange-envoyees.html', label: 'Cartes envoyées' }
    ] },
  { href: 'timbres.html', label: 'Timbres', c: 'var(--rose)', pages: ['timbres'] },
  { href: 'aquarelles.html', label: 'Aquarelles', c: 'var(--blue)', pages: ['aquarelles'] },
  { href: 'scrapbooking.html', label: 'Scrapbooking', c: 'var(--ochre)', pages: ['scrapbooking'] },
  { href: 'contact.html', label: 'Contact', c: 'var(--plum)', pages: ['contact'] }
];
function logoHtml() {
  const t = CONFIG.logo || CONFIG.prenom;
  const i = t.indexOf('.');
  return i > 0 ? `${esc(t.slice(0, i))}<span class="dot">.</span>${esc(t.slice(i + 1))}` : esc(t);
}
function renderHeader() {
  const h = $('#site-header'); if (!h) return;
  h.className = 'nav';
  h.innerHTML = `
    <div class="nav-top">
      <a href="index.html" class="nav-logo">${logoHtml()}</a>
    </div>
    <button class="burger" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav class="nav-links">
      ${MENU.map(m => `
        <div class="nav-item${m.sous ? ' has-sub' : ''}">
          <a href="${m.href}" style="--c:${m.c}" class="${m.pages.includes(PAGE) ? 'active' : ''}">${m.label}${m.sous ? '<small>▾</small>' : ''}</a>
          ${m.sous ? `<div class="sub"><div class="sub-inner">${m.sous.map(s => `<a href="${s.href}" class="${s.href === PAGE + '.html' ? 'current' : ''}">${s.label}</a>`).join('')}</div></div>` : ''}
        </div>`).join('')}
    </nav>`;
  h.querySelector('.burger').onclick = () => h.classList.toggle('open');
}
function renderFooter() {
  const f = $('#site-footer'); if (!f) return;
  f.className = 'footer';
  f.innerHTML = `<div class="footer-inner">
    <p class="footer-sign">${logoHtml()}</p>
    <div class="footer-links">${MENU.map(m => `<a href="${m.href}">${m.label}</a>`).join('')}</div>
    <p class="footer-bottom">${esc(CONFIG.titre)} · ${new Date().getFullYear()}</p></div>`;
}

/* ================= TEXTES DE CONFIG ================= */
const lienPostcrossing = pseudo => `https://www.postcrossing.com/user/${encodeURIComponent(pseudo)}`;
function remplirConfig() {
  $$('[data-cfg]').forEach(el => el.textContent = CONFIG[el.dataset.cfg] ?? '');
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  document.title = PAGE === 'index' ? `${CONFIG.prenom} — ${CONFIG.titre}` : `${document.title} — ${CONFIG.prenom}`;

  const box = $('#cp-links'); if (!box) return;
  const liens = [];
  const lien = (href, label, val, ext) => liens.push(`<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}><span>${label}</span><b>${esc(val)}</b></a>`);
  if (CONFIG.postcrossingPseudo) lien(lienPostcrossing(CONFIG.postcrossingPseudo), 'Postcrossing', CONFIG.postcrossingPseudo, true);
  if (CONFIG.email) lien(`mailto:${CONFIG.email}`, 'E-mail', CONFIG.email);
  if (CONFIG.instagram) lien(`https://instagram.com/${encodeURIComponent(CONFIG.instagram)}`, 'Instagram', '@' + CONFIG.instagram, true);
  lien('https://www.postcrossing.com', 'Découvrir', 'postcrossing.com', true);
  box.innerHTML = liens.join('');
}

/* ================= STATISTIQUES ================= */
function stats() {
  const tousPays = new Set([...CARTES.map(c => c.pays), ...ECH.map(e => e.pays)]);
  const valeurs = {
    cartes: CARTES.length + ECH.length,
    recues: CARTES.filter(c => c.type === 'recue').length,
    envoyees: CARTES.filter(c => c.type === 'envoyee').length,
    paysCartes: new Set(CARTES.map(c => c.pays)).size,
    pays: tousPays.size,
    echanges: ECH.length,
    exRecues: ECH.filter(e => e.type === 'recue').length,
    exEnvoyees: ECH.filter(e => e.type === 'envoyee').length,
    exPersonnes: new Set(ECH.map(e => e.personne)).size,
    timbres: TIMB.length,
    aqua: AQUARELLES.length
  };
  $$('[data-stat]').forEach(el => {
    if (el.classList.contains('digits')) {
      const n = String(valeurs[el.dataset.stat] ?? 0);
      el.innerHTML = [...n].map(d => `<img src="images/chiffres/${d}.webp" alt="${d}">`).join('');
      el.setAttribute('aria-label', n);
      return;
    }
    const n = valeurs[el.dataset.stat] ?? 0, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ================= CARTES : on met Postcrossing et Échanges au même format ================= */
function fichePostcrossing(c) {
  const recue = c.type === 'recue';
  const jours = joursEntre(c.envoyeLe, c.recuLe);
  return {
    cle: c.id, pays: c.pays, recto: c.recto, verso: c.verso,
    date: recue ? c.recuLe : c.envoyeLe,
    etiquette: recue ? 'Reçue de' : 'Envoyée à',
    titre: nomPays(c.pays),
    coin: /^[A-Z]{2}-\d+$/.test(c.id) ? c.id : '',
    ligne: `${c.membre ? `${recue ? 'de' : 'pour'} <b>${esc(c.membre)}</b>` : ''}${c.membre && jours !== null ? ' · ' : ''}${jours !== null ? `${jours} jour${jours > 1 ? 's' : ''} de voyage` : ''}`,
    recherche: [c.id, c.membre, c.pays, nomPays(c.pays), c.message].join(' '),
    info: `
      <p class="kicker">${recue ? 'Reçue de' : 'Envoyée à'}</p>
      <h3>${esc(c.membre || nomPays(c.pays))}</h3>
      ${c.membre ? `<p class="lb-place">${esc(nomPays(c.pays))}</p>` : '<p class="lb-place"></p>'}
      <dl class="lb-facts">
        ${/^[A-Z]{2}-\d+$/.test(c.id) ? `<div><dt>N° de carte</dt><dd>${esc(c.id)}</dd></div>` : ''}
        ${c.envoyeLe ? `<div><dt>Envoyée le</dt><dd>${dateFr(c.envoyeLe)}</dd></div>` : ''}
        <div><dt>Reçue le</dt><dd>${dateFr(c.recuLe)}</dd></div>
        ${jours !== null ? `<div><dt>Voyage</dt><dd>${jours} jour${jours > 1 ? 's' : ''}</dd></div>` : ''}
      </dl>
      ${c.message ? `<h4>Le message</h4><p class="lb-quote">${esc(c.message)}</p>` : ''}
      ${c.aPropos ? `<h4>À propos de ${esc(c.membre)}</h4><p>${esc(c.aPropos)}</p>` : ''}
      ${c.membre ? `<a class="link-arrow light" href="${lienPostcrossing(c.membre)}" target="_blank" rel="noopener">Voir son profil Postcrossing →</a>` : ''}`
  };
}
function ficheEchange(e) {
  const recue = e.type === 'recue';
  const lieu = [e.ville, nomPays(e.pays)].filter(Boolean).join(', ');
  return {
    cle: 'ex-' + ECH.indexOf(e), pays: e.pays, recto: e.recto, verso: e.verso, date: e.date,
    etiquette: recue ? 'Reçue de' : 'Envoyée à',
    titre: e.personne,
    coin: lieu,
    ligne: esc(e.description),
    recherche: [e.personne, e.ville, e.pays, nomPays(e.pays), e.description, e.aPropos].join(' '),
    info: `
      <p class="kicker">${recue ? 'Reçue de' : 'Envoyée à'}</p>
      <h3>${esc(e.personne)}</h3>
      <p class="lb-place">${esc(lieu)}</p>
      ${e.aPropos ? `<h4>Qui est-ce&nbsp;?</h4><p>${esc(e.aPropos)}</p>` : ''}
      ${e.description ? `<h4>La carte</h4><p class="lb-quote">${esc(e.description)}</p>` : ''}
      <dl class="lb-facts"><div><dt>${recue ? 'Reçue le' : 'Envoyée le'}</dt><dd>${dateFr(e.date)}</dd></div></dl>
      ${e.lien ? `<a class="link-arrow light" href="${esc(e.lien)}" target="_blank" rel="noopener">Voir son profil →</a>` : ''}`
  };
}

function renderCartes() {
  const g = $('#cards-grid'); if (!g) return;
  const source = g.dataset.source || 'postcrossing', type = g.dataset.type, limite = +g.dataset.limit || 0;
  const q = ($('#search')?.value || '').trim().toLowerCase();
  const tri = $('#sort')?.value || 'recent';
  let liste = source === 'echange'
    ? ECH.filter(e => e.type === type).map(ficheEchange)
    : CARTES.filter(c => c.type === type).map(fichePostcrossing);
  if (q) liste = liste.filter(f => f.recherche.toLowerCase().includes(q));
  liste.sort((a, b) => tri === 'ancien' ? (a.date || '').localeCompare(b.date || '')
    : tri === 'pays' ? nomPays(a.pays).localeCompare(nomPays(b.pays), 'fr')
    : (b.date || '').localeCompare(a.date || ''));
  if (limite) liste = liste.slice(0, limite);
  const cpt = $('#count');
  if (cpt) cpt.textContent = `${liste.length} carte${liste.length > 1 ? 's' : ''}`;

  g.innerHTML = liste.map((f, i) => `
    <article class="pcard" data-cle="${esc(f.cle)}" style="animation-delay:${Math.min(i, 12) * 60}ms">
      <div class="pic">${imgOu(f.recto, f.titre)}
        <div class="postmark">${esc(f.pays)}<br>${(f.date || '').slice(0, 4)}</div>
      </div>
      <div class="meta">
        <span class="label">${f.etiquette}</span>
        <span class="country">${esc(f.titre)}</span>
        <span class="pid">${esc(f.coin)}</span>
        <p class="msg">${f.ligne}</p>
        <span class="date">${dateFr(f.date)}</span>
      </div>
    </article>`).join('') || `<p class="empty">${q ? 'Aucune carte ne correspond.' : 'Aucune carte pour l\'instant.'}</p>`;

  g.querySelectorAll('.pcard').forEach(el => el.onclick = () => {
    const f = liste.find(x => x.cle === el.dataset.cle);
    const verso = f.verso ? `<img src="${esc(f.verso)}" alt="verso">` : placeholder('Verso');
    ouvrirLightbox(imgOu(f.recto, f.titre), verso, '', f.info);
  });
}
$('#search')?.addEventListener('input', renderCartes);
$('#sort')?.addEventListener('change', renderCartes);

/* ================= CARTE DU MONDE ================= */
let carte = null, sourceCarte = 'tout';
function elementsCarte() {
  const l = [];
  if (sourceCarte !== 'echange') CARTES.forEach(c => l.push({ pays: c.pays, type: c.type, src: 'pc' }));
  if (sourceCarte !== 'postcrossing') ECH.forEach(e => l.push({ pays: e.pays, type: e.type, src: 'ex' }));
  return l;
}
function valeursCarte() {
  const v = {};
  elementsCarte().forEach(({ pays, type }) => {
    const k = type === 'recue' ? 'recu' : 'envoye';
    v[pays] = !v[pays] ? k : (v[pays] === k ? k : 'deux');
  });
  return v;
}
function detailPays(code) {
  const l = elementsCarte().filter(x => x.pays === code);
  const r = l.filter(x => x.type === 'recue').length, e = l.length - r;
  const b = [];
  if (r) b.push(`${r} reçue${r > 1 ? 's' : ''}`);
  if (e) b.push(`${e} envoyée${e > 1 ? 's' : ''}`);
  return b.length ? b.join(' · ') : 'rien pour l\'instant';
}
function dessinerCarte() {
  const el = $('#world-map'); if (!el) return;
  if (typeof jsVectorMap === 'undefined') { el.innerHTML = '<p class="empty">La carte n\'a pas pu se charger.</p>'; return; }
  if (carte) { try { carte.destroy(); } catch (e) {} el.innerHTML = ''; }
  const css = getComputedStyle(document.documentElement), col = n => css.getPropertyValue(n).trim();
  carte = new jsVectorMap({
    selector: '#world-map', map: 'world', zoomButtons: true, zoomOnScroll: false, backgroundColor: 'transparent',
    regionStyle: { initial: { fill: '#e4dccd', stroke: '#f6f1e7', strokeWidth: 0.7, fillOpacity: 1 }, hover: { fillOpacity: 0.75, cursor: 'pointer' } },
    series: { regions: [{ attribute: 'fill', scale: { recu: col('--map-recu'), envoye: col('--map-envoye'), deux: col('--map-deux') }, values: valeursCarte() }] },
    onRegionTooltipShow(event, tooltip, code) { tooltip.text(`${nomPays(code)} — ${detailPays(code)}`); },
    onRegionClick(event, code) { $('#map-caption').textContent = `${nomPays(code)} : ${detailPays(code)}`; }
  });
}
$$('#map-filter button').forEach(b => b.onclick = () => {
  $$('#map-filter button').forEach(x => x.classList.toggle('active', x === b));
  sourceCarte = b.dataset.src;
  dessinerCarte();
});

/* ================= ACCUEIL : collage des dernières cartes ================= */
function renderCollage() {
  const el = $('#hero-collage'); if (!el) return;
  const photos = [
    ...CARTES.filter(c => c.recto).map(c => ({ src: c.recto, d: c.recuLe || c.envoyeLe, label: nomPays(c.pays), href: c.type === 'recue' ? 'postcrossing-recues.html' : 'postcrossing-envoyees.html' })),
    ...ECH.filter(e => e.recto).map(e => ({ src: e.recto, d: e.date, label: e.personne, href: e.type === 'recue' ? 'echange-recues.html' : 'echange-envoyees.html' }))
  ].sort((a, b) => (b.d || '').localeCompare(a.d || '')).slice(0, 8);
  const POS = [
    { x: 11, y: 30, r: -6, w: 17, z: 2 }, { x: 89, y: 30, r: 6, w: 17, z: 2 },
    { x: 28, y: 74, r: 4, w: 16, z: 3 }, { x: 72, y: 74, r: -4, w: 16, z: 3 },
    { x: 29, y: 24, r: 5, w: 14, z: 1 }, { x: 71, y: 24, r: -5, w: 14, z: 1 },
    { x: 10, y: 78, r: 6, w: 15, z: 2 }, { x: 90, y: 78, r: -6, w: 15, z: 2 }
  ];
  const style = (i) => `--x:${POS[i].x}%;--y:${POS[i].y}%;--r:${POS[i].r}deg;--w:${POS[i].w}%;z-index:${POS[i].z};animation-delay:${i * 120}ms`;
  if (!photos.length) {
    el.innerHTML = ['Bonjour', 'Hello', 'Hallo'].map((t, i) => `<div class="cc" style="${style(i)}">${placeholder(t)}</div>`).join('');
    return;
  }
  el.innerHTML = photos.map((p, i) => `
    <a class="cc" href="${p.href}" title="${esc(p.label)}" style="${style(i)}">
      <img src="${esc(p.src)}" alt="${esc(p.label)}">
    </a>`).join('');
}

function renderLatest() {
  const g = $('#latest-tiles'); if (!g) return;
  const items = [];
  CARTES.filter(c => c.recto).forEach(c => items.push({
    d: c.type === 'recue' ? c.recuLe : c.envoyeLe, src: c.recto, kind: 'carte',
    k: c.type === 'recue' ? 'Carte reçue' : 'Carte envoyée', t: nomPays(c.pays),
    href: c.type === 'recue' ? 'postcrossing-recues.html' : 'postcrossing-envoyees.html' }));
  ECH.filter(e => e.recto).forEach(e => items.push({
    d: e.date, src: e.recto, kind: 'carte', k: 'Échange direct', t: e.personne,
    href: e.type === 'recue' ? 'echange-recues.html' : 'echange-envoyees.html' }));
  TIMB.filter(t => t.image && t.ajoute).forEach(t => items.push({
    d: t.ajoute, src: t.image, kind: 'timbre', k: `Timbre ${numero(TIMB.indexOf(t))}`, t: t.theme || nomPays(t.pays),
    href: 'timbres.html' }));
  AQUARELLES.filter(x => x.image).forEach(x => items.push({
    d: x.ajoute || x.date, src: x.image, kind: 'oeuvre', k: 'Aquarelle', t: x.titre, href: 'aquarelles.html' }));
  SCRAPBOOKING.filter(x => x.image && x.ajoute).forEach(x => items.push({
    d: x.ajoute, src: x.image, kind: 'oeuvre', k: 'Scrapbooking', t: x.titre, href: 'scrapbooking.html' }));

  // au plus 4 éléments du même genre, pour garder un joli mélange
  const parGenre = {};
  const l = items.sort((a, b) => (b.d || '').localeCompare(a.d || ''))
    .filter(it => (parGenre[it.k.split(' ')[0]] = (parGenre[it.k.split(' ')[0]] || 0) + 1) <= 4)
    .slice(0, 8);
  g.innerHTML = l.map((it, i) => `
    <a class="tile ${it.kind === 'timbre' ? 'is-stamp' : ''}" href="${it.href}" style="animation-delay:${i * 70}ms">
      <div class="tile-bg"><div class="tile-card"><img src="${esc(it.src)}" alt="${esc(it.t)}" loading="lazy"></div></div>
      <span class="tile-kind">${esc(it.k)}</span>
      <b>${esc(it.t)}</b><span>${dateFr(it.d)}</span>
    </a>`).join('') || '<p class="empty">Rien de nouveau pour l\'instant.</p>';
}

/* ================= TIMBRES (rangés par catégorie, numérotés) ================= */
const numero = i => 'N° ' + String(i + 1).padStart(3, '0');
function renderTimbres() {
  const g = $('#stamps-grid'); if (!g) return;
  const cats = [...new Set(TIMB.map(t => t.categorie || 'Divers'))];
  const sel = $('#stamp-country');
  if (sel && sel.options.length === 1) {
    sel.options[0].textContent = 'Toutes les catégories';
    cats.forEach(c => sel.insertAdjacentHTML('beforeend', `<option value="${esc(c)}">${esc(c)}</option>`));
  }
  const f = sel?.value || '';
  const nbPays = new Set(TIMB.map(t => t.pays)).size;
  const cpt = $('#stamp-count');
  const n = TIMB.filter(t => !f || (t.categorie || 'Divers') === f).length;
  if (cpt) cpt.textContent = `${n} timbre${n > 1 ? 's' : ''} · ${nbPays} pays`;

  const carte = (t) => {
    const i = TIMB.indexOf(t);
    const pic = t.image
      ? `<div class="stamp-real"><img src="${esc(t.image)}" alt="${esc(t.theme || '')}" loading="lazy"></div>`
      : `<div class="stamp-frame"><div class="pic">${placeholder(t.theme || nomPays(t.pays))}</div></div>`;
    return `
    <div class="stamp" data-i="${i}" style="animation-delay:${Math.min(i, 16) * 40}ms">
      <span class="stamp-num">${numero(i)}</span>
      ${pic}
      <div class="info"><b>${esc(nomPays(t.pays))}${t.valeur ? ' · ' + esc(t.valeur) : ''}${t.annee ? ' · ' + esc(t.annee) : ''}</b><span>${esc(t.theme || '')}</span></div>
    </div>`;
  };
  g.innerHTML = cats.filter(c => !f || c === f).map(c => {
    const l = TIMB.filter(t => (t.categorie || 'Divers') === c);
    return `<section class="stamp-group">
      <h2 class="stamp-cat"><span>${esc(c)}</span><small>${l.length} timbre${l.length > 1 ? 's' : ''}</small></h2>
      <div class="stamps-row">${l.map(carte).join('')}</div>
    </section>`;
  }).join('') || '<p class="empty">Ma collection arrive bientôt ici.</p>';

  g.querySelectorAll('.stamp').forEach(el => el.onclick = () => {
    const i = +el.dataset.i, t = TIMB[i];
    const img = t.image ? `<img src="${esc(t.image)}" alt="" class="lb-stamp">` : placeholder(t.theme || nomPays(t.pays));
    ouvrirLightbox(img, null, `${numero(i)} — ${esc(t.theme || nomPays(t.pays))}<small>${esc(t.categorie || '')} · ${esc(nomPays(t.pays))}${t.valeur ? ' · ' + esc(t.valeur) : ''}${t.annee ? ' · ' + esc(t.annee) : ''}</small>`);
  });
}
$('#stamp-country')?.addEventListener('change', renderTimbres);

/* ================= SCRAPBOOKING ================= */
function renderScrap() {
  const g = $('#scrap-grid'); if (!g) return;
  g.innerHTML = SCRAPBOOKING.map((s, i) => `
    <figure class="polaroid" data-i="${i}">
      <div class="pic">${imgOu(s.image, s.titre)}</div>
      <figcaption><b>${esc(s.titre)}</b><small>${esc(s.description)}</small></figcaption>
    </figure>`).join('') || '<p class="empty">Bientôt des pages ici.</p>';
  g.querySelectorAll('.polaroid').forEach(el => el.onclick = () => {
    const s = SCRAPBOOKING[el.dataset.i];
    ouvrirLightbox(imgOu(s.image, s.titre), null, `${esc(s.titre)}<small>${esc(s.description)}</small>`);
  });
}

/* ================= AQUARELLES ================= */
function renderAquarelles() {
  const g = $('#aqua-grid'); if (!g) return;
  g.innerHTML = AQUARELLES.map((a, i) => `
    <div class="aqua" data-i="${i}" style="animation-delay:${i * 60}ms">
      <div class="frame"><div class="pic">${imgOu(a.image, a.titre)}</div></div>
      <div class="cartel"><h3>${esc(a.titre)}</h3><span class="when">${dateFr(a.date)}</span><p>${esc(a.description)}</p></div>
    </div>`).join('') || '<p class="empty">Bientôt mes aquarelles ici.</p>';
  g.querySelectorAll('.aqua').forEach(el => el.onclick = () => {
    const a = AQUARELLES[el.dataset.i];
    ouvrirLightbox(imgOu(a.image, a.titre), null, `${esc(a.titre)}<small>${esc(a.description)} — ${dateFr(a.date)}</small>`);
  });
}

/* ================= LIGHTBOX (photo en grand + fiche de la personne) ================= */
function ouvrirLightbox(recto, verso, legende, info) {
  $('#lb-front').innerHTML = recto;
  $('#lb-back').innerHTML = verso || '';
  $('#lb-back').hidden = !verso;
  $('#lb-turn').hidden = !verso;
  $('#lb-flip').classList.remove('flipped');
  $('#lb-caption').innerHTML = legende || '';
  $('#lb-caption').hidden = !legende;
  $('#lb-info').innerHTML = info || '';
  $('#lb-info').hidden = !info;
  $('.lb-content').classList.toggle('with-info', !!info);
  $('#lightbox').hidden = false;
  document.body.style.overflow = 'hidden';
}
function fermerLightbox() { $('#lightbox').hidden = true; document.body.style.overflow = ''; }
$('#lb-turn').onclick = e => { e.stopPropagation(); $('#lb-flip').classList.toggle('flipped'); };
$('.lb-close').onclick = fermerLightbox;
$('#lightbox').onclick = e => { if (e.target.id === 'lightbox') fermerLightbox(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerLightbox(); });

/* ================= FRANÇAIS / ENGLISH (profil) ================= */
$$('.lang-switch button').forEach(b => b.onclick = () => {
  $$('.lang-switch button').forEach(x => x.classList.toggle('active', x === b));
  $$('.lang-block').forEach(bl => bl.hidden = bl.dataset.lang !== b.dataset.lang);
});

/* ================= GO ! ================= */
renderHeader();
renderFooter();
remplirConfig();
stats();
renderCollage();
renderLatest();
renderTimbres();
renderScrap();
renderCartes();
renderAquarelles();
dessinerCarte();
