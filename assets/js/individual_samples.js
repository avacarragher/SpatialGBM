(function () {
  'use strict';
  const RAW = 'https://raw.githubusercontent.com/';
  const V2 = RAW + 'osmanbeyoglulab/gbm_data_v2/main';
  const SMALL = RAW + 'matthewlu2/gbm_small_data/main';
  const JSON_BASE = window.SGBM_JSON || '/assets/json/';
  const PAGE = window.SGBM_PAGE;
  const root = document.getElementById('sgbm-app');
  if (!root) return;

  // ---- per-page settings: where each image lives ----
  const PAGES = {
    gene: {
      label: 'Gene', file: 'genes.json',
      discovery: [
        { cap: 'Spatial expression', url: RAW + 'matthewlu2/plot_spatial/main/{item}/{id}.png' },
        { cap: 'Expression by metaprogram', url: RAW + 'matthewlu2/plot_violin/main/{item}/{id}.png' }
      ],
      ren: V2 + '/ren_mrna/{item}/{id}.png',
      son: V2 + '/sonpatki_mrna/{item}/{id}.png'
    },
    tf: {
      label: 'TF', file: 'tfs.json',
      discovery: [
        { cap: 'Spatial activity', url: SMALL + '/spatial_tf_tab/spatial_tf_activity/{item}/{id}.png' },
        { cap: 'Activity by metaprogram', url: SMALL + '/spatial_tf_tab/violin_tf_activity/{item}/{id}.png' }
      ],
      ren: V2 + '/ren_transcription/{item}/{id}.png',
      son: V2 + '/sonpatki_transcription/{item}/{id}.png',
      across: { title: 'TF Activity across Metaprograms', url: V2 + '/across_metaprogram_top_transcriptions_per_sample/{id}.png' }
    },
    pathway: {
      label: 'Pathway', file: 'pathways.json',
      discovery: [
        { cap: 'Spatial activity', url: V2 + '/ravi_pathway/{item}/{id}.png' },
        { cap: 'Activity by metaprogram', url: V2 + '/ravi_pathway_violin/{item}/{id}.png' }
      ],
      ren: V2 + '/ren_pathway/{item}/{id}.png',
      son: V2 + '/sonpatki_pathway/{item}/{id}.png',
      across: { title: 'Pathway Activity across Metaprograms', url: V2 + '/across_metaprogram_top_pathways_per_sample/{id}.png' }
    },
    drug: {
      label: 'Drug', file: 'drugs.json',
      discovery: [
        { cap: 'Spatial drug score', url: SMALL + '/spatial_drug2cell/{item}/{id}.png' },
        { cap: 'Score by metaprogram', url: SMALL + '/violin_drug2cell/{item}/{id}.png' }
      ],
      ren: V2 + '/ren_drug/{item}/{id}.png',
      son: V2 + '/sonpatki_drug/{item}/{id}.png',
      across: { title: 'Drug2Cell Scores across Metaprogram', url: V2 + '/across_metaprogram_top_drugs_per_sample/{id}.png' }
    }
  };

  // ---- small helpers ----
  const cache = {};
  function getJSON(f) {
    if (!cache[f]) {
      cache[f] = fetch(JSON_BASE + f).then(function (r) {
        if (!r.ok) throw new Error(f + ' (HTTP ' + r.status + ')');
        return r.json();
      });
    }
    return cache[f];
  }
  function el(tag, attrs) {
    const e = document.createElement(tag);
    attrs = attrs || {};
    for (const k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    for (let i = 2; i < arguments.length; i++) e.append(arguments[i]);
    return e;
  }
  function fill(t, v) {
    return t.replace(/\{(\w+)\}/g, function (_, k) { return encodeURIComponent(v[k]); });
  }
  function figure(url, cap) {
    const f = el('figure', { class: 'sgbm-fig' });
    const img = el('img', { src: url, alt: cap || '', loading: 'lazy' });
    img.onerror = function () {
      img.replaceWith(el('div', { class: 'sgbm-na', text: 'Image not available for this selection.' }));
    };
    f.append(img);
    if (cap) f.append(el('figcaption', { text: cap }));
    return f;
  }
  function heading(t) { return el('h3', { class: 'sgbm-h', text: t }); }
  function field(label, ...kids) { return el('div', { class: 'sgbm-field' }, el('label', { text: label }), ...kids); }
  function sampleLabel(s) { return s['Sample-ID'] + (s.Cohort === 'discovery' ? ' - discovery' : ' - validation'); }

  function sampleSelect(samples, onChange) {
    const sel = el('select');
    samples.forEach(function (s) { sel.append(new Option(sampleLabel(s), s['Sample-ID'])); });
    try {
      const saved = localStorage.getItem('sgbm_sample');
      if (saved && samples.some(function (s) { return s['Sample-ID'] === saved; })) sel.value = saved;
    } catch (e) {}
    const wanted = new URLSearchParams(location.search).get('sample');
    const hit = wanted && samples.find(function (s) {
      return s['Sample-ID'].toLowerCase() === wanted.toLowerCase();
    });
    if (hit) sel.value = hit['Sample-ID'];
  
    sel.addEventListener('change', function () {
      try { localStorage.setItem('sgbm_sample', sel.value); } catch (e) {}
      onChange();
    });
    return {
      field: field('Sample', sel),
      current: function () { return samples.find(function (s) { return s['Sample-ID'] === sel.value; }); }
    };
  }

  function searchSelect(label, onChange) {
    const input = el('input', { type: 'search', placeholder: 'Type to filter...' });
    const sel = el('select');
    const note = el('div', { class: 'sgbm-note' });
    let items = [];
    function refresh(keep) {
      const q = input.value.trim().toLowerCase();
      const m = items.filter(function (x) { return x.toLowerCase().includes(q); });
      const shown = m.slice(0, 500);
      const prev = keep ? sel.value : null;
      sel.innerHTML = '';
      shown.forEach(function (x) { sel.append(new Option(x, x)); });
      if (prev && shown.includes(prev)) sel.value = prev;
      note.textContent = m.length > shown.length
        ? 'Showing first ' + shown.length + ' of ' + m.length + ' matches - keep typing to narrow.'
        : m.length + ' available';
      return sel.value;
    }
    input.addEventListener('input', function () {
      const before = sel.value;
      if (refresh(true) !== before) onChange();
    });
    sel.addEventListener('change', onChange);
    return {
      field: field(label, input, sel, note),
      setItems: function (list) { items = list; input.value = ''; refresh(false); },
      value: function () { return sel.value; }
    };
  }

  // ---- Gene / TF / Pathway / Drug pages ----
  async function mapsPage(cfg) {
    const data = await Promise.all([getJSON('samples.json'), getJSON(cfg.file)]);
    const samples = data[0], lists = data[1];
    const out = el('div');
    const sm = sampleSelect(samples, onSample);
    const item = searchSelect(cfg.label, draw);

    function itemsFor(s) {
      const v = lists[s.Cohort] || [];
      return Array.isArray(v) ? v : (v[s['Sample-ID']] || []);
    }
    function onSample() { item.setItems(itemsFor(sm.current())); draw(); }
    function draw() {
      out.innerHTML = '';
      const s = sm.current();
      const it = item.value();
      if (!it) {
        out.append(el('div', { class: 'sgbm-note', text: 'No ' + cfg.label + ' list available for ' + s['Sample-ID'] + '.' }));
        return;
      }
      const vars = { item: it, id: s['Sample-ID'] };
      if (s.Cohort === 'discovery') {
        const g = el('div', { class: 'sgbm-grid' });
        cfg.discovery.forEach(function (p) { g.append(figure(fill(p.url, vars), p.cap)); });
        out.append(g);
        if (cfg.across) {
          out.append(heading(cfg.across.title));
          out.append(figure(fill(cfg.across.url, vars)));
        }
      } else {
        const g = el('div', { class: 'sgbm-grid sgbm-narrow' });
        g.append(figure(fill(cfg[s.Cohort], vars)));
        out.append(g);
      }
    }
    root.append(el('div', { class: 'sgbm-controls' }, sm.field, item.field), out);
    onSample();
  }

  // ---- Sample Explorer ----
  async function explorerPage() {
    const data = await Promise.all([getJSON('samples.json'), getJSON('metaprograms.json')]);
    const samples = data[0], mps = data[1];
    const out = el('div');
    const sm = sampleSelect(samples, draw);
    root.append(el('div', { class: 'sgbm-controls one' }, sm.field), out);
    draw();

    function draw() {
      out.innerHTML = '';
      const s = sm.current();
      const id = s['Sample-ID'];
      const he = s.Cohort === 'discovery' ? SMALL + '/metaprogram_tab/he_stain/' + id + '.png'
        : s.Cohort === 'ren' ? V2 + '/ren_he_stain/' + id + '.png'
        : V2 + '/sonpatki_he_stain/' + id + '.png';

      const meta = el('div', { class: 'sgbm-meta' }, el('h4', { text: 'Sample ' + id }));
      Object.keys(s).filter(function (k) { return k !== 'Cohort'; }).forEach(function (k) {
        const v = (s[k] === '' || s[k] == null) ? '\u2014' : s[k];
        meta.append(el('p', {}, el('strong', { text: k }), ' : ' + v));
      });
      out.append(el('div', { class: 'sgbm-grid' }, el('div', {}, heading('H&E Stain'), figure(he)), meta));

      if (s.Cohort !== 'discovery') return;

      out.append(el('div', { class: 'sgbm-info', text:
        'Visualize the spatial distribution of 14 transcriptional metaprograms within glioblastoma tissue samples. ' +
        'These metaprograms capture key malignant subtypes - such as mesenchymal, neural progenitor-like, and proliferative states - ' +
        'as well as important non-malignant populations, including immune, vascular, and glial cells. ' +
        'Use the selector to explore metaprograms, viewing their spatial localization alongside histology images.' }));
      out.append(el('div', { class: 'sgbm-grid' },
        figure(SMALL + '/metaprogram_tab/pie_metaprogram/' + id + '.png', 'Metaprogram Proportion'),
        figure(SMALL + '/metaprogram_tab/metaprogram/' + id + '.png', 'Metaprogram')));

      const mpSel = el('select');
      (mps[id] || []).forEach(function (m) { mpSel.append(new Option(m, m)); });
      const mpOut = el('div', { class: 'sgbm-narrow' });
      function show() {
        mpOut.innerHTML = '';
        if (mpSel.value) mpOut.append(figure(
          SMALL + '/metaprogram_tab/metaprogram_' + encodeURIComponent(mpSel.value) + '/' + id + '.png',
          'Metaprogram: ' + mpSel.value));
      }
      mpSel.addEventListener('change', show);
      show();
      out.append(el('div', { class: 'sgbm-controls one' }, field('Metaprogram', mpSel)), mpOut);
    }
  }

  // ---- Metaprogram-Associated Features ----
  async function featuresPage() {
    const all = await getJSON('samples.json');
    const samples = all.filter(function (s) { return s.Cohort === 'discovery'; });
    const out = el('div');
    const sm = sampleSelect(samples, draw);
    root.append(el('div', { class: 'sgbm-controls one' }, sm.field), out);
    draw();

    function draw() {
      out.innerHTML = '';
      const id = sm.current()['Sample-ID'];
      [['TF Activity across Metaprograms', 'across_metaprogram_top_transcriptions_per_sample'],
       ['Pathway Activity across Metaprograms', 'across_metaprogram_top_pathways_per_sample'],
       ['Drug2Cell Scores across Metaprogram', 'across_metaprogram_top_drugs_per_sample']
      ].forEach(function (x) {
        out.append(heading(x[0]), figure(V2 + '/' + x[1] + '/' + id + '.png'));
      });
    }
  }

  // ---- styles ----
  const css = [
    '#sgbm-app{margin:1.5rem 0}',
    '.sgbm-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1rem 0}',
    '.sgbm-controls.one{grid-template-columns:minmax(240px,1fr)}',
    '.sgbm-field label{display:block;font-weight:600;color:var(--global-theme-color,purple);margin-bottom:.25rem}',
    '.sgbm-field select,.sgbm-field input{width:100%;padding:.4rem .5rem;margin-bottom:.35rem}',
    '.sgbm-note{font-size:.85rem;opacity:.7;margin:.25rem 0}',
    '.sgbm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1rem;align-items:start;margin:1rem 0}',
    '.sgbm-narrow{max-width:700px;margin-left:auto;margin-right:auto}',
    '.sgbm-fig{margin:0;text-align:center}',
    '.sgbm-fig img{max-width:100%;height:auto}',
    '.sgbm-fig figcaption{font-size:.9rem;opacity:.75;margin-top:.25rem}',
    '.sgbm-na{padding:2rem;text-align:center;opacity:.6;border:1px dashed currentColor}',
    '.sgbm-h{text-align:center;margin:2rem 0 1rem}',
    '.sgbm-meta p{margin:.4rem 0}',
    '.sgbm-info{border-left:4px solid var(--global-theme-color,purple);padding:.75rem 1rem;margin:2rem 0 1rem}'
  ].join('');
  document.head.append(el('style', { text: css }));

  // ---- start ----
  root.append(el('div', { class: 'sgbm-note', text: 'Loading...' }));
  const start = PAGE === 'explorer' ? explorerPage
    : PAGE === 'features' ? featuresPage
    : PAGES[PAGE] ? function () { return mapsPage(PAGES[PAGE]); }
    : function () { return Promise.reject(new Error('Unknown page: ' + PAGE)); };
  start().then(function () {
    const n = root.querySelector('.sgbm-note');
    if (n && n.textContent === 'Loading...') n.remove();
  }).catch(function (e) {
    root.innerHTML = '';
    root.append(el('div', { class: 'sgbm-na', text: 'Could not load this page: ' + e.message }));
  });
})();
