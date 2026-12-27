/* ==========================================================
   explorer.js — l'explorateur Postcrossing
   onglets reçues / envoyées · carte du monde · régions (Allemagne, USA)
   vue images ou liste · tableau triable · récapitulatif par pays
   ========================================================== */
(function () {
  const root = $('#explorer');
  if (!root) return;

  /* ---------- régions : noms français + correspondance ---------- */
  const NOMS_FR = {
    DE: { bw: 'Bade-Wurtemberg', by: 'Bavière', be: 'Berlin', bb: 'Brandebourg', hb: 'Brême', hh: 'Hambourg', he: 'Hesse',
      ni: 'Basse-Saxe', mv: 'Mecklembourg-Poméranie', nw: 'Rhénanie-du-Nord-Westphalie', rp: 'Rhénanie-Palatinat',
      sl: 'Sarre', sn: 'Saxe', st: 'Saxe-Anhalt', sh: 'Schleswig-Holstein', th: 'Thuringe' }
  };
  const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const RM = window.REGION_MAPS || {};
  function nomRegion(pays, id) {
    const loc = RM[pays]?.locations.find(l => l.id === id);
    return (NOMS_FR[pays] && NOMS_FR[pays][id]) || (loc ? loc.name : id);
  }
  function idRegion(pays, texte) {
    if (!RM[pays] || !texte) return null;
    const n = norm(texte);
    const loc = RM[pays].locations.find(l => norm(l.id) === n || norm(l.name) === n || norm(NOMS_FR[pays]?.[l.id]) === n);
    return loc ? loc.id : null;
  }

  /* ---------- numérotation : N° dans l'ordre d'arrivée / d'envoi ---------- */
  const num = {};
  ['recue', 'envoyee'].forEach(t => {
    CARTES.filter(c => c.type === t)
      .sort((a, b) => ((t === 'recue' ? a.recuLe : a.envoyeLe) || '9999').localeCompare((t === 'recue' ? b.recuLe : b.envoyeLe) || '9999'))
      .forEach((c, i) => num[c.id] = i + 1);
  });

  /* ---------- état ---------- */
  const st = { tab: root.dataset.tab || 'tout', pays: null, region: null, vue: 'images', q: '', tri: 'recent', col: 'date', dir: -1 };
  try { st.vue = localStorage.getItem('pc-vue') || 'images'; } catch (e) {}
  const p = new URLSearchParams(location.search);
  if (p.get('pays')) st.pays = p.get('pays').toUpperCase();

  const parOnglet = () => CARTES.filter(c => st.tab === 'tout' || c.type === st.tab);
  const dateDe = c => c.type === 'recue' ? c.recuLe : c.envoyeLe;

  function filtrees() {
    let l = parOnglet();
    if (st.pays) l = l.filter(c => c.pays === st.pays);
    if (st.region) l = l.filter(c => idRegion(c.pays, c.region) === st.region || norm(c.region) === norm(st.region));
    if (st.q) {
      const q = norm(st.q);
      l = l.filter(c => norm([c.id, c.membre, c.pays, nomPays(c.pays), c.region, c.theme, c.message].join(' ')).includes(q));
    }
    return l;
  }

  /* ---------- statistiques ---------- */
  function stats() {
    const l = st.pays ? parOnglet().filter(c => c.pays === st.pays) : parOnglet();
    $('#ex-n-cartes').textContent = l.length;
    $('#ex-n-pays').textContent = new Set(l.map(c => c.pays)).size;
    $('#ex-n-regions').textContent = new Set(l.filter(c => c.region).map(c => c.pays + '|' + norm(c.region))).size;
  }

  /* ---------- fil d'ariane ---------- */
  function crumbs() {
    const b = [`<button data-go="monde" class="${!st.pays ? 'on' : ''}">Monde</button>`];
    if (st.pays) b.push(`<span>›</span><button data-go="pays" class="${!st.region ? 'on' : ''}">${esc(nomPays(st.pays))}</button>`);
    if (st.region) b.push(`<span>›</span><button class="on">${esc(RM[st.pays] ? nomRegion(st.pays, st.region) : st.region)}</button>`);
    $('#ex-crumbs').innerHTML = b.join(' ');
    $('#ex-crumbs').querySelectorAll('button[data-go]').forEach(x => x.onclick = () => {
      if (x.dataset.go === 'monde') { st.pays = null; st.region = null; }
      else st.region = null;
      tout();
    });
  }

  /* ---------- compte par pays (pour la carte et le tableau) ---------- */
  function comptes(liste) {
    const m = {};
    liste.forEach(c => {
      m[c.pays] = m[c.pays] || { r: 0, e: 0 };
      c.type === 'recue' ? m[c.pays].r++ : m[c.pays].e++;
    });
    return m;
  }
  const couleur = o => o.r && o.e ? 'deux' : (o.r ? 'recu' : 'envoye');
  const texteCompte = o => {
    if (!o) return 'aucune carte';
    const b = [];
    if (o.r) b.push(`${o.r} reçue${o.r > 1 ? 's' : ''}`);
    if (o.e) b.push(`${o.e} envoyée${o.e > 1 ? 's' : ''}`);
    return b.join(' · ');
  };

  /* ---------- carte du monde ---------- */
  let carteMonde = null;
  function monde() {
    const el = $('#ex-world');
    const zone = $('#region-zone');
    const avecRegions = st.pays && RM[st.pays];
    el.hidden = !!avecRegions;
    zone.hidden = !avecRegions;
    if (avecRegions) { regions(); return; }
    if (typeof jsVectorMap === 'undefined') { el.innerHTML = '<p class="empty">La carte n\'a pas pu se charger.</p>'; return; }
    if (carteMonde) { try { carteMonde.destroy(); } catch (e) {} el.innerHTML = ''; }
    const m = comptes(parOnglet());
    const vals = {};
    Object.entries(m).forEach(([k, o]) => vals[k] = couleur(o));
    const css = getComputedStyle(document.documentElement), col = n => css.getPropertyValue(n).trim();
    carteMonde = new jsVectorMap({
      selector: '#ex-world', map: 'world', zoomButtons: true, zoomOnScroll: false, backgroundColor: 'transparent',
      regionsSelectable: false,
      selectedRegions: st.pays ? [st.pays] : [],
      regionStyle: {
        initial: { fill: '#e2d8c8', stroke: '#f4efe6', strokeWidth: 0.7, fillOpacity: 1 },
        hover: { fillOpacity: 0.75, cursor: 'pointer' },
        selected: { stroke: col('--kelp'), strokeWidth: 1.6 }
      },
      series: { regions: [{ attribute: 'fill', scale: { recu: col('--map-recu'), envoye: col('--map-envoye'), deux: col('--map-deux') }, values: vals }] },
      onRegionTooltipShow(e, tip, code) { tip.text(`${nomPays(code)} — ${texteCompte(m[code])}`); },
      onRegionClick(e, code) {
        if (!m[code]) { $('#ex-caption').textContent = `${nomPays(code)} : aucune carte pour l'instant`; return; }
        st.pays = code; st.region = null; tout();
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ---------- carte des régions (Allemagne, USA…) ---------- */
  function regions() {
    const zone = $('#region-zone');
    const def = RM[st.pays];
    const liste = parOnglet().filter(c => c.pays === st.pays);
    const parReg = {};
    liste.forEach(c => {
      const id = idRegion(c.pays, c.region); if (!id) return;
      parReg[id] = parReg[id] || { r: 0, e: 0 };
      c.type === 'recue' ? parReg[id].r++ : parReg[id].e++;
    });
    const sansRegion = liste.filter(c => !idRegion(c.pays, c.region)).length;
    const paths = def.locations.map(l => {
      const o = parReg[l.id];
      const cls = o ? 'has ' + couleur(o) : '';
      return `<path d="${l.path}" data-id="${l.id}" class="${cls}${st.region === l.id ? ' sel' : ''}"><title>${esc(nomRegion(st.pays, l.id))} — ${texteCompte(o)}</title></path>`;
    }).join('');
    const items = Object.entries(parReg).sort((a, b) => (b[1].r + b[1].e) - (a[1].r + a[1].e))
      .map(([id, o]) => `<li><button data-id="${id}" class="${st.region === id ? 'on' : ''}"><i class="dot ${couleur(o)}"></i>${esc(nomRegion(st.pays, id))}<small>${o.r + o.e}</small></button></li>`).join('');
    zone.innerHTML = `
      <div class="rz-map"><svg viewBox="${def.viewBox}" role="img" aria-label="Carte des régions">${paths}</svg></div>
      <div class="rz-side">
        <p class="kicker">${esc(nomPays(st.pays))}</p>
        <h3>${liste.length} carte${liste.length > 1 ? 's' : ''}</h3>
        <p class="rz-sub">${texteCompte(comptes(liste)[st.pays])}</p>
        <ul class="rz-list">${items || ''}</ul>
        ${sansRegion ? `<p class="rz-note">${sansRegion} carte${sansRegion > 1 ? 's' : ''} sans région indiquée</p>` : ''}
        <p class="rz-credit">${esc(def.credit)}</p>
      </div>`;
    const choisir = id => { st.region = st.region === id ? null : id; tout(); };
    zone.querySelectorAll('path').forEach(pth => pth.onclick = () => choisir(pth.dataset.id));
    zone.querySelectorAll('.rz-list button').forEach(b => b.onclick = () => choisir(b.dataset.id));
  }

  /* ---------- résultats : images ou liste ---------- */
  function resultats() {
    let l = filtrees();
    const out = $('#ex-results');
    $('#ex-count').textContent = `${l.length} carte${l.length > 1 ? 's' : ''}`;
    $$('.view-toggle button').forEach(b => b.classList.toggle('active', b.dataset.view === st.vue));

    if (st.vue === 'images') {
      l = [...l].sort((a, b) => st.tri === 'ancien' ? (dateDe(a) || '').localeCompare(dateDe(b) || '')
        : st.tri === 'pays' ? nomPays(a.pays).localeCompare(nomPays(b.pays), 'fr')
        : st.tri === 'theme' ? (a.theme || '~').localeCompare(b.theme || '~', 'fr')
        : (dateDe(b) || '').localeCompare(dateDe(a) || ''));
      out.innerHTML = `<div class="cards-grid">${l.map((c, i) => {
        const f = fichePostcrossing(c);
        return `<article class="pcard" data-id="${esc(c.id)}" style="animation-delay:${Math.min(i, 12) * 50}ms">
          <div class="pic">${imgOu(c.recto, f.titre)}<div class="postmark">${esc(c.pays)}<br>${(dateDe(c) || '').slice(0, 4)}</div></div>
          <div class="meta">
            <span class="label">${c.type === 'recue' ? 'Reçue' : 'Envoyée'} · N° ${String(num[c.id]).padStart(2, '0')}${c.theme ? ' · ' + esc(c.theme) : ''}</span>
            <span class="country">${esc(nomPays(c.pays))}${c.region ? `<em>, ${esc(c.region)}</em>` : ''}</span>
            <span class="pid">${esc(/^[A-Z]{2}-\d+$/.test(c.id) ? c.id : '')}</span>
            <p class="msg">${f.ligne}</p>
            <span class="date">${dateFr(dateDe(c))}</span>
          </div></article>`;
      }).join('') || '<p class="empty">Aucune carte ne correspond.</p>'}</div>`;
    } else {
      const val = (c, k) => ({
        n: num[c.id], type: c.type, pays: nomPays(c.pays), region: c.region || '', id: c.id,
        personne: c.membre || '', date: dateDe(c) || '', theme: c.theme || ''
      })[k];
      l = [...l].sort((a, b) => {
        const x = val(a, st.col), y = val(b, st.col);
        return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'fr')) * st.dir;
      });
      const cols = [['n', 'N°'], ...(st.tab === 'tout' ? [['type', '']] : []), ['pays', 'Pays'], ['region', 'Région'], ['id', 'Numéro'], ['personne', 'Personne'], ['date', 'Date'], ['theme', 'Thème']];
      out.innerHTML = `<div class="table-wrap"><table class="pc-table">
        <thead><tr>${cols.map(([k, t]) => `<th data-col="${k}" class="${st.col === k ? (st.dir > 0 ? 'asc' : 'desc') : ''}">${t}</th>`).join('')}</tr></thead>
        <tbody>${l.map(c => `<tr data-id="${esc(c.id)}">${cols.map(([k]) => {
          if (k === 'n') return `<td class="n">${String(num[c.id]).padStart(2, '0')}</td>`;
          if (k === 'type') return `<td><span class="tag ${c.type}">${c.type === 'recue' ? 'Reçue' : 'Envoyée'}</span></td>`;
          if (k === 'date') return `<td class="nowrap">${dateFr(dateDe(c))}</td>`;
          if (k === 'id') return `<td class="mono">${esc(/^[A-Z]{2}-\d+$/.test(c.id) ? c.id : '—')}</td>`;
          return `<td>${esc(val(c, k)) || '<span class="muted">—</span>'}</td>`;
        }).join('')}</tr>`).join('') || `<tr><td colspan="${cols.length}" class="empty">Aucune carte ne correspond.</td></tr>`}</tbody>
      </table></div>`;
      out.querySelectorAll('th[data-col]').forEach(th => th.onclick = () => {
        const k = th.dataset.col;
        if (st.col === k) st.dir *= -1; else { st.col = k; st.dir = k === 'date' ? -1 : 1; }
        resultats();
      });
    }
    out.querySelectorAll('[data-id]').forEach(el => el.onclick = () => ouvrirCarte(el.dataset.id));
  }

  function ouvrirCarte(id) {
    const c = CARTES.find(x => x.id === id); if (!c) return;
    const f = fichePostcrossing(c);
    const verso = c.verso ? `<img src="${esc(c.verso)}" alt="verso">` : placeholder('Verso');
    const extra = `<dl class="lb-facts">
        <div><dt>N°</dt><dd>${c.type === 'recue' ? 'Reçue' : 'Envoyée'} n° ${String(num[c.id]).padStart(2, '0')}</dd></div>
        ${c.region ? `<div><dt>Région</dt><dd>${esc(c.region)}</dd></div>` : ''}
        ${c.theme ? `<div><dt>Thème</dt><dd>${esc(c.theme)}</dd></div>` : ''}
      </dl>`;
    ouvrirLightbox(imgOu(c.recto, f.titre), verso, '', f.info.replace('<dl class="lb-facts">', extra + '<dl class="lb-facts">'));
  }

  /* ---------- récapitulatif par pays ---------- */
  let recap = { col: 't', dir: -1 };
  function recapitulatif() {
    const box = $('#recap-table'); if (!box) return;
    const m = comptes(CARTES);
    let rows = Object.entries(m).map(([k, o]) => ({ k, pays: nomPays(k), r: o.r, e: o.e, t: o.r + o.e }));
    rows.sort((a, b) => (recap.col === 'pays' ? a.pays.localeCompare(b.pays, 'fr') : a[recap.col] - b[recap.col]) * recap.dir
      || a.pays.localeCompare(b.pays, 'fr'));
    const tot = rows.reduce((s, x) => ({ r: s.r + x.r, e: s.e + x.e, t: s.t + x.t }), { r: 0, e: 0, t: 0 });
    const th = (k, t) => `<th data-col="${k}" class="${recap.col === k ? (recap.dir > 0 ? 'asc' : 'desc') : ''}">${t}</th>`;
    box.innerHTML = `<div class="table-wrap"><table class="pc-table recap-t">
      <thead><tr>${th('pays', 'Pays')}${th('r', 'Reçues')}${th('e', 'Envoyées')}${th('t', 'Total')}</tr></thead>
      <tbody>${rows.map(x => `<tr data-pays="${x.k}"><td><b>${esc(x.pays)}</b></td><td>${x.r || '<span class="muted">—</span>'}</td><td>${x.e || '<span class="muted">—</span>'}</td><td><b>${x.t}</b></td></tr>`).join('')}</tbody>
      <tfoot><tr><td>Monde · ${rows.length} pays</td><td>${tot.r}</td><td>${tot.e}</td><td>${tot.t}</td></tr></tfoot>
    </table></div>`;
    box.querySelectorAll('th[data-col]').forEach(h => h.onclick = () => {
      const k = h.dataset.col; if (recap.col === k) recap.dir *= -1; else { recap.col = k; recap.dir = k === 'pays' ? 1 : -1; }
      recapitulatif();
    });
    box.querySelectorAll('tr[data-pays]').forEach(tr => tr.onclick = () => {
      st.pays = tr.dataset.pays; st.region = null; st.tab = 'tout'; tout();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- tout redessiner ---------- */
  function tout() {
    $$('.ex-tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === st.tab));
    stats(); crumbs(); monde(); resultats();
    $('#ex-caption').textContent = st.pays
      ? `${nomPays(st.pays)} : ${texteCompte(comptes(parOnglet())[st.pays])}${RM[st.pays] ? ' · cliquez sur une région pour filtrer' : ''}`
      : 'Survolez un pays pour voir le nombre de cartes · cliquez pour l’explorer';
  }

  $$('.ex-tabs button').forEach(b => b.onclick = () => { st.tab = b.dataset.tab; st.region = null; tout(); });
  $$('.view-toggle button').forEach(b => b.onclick = () => { st.vue = b.dataset.view; try { localStorage.setItem('pc-vue', st.vue); } catch (e) {} resultats(); });
  $('#ex-search').addEventListener('input', e => { st.q = e.target.value; resultats(); });
  $('#ex-sort').addEventListener('change', e => { st.tri = e.target.value; resultats(); });

  tout();
  recapitulatif();

  /* rubans à froufrous : du bandeau jusqu'aux chiffres, pas plus loin */
  const page = document.querySelector('.page');
  const rub = ['g', 'd'].map(c => { const e = document.createElement('div'); e.className = 'froufrou froufrou-' + c; e.setAttribute('aria-hidden', 'true'); page.appendChild(e); return e; });
  function placerRubans() {
    const hero = document.querySelector('.pc-hero'), stats = $('#ex-crumbs');
    if (!hero || !stats) return;
    const top = hero.offsetTop + hero.offsetHeight;
    const bas = stats.getBoundingClientRect().bottom + window.scrollY - page.getBoundingClientRect().top - window.scrollY;
    rub.forEach(e => { e.style.top = top + 'px'; e.style.height = Math.max(0, bas - top + 20) + 'px'; });
  }
  placerRubans();
  window.addEventListener('resize', placerRubans);
  window.addEventListener('load', placerRubans);
})();
