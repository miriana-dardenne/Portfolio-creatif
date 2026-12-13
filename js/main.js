/* ==========================================================
   ✿ main.js — fait fonctionner toutes les pages du site
   (normalement pas besoin de toucher ici : modifie js/data.js)
   ========================================================== */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const PAGE = document.body.dataset.page;

const nomPays = (() => {
  let dn; try { dn = new Intl.DisplayNames(['fr'], { type: 'region' }); } catch (e) {}
  return code => { try { return dn ? dn.of(code) : code; } catch (e) { return code; } };
})();
const drapeau = code => code && code.length === 2
  ? String.fromCodePoint(...[...code.toUpperCase()].map(c => 127397 + c.charCodeAt(0))) : '🏳';
const dateFr = d => {
  if (!d) return '';
  const parts = d.split('-');
  const opts = parts.length === 2 ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' };
  try { return new Date(d + (parts.length === 2 ? '-01' : '') + 'T12:00').toLocaleDateString('fr-FR', opts); } catch (e) { return d; }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* --- image de remplacement colorée quand il n'y a pas encore de photo --- */
const PALETTES = [['#ff5fa2', '#ff9233'], ['#3fb8f0', '#2ec58c'], ['#9b5de5', '#ff5fa2'], ['#ffd23f', '#ff9233'], ['#2ec58c', '#ffd23f'], ['#3fb8f0', '#9b5de5']];
const hash = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
function placeholder(label, emoji) {
  const [a, b] = PALETTES[hash(label) % PALETTES.length];
  return `<div class="ph" style="background:linear-gradient(135deg,${a},${b})"><div><span>${emoji}</span><em>${esc(label)}</em></div></div>`;
}
const imgOu = (src, label, emoji) => src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">` : placeholder(label, emoji);

/* ================= MENU (le même sur toutes les pages) ================= */
const MENU = [
  { href: 'index.html', label: 'Accueil', c: 'var(--yellow)', pages: ['index'] },
  { href: 'postcrossing.html', label: 'Postcrossing', c: 'var(--orange)', pages: ['postcrossing', 'postcrossing-recues', 'postcrossing-envoyees'],
    sous: [
      { href: 'postcrossing-recues.html', label: '📬 Cartes reçues' },
      { href: 'postcrossing-envoyees.html', label: '📮 Cartes envoyées' }
    ] },
  { href: 'timbres.html', label: 'Timbres', c: 'var(--mint)', pages: ['timbres'] },
  { href: 'aquarelles.html', label: 'Aquarelles', c: 'var(--sky)', pages: ['aquarelles'] },
  { href: 'scrapbooking.html', label: 'Scrapbooking', c: 'var(--pink)', pages: ['scrapbooking'] },
  { href: 'contact.html', label: 'Contact', c: 'var(--lilac)', pages: ['contact'] }
];
function renderHeader() {
  const h = $('#site-header');
  if (!h) return;
  h.className = 'nav';
  h.innerHTML = `
    <a href="index.html" class="nav-logo"><span>✉</span> ${esc(CONFIG.prenom)}</a>
    <button class="burger" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav class="nav-links">
      ${MENU.map(m => `
        <div class="nav-item${m.sous ? ' has-sub' : ''}">
          <a href="${m.href}" style="--c:${m.c}" class="${m.pages.includes(PAGE) ? 'active' : ''}">${m.label}${m.sous ? ' <small>▾</small>' : ''}</a>
          ${m.sous ? `<div class="sub">${m.sous.map(s => `<a href="${s.href}" class="${s.href === PAGE + '.html' ? 'current' : ''}">${s.label}</a>`).join('')}</div>` : ''}
        </div>`).join('')}
    </nav>`;
  h.querySelector('.burger').onclick = () => h.classList.toggle('open');
}
function renderFooter() {
  const f = $('#site-footer');
  if (!f) return;
  f.className = 'footer';
  f.innerHTML = `
    <div class="footer-links">${MENU.map(m => `<a href="${m.href}">${m.label}</a>`).join('')}</div>
    <p class="hand">fait avec ♡, des timbres et beaucoup de couleurs · ${new Date().getFullYear()}</p>`;
}

/* ================= TEXTES DE CONFIG ================= */
function remplirConfig() {
  $$('[data-cfg]').forEach(el => el.textContent = CONFIG[el.dataset.cfg] ?? '');
  const titrePage = document.title.replace(' ✿', '');
  document.title = PAGE === 'index' ? `${CONFIG.prenom} · ${CONFIG.titre} ✿` : `${titrePage} · ${CONFIG.prenom} ✿`;

  const box = $('#cp-links');
  if (!box) return;
  const liens = [];
  if (CONFIG.postcrossingPseudo) liens.push(`<a href="https://www.postcrossing.com/user/${encodeURIComponent(CONFIG.postcrossingPseudo)}" target="_blank" rel="noopener"><span class="ico" style="background:var(--orange)">✉</span>Mon profil Postcrossing · ${esc(CONFIG.postcrossingPseudo)}</a>`);
  if (CONFIG.email) liens.push(`<a href="mailto:${esc(CONFIG.email)}"><span class="ico" style="background:var(--pink)">@</span>${esc(CONFIG.email)}</a>`);
  if (CONFIG.instagram) liens.push(`<a href="https://instagram.com/${encodeURIComponent(CONFIG.instagram)}" target="_blank" rel="noopener"><span class="ico" style="background:var(--lilac)">◎</span>@${esc(CONFIG.instagram)}</a>`);
  liens.push(`<a href="https://www.postcrossing.com" target="_blank" rel="noopener"><span class="ico" style="background:var(--sky)">🌍</span>Découvrir Postcrossing</a>`);
  box.innerHTML = liens.join('');
}

/* ================= STATISTIQUES ================= */
function stats() {
  const paysCartes = new Set(CARTES.map(c => c.pays));
  const valeurs = {
    cartes: CARTES.length,
    recues: CARTES.filter(c => c.type === 'recue').length,
    envoyees: CARTES.filter(c => c.type === 'envoyee').length,
    paysCartes: paysCartes.size,
    pays: new Set([...paysCartes, ...TIMBRES.map(t => t.pays)]).size,
    timbres: TIMBRES.length,
    aqua: AQUARELLES.length
  };
  $$('[data-stat]').forEach(el => {
    const n = valeurs[el.dataset.stat] ?? 0, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ================= SCRAPBOOKING ================= */
function renderScrap() {
  const g = $('#scrap-grid'); if (!g) return;
  g.innerHTML = SCRAPBOOKING.map((s, i) => `
    <figure class="polaroid" data-i="${i}">
      <div class="pic">${imgOu(s.image, s.titre, '✂️')}</div>
      <figcaption><b>${esc(s.titre)}</b><small>${esc(s.description)}</small></figcaption>
    </figure>`).join('') || '<p class="empty">bientôt des pages ici ✂️</p>';
  g.querySelectorAll('.polaroid').forEach(el => el.onclick = () => {
    const s = SCRAPBOOKING[el.dataset.i];
    ouvrirLightbox(imgOu(s.image, s.titre, '✂️'), null, `${esc(s.titre)}<small>${esc(s.description)}</small>`);
  });
}

/* ================= CARTES POSTCROSSING ================= */
function renderCartes() {
  const g = $('#cards-grid'); if (!g) return;
  const type = g.dataset.type, limite = +g.dataset.limit || 0;
  const q = ($('#search')?.value || '').trim().toLowerCase();
  const tri = $('#sort')?.value || 'recent';
  let liste = CARTES.filter(c => c.type === type);
  if (q) liste = liste.filter(c => [c.id, c.pays, nomPays(c.pays), c.message].join(' ').toLowerCase().includes(q));
  liste.sort((a, b) => tri === 'ancien' ? (a.date || '').localeCompare(b.date || '')
    : tri === 'pays' ? nomPays(a.pays).localeCompare(nomPays(b.pays), 'fr')
    : (b.date || '').localeCompare(a.date || ''));
  if (limite) liste = liste.slice(0, limite);
  const verbe = type === 'recue' ? 'de :' : 'pour :';

  g.innerHTML = liste.map((c, i) => `
    <article class="pcard" data-id="${esc(c.id)}" style="animation-delay:${i * 60}ms">
      <div class="airmail"></div>
      <div class="pic">${imgOu(c.recto, nomPays(c.pays), drapeau(c.pays))}
        <div class="postmark">${esc(c.pays)}<br>${(c.date || '').slice(0, 4)}</div>
      </div>
      <div class="meta">
        <span class="pid">${esc(c.id)}</span>
        <span class="flag">${drapeau(c.pays)}</span>
        <span class="country">${verbe} ${esc(nomPays(c.pays))}</span>
        <p class="msg">${esc(c.message)}</p>
        <span class="date">${dateFr(c.date)}</span>
      </div>
    </article>`).join('') || `<p class="empty">${q ? 'aucune carte ne correspond 🔎' : 'aucune carte pour l\'instant ✉'}</p>`;

  g.querySelectorAll('.pcard').forEach(el => el.onclick = () => {
    const c = CARTES.find(x => x.id === el.dataset.id);
    const verso = c.verso ? `<img src="${esc(c.verso)}" alt="verso">` : placeholder('verso · ' + c.id, '✍️');
    ouvrirLightbox(imgOu(c.recto, nomPays(c.pays), drapeau(c.pays)), verso,
      `${drapeau(c.pays)} ${esc(c.id)} · ${verbe} ${esc(nomPays(c.pays))}<small>${esc(c.message)} — ${dateFr(c.date)}</small>`);
  });
}
$('#search')?.addEventListener('input', renderCartes);
$('#sort')?.addEventListener('change', renderCartes);

/* ================= TIMBRES ================= */
let filtrePays = new URLSearchParams(location.search).get('pays');
function renderTimbres() {
  const g = $('#stamps-grid'); if (!g) return;
  const liste = filtrePays ? TIMBRES.filter(t => t.pays === filtrePays) : TIMBRES;
  $('#stamps-filter-info').hidden = !filtrePays;
  if (filtrePays) $('#stamps-filter-label').textContent = `${drapeau(filtrePays)} ${nomPays(filtrePays)} · ${liste.length} timbre${liste.length > 1 ? 's' : ''}`;
  g.innerHTML = liste.map((t, i) => `
    <div class="stamp" data-i="${TIMBRES.indexOf(t)}" style="animation-delay:${i * 50}ms">
      <div class="stamp-inner">
        <div class="pic">${imgOu(t.image, t.theme, drapeau(t.pays))}</div>
        <div class="info"><b>${esc(nomPays(t.pays))}</b><span>${esc(t.theme)} · ${esc(t.annee)}</span></div>
      </div>
    </div>`).join('') || `<p class="empty">pas encore de timbre de ${esc(nomPays(filtrePays))}… un jour peut-être ✨</p>`;
  g.querySelectorAll('.stamp').forEach(el => el.onclick = () => {
    const t = TIMBRES[el.dataset.i];
    ouvrirLightbox(imgOu(t.image, t.theme, drapeau(t.pays)), null, `${drapeau(t.pays)} ${esc(nomPays(t.pays))} · ${esc(t.annee)}<small>${esc(t.theme)}</small>`);
  });
}
$('#stamps-filter-clear')?.addEventListener('click', () => { filtrePays = null; renderTimbres(); });

/* ================= CARTE DU MONDE ================= */
let carte = null, sourceCarte = 'tout';
function valeursCarte() {
  const recu = new Set(), envoye = new Set();
  if (sourceCarte !== 'cartes') TIMBRES.forEach(t => recu.add(t.pays));
  if (sourceCarte !== 'timbres') CARTES.forEach(c => (c.type === 'recue' ? recu : envoye).add(c.pays));
  const v = {};
  recu.forEach(p => v[p] = 'recu');
  envoye.forEach(p => v[p] = v[p] ? 'deux' : 'envoye');
  return v;
}
function detailPays(code) {
  const t = TIMBRES.filter(x => x.pays === code).length;
  const r = CARTES.filter(x => x.pays === code && x.type === 'recue').length;
  const e = CARTES.filter(x => x.pays === code && x.type === 'envoyee').length;
  const b = [];
  if (t) b.push(`${t} timbre${t > 1 ? 's' : ''}`);
  if (r) b.push(`${r} carte${r > 1 ? 's' : ''} reçue${r > 1 ? 's' : ''}`);
  if (e) b.push(`${e} carte${e > 1 ? 's' : ''} envoyée${e > 1 ? 's' : ''}`);
  return b.length ? b.join(' · ') : 'rien encore… 💭';
}
function dessinerCarte() {
  const el = $('#world-map'); if (!el) return;
  if (typeof jsVectorMap === 'undefined') { el.innerHTML = '<p class="empty">la carte n\'a pas pu se charger</p>'; return; }
  if (carte) { try { carte.destroy(); } catch (e) {} el.innerHTML = ''; }
  const css = getComputedStyle(document.documentElement), col = n => css.getPropertyValue(n).trim();
  carte = new jsVectorMap({
    selector: '#world-map', map: 'world', zoomButtons: true, zoomOnScroll: false, backgroundColor: 'transparent',
    regionStyle: { initial: { fill: '#ece4f3', stroke: '#ffffff', strokeWidth: 0.6, fillOpacity: 1 }, hover: { fillOpacity: 0.75, cursor: 'pointer' } },
    series: { regions: [{ attribute: 'fill', scale: { recu: col('--pink'), envoye: col('--sky'), deux: col('--lilac') }, values: valeursCarte() }] },
    onRegionTooltipShow(event, tooltip, code) { tooltip.text(`${drapeau(code)} ${nomPays(code)} — ${detailPays(code)}`); },
    onRegionClick(event, code) {
      filtrePays = code;
      $('#map-caption').textContent = `${drapeau(code)} ${nomPays(code)} : ${detailPays(code)}`;
      renderTimbres();
      $('#stamps-filter-info').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}
$$('#map-filter button').forEach(b => b.onclick = () => {
  $$('#map-filter button').forEach(x => x.classList.toggle('active', x === b));
  sourceCarte = b.dataset.src;
  dessinerCarte();
});

/* ================= AQUARELLES ================= */
function renderAquarelles() {
  const g = $('#aqua-grid'); if (!g) return;
  g.innerHTML = AQUARELLES.map((a, i) => `
    <div class="aqua" data-i="${i}" style="animation-delay:${i * 60}ms">
      <div class="frame"><div class="pic">${imgOu(a.image, a.titre, '🎨')}</div></div>
      <h3>${esc(a.titre)}</h3>
      <p>${esc(a.description)} · ${dateFr(a.date)}</p>
    </div>`).join('') || '<p class="empty">bientôt mes aquarelles ici 🎨</p>';
  g.querySelectorAll('.aqua').forEach(el => el.onclick = () => {
    const a = AQUARELLES[el.dataset.i];
    ouvrirLightbox(imgOu(a.image, a.titre, '🎨'), null, `${esc(a.titre)}<small>${esc(a.description)} — ${dateFr(a.date)}</small>`);
  });
}

/* ================= LIGHTBOX (photo en grand) ================= */
function ouvrirLightbox(recto, verso, legende) {
  $('#lb-front').innerHTML = recto;
  $('#lb-back').innerHTML = verso || '';
  $('#lb-back').hidden = !verso;
  $('#lb-turn').hidden = !verso;
  $('#lb-flip').classList.remove('flipped');
  $('#lb-caption').innerHTML = legende;
  $('#lightbox').hidden = false;
  document.body.style.overflow = 'hidden';
}
function fermerLightbox() { $('#lightbox').hidden = true; document.body.style.overflow = ''; }
$('#lb-turn').onclick = e => { e.stopPropagation(); $('#lb-flip').classList.toggle('flipped'); };
$('.lb-close').onclick = fermerLightbox;
$('#lightbox').onclick = e => { if (e.target.id === 'lightbox') fermerLightbox(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerLightbox(); });

/* ================= GO ! ================= */
renderHeader();
renderFooter();
remplirConfig();
stats();
renderScrap();
renderCartes();
renderTimbres();
renderAquarelles();
dessinerCarte();
