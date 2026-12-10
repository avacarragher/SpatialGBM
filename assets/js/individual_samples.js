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
  function fileName(url, cap) {
    const parts = decodeURIComponent(url.split('?')[0]).split('/').slice(-2);
    const base = parts.join('_').replace(/\.png$/i, '').replace(/[^\w.-]+/g, '_');
    const tag = cap ? '_' + cap.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '') : '';
    return base + tag + '.png';
  }
  function download(url, name) {
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.blob();
    }).then(function (b) {
      const objUrl = URL.createObjectURL(b);
      const a = el('a', { href: objUrl, download: name });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(objUrl); }, 1000);
    }).catch(function () { window.open(url, '_blank'); });
  }
  function figure(url, title, alt) {
    const label = alt || title || '';
    const f = el('figure', { class: 'sgbm-fig' });
    if (title) f.append(heading(title));
    const img = el('img', { src: url, alt: label, loading: 'lazy' });
    const btn = el('button', { type: 'button', class: 'sgbm-dl', text: 'Download image' });
    btn.addEventListener('click', function () { download(url, fileName(url, label)); });
    img.onerror = function () {
      img.replaceWith(el('div', { class: 'sgbm-na', text: 'Image not available for this selection.' }));
      btn.remove();
    };
    f.append(el('div', { class: 'sgbm-imgbox' }, img), btn);
    return f;
  }
  function heading(t) { return el('h3', { class: 'sgbm-h', text: t }); }
  function field(label, ...kids) { return el('div', { class: 'sgbm-field' }, el('label', { text: label }), ...kids); }
  function sampleLabel(s) { return s['Sample-ID'] + (s.Cohort === 'discovery' ? ' - discovery' : ' - validation'); }

  // ---- searchable dropdown (combobox) used for every selector ----
  function combo(label, onChange, opts) {
    opts = opts || {};
    const labelOf = opts.labelOf || function (x) { return x; };
    const input = el('input', { type: 'text', placeholder: opts.placeholder || 'Type to search...', autocomplete: 'off', role: 'combobox' });
    const list = el('ul', { class: 'sgbm-cb-list', role: 'listbox' });
    const note = el('div', { class: 'sgbm-note' });
    let items = [], shown = [], current = '', active = -1, filtering = false;

    function render() {
      const q = filtering ? input.value.trim().toLowerCase() : '';
      const m = items.filter(function (x) { return labelOf(x).toLowerCase().includes(q); });
      shown = m.slice(0, 500);
      list.innerHTML = '';
      shown.forEach(function (x) {
        const li = el('li', { role: 'option', text: labelOf(x) });
        if (x === current) li.classList.add('sel');
        li.addEventListener('mousedown', function (e) { e.preventDefault(); choose(x); });
        list.append(li);
      });
      note.textContent = m.length > shown.length
        ? 'Showing first ' + shown.length + ' of ' + m.length + ' matches - keep typing to narrow.'
        : m.length + ' available';
      setActive(filtering ? (shown.length ? 0 : -1) : shown.indexOf(current));
    }
    function setActive(i) {
      active = i;
      Array.prototype.forEach.call(list.children, function (li, k) {
        li.classList.toggle('active', k === i);
      });
      const li = list.children[i];
      if (!li) return;
      if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop;
      else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight)
        list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight;
    }
    function open() { filtering = false; render(); list.classList.add('open'); setActive(active); }
    function close() { list.classList.remove('open'); input.value = current ? labelOf(current) : ''; filtering = false; }
    function choose(x) {
      const changed = x !== current;
      current = x;
      close();
      input.blur();
      if (changed) onChange();
    }

    input.addEventListener('focus', function () { input.select(); open(); });
    input.addEventListener('blur', close);
    input.addEventListener('input', function () {
      filtering = true;
      render();
      list.classList.add('open');
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!list.classList.contains('open')) open(); else setActive(Math.min(shown.length - 1, active + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(0, active - 1)); }
      else if (e.key === 'Enter') { e.preventDefault(); if (shown[active] !== undefined) choose(shown[active]); }
      else if (e.key === 'Escape') { input.blur(); }
    });
    // keep the list open when its scrollbar is dragged
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });

    const kids = [el('div', { class: 'sgbm-cb' }, input, list)];
    if (opts.note !== false) kids.push(note);
    return {
      field: field(label, ...kids),
      setItems: function (arr, preferred) {
        items = arr;
        current = (preferred && arr.indexOf(preferred) !== -1) ? preferred : (arr[0] || '');
        input.value = current ? labelOf(current) : '';
        filtering = false;
        render();
      },
      value: function () { return current; }
    };
  }

  function sampleSelect(samples, onChange) {
    const ids = samples.map(function (s) { return s['Sample-ID']; });
    const labels = {};
    samples.forEach(function (s) { labels[s['Sample-ID']] = sampleLabel(s); });
    let start = ids[0];
    try {
      const saved = localStorage.getItem('sgbm_sample');
      if (saved && ids.indexOf(saved) !== -1) start = saved;
    } catch (e) {}
    const wanted = new URLSearchParams(location.search).get('sample');
    const hit = wanted && ids.find(function (id) { return id.toLowerCase() === wanted.toLowerCase(); });
    if (hit) start = hit;

    const cb = combo('Sample', function () {
      try { localStorage.setItem('sgbm_sample', cb.value()); } catch (e) {}
      onChange();
    }, { labelOf: function (id) { return labels[id] || id; }, placeholder: 'Type to search samples...', note: false });
    cb.setItems(ids, start);
    return {
      field: cb.field,
      current: function () { return samples.find(function (s) { return s['Sample-ID'] === cb.value(); }); }
    };
  }

  // ---- Gene / TF / Pathway / Drug pages ----
  async function mapsPage(cfg) {
    const data = await Promise.all([getJSON('samples.json'), getJSON(cfg.file)]);
    const samples = data[0], lists = data[1];
    const out = el('div');
    const sm = sampleSelect(samples, onSample);
    const item = combo(cfg.label, draw);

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
        const g = el('div', { class: 'sgbm-grid sgbm-center' });
        cfg.discovery.forEach(function (p) { g.append(figure(fill(p.url, vars), null, p.cap)); });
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

      const meta = el('div', { class: 'sgbm-meta' }, heading('Sample ' + id));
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

      const mpOut = el('div', { class: 'sgbm-narrow' });
      const mp = combo('Metaprogram', show, { placeholder: 'Type to search metaprograms...', note: false });
      function show() {
        mpOut.innerHTML = '';
        const v = mp.value();
        if (v) mpOut.append(figure(
          SMALL + '/metaprogram_tab/metaprogram_' + encodeURIComponent(v) + '/' + id + '.png',
          'Metaprogram: ' + v));
      }
      mp.setItems(mps[id] || []);
      show();
      out.append(el('div', { class: 'sgbm-controls one' }, mp.field), mpOut);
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
    '.sgbm-cb{position:relative;margin-bottom:.35rem}',
    '.sgbm-field .sgbm-cb input{margin-bottom:0;padding-right:2rem}',
    '.sgbm-cb::after{content:"";position:absolute;right:.8rem;top:50%;width:.45rem;height:.45rem;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-70%) rotate(45deg);pointer-events:none;opacity:.6}',
    '.sgbm-cb-list{display:none;position:absolute;z-index:1000;left:0;right:0;top:100%;max-height:320px;overflow-y:auto;margin:2px 0 0;padding:4px;list-style:none;background:var(--global-bg-color,#fff);color:var(--global-text-color,inherit);border:1px solid rgba(128,128,128,.4);border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.18)}',
    '.sgbm-cb-list.open{display:block}',
    '.sgbm-cb-list li{padding:.45rem .7rem;cursor:pointer;border-radius:4px}',
    '.sgbm-cb-list li.active{background:rgba(128,128,128,.18)}',
    '.sgbm-cb-list li.sel{font-weight:600}',
    '.sgbm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1rem;align-items:stretch;margin:1rem 0}',
    '.sgbm-narrow{max-width:700px;margin-left:auto;margin-right:auto}',
    '.sgbm-fig{margin:0;text-align:center;display:flex;flex-direction:column}',
    '.sgbm-imgbox{flex:1;display:flex;align-items:center;justify-content:center;min-width:0}',
    '.sgbm-fig img{display:block;margin:0;max-width:100%;height:auto;flex:0 1 auto;min-width:0}',
    '.sgbm-dl{display:block;margin:.4rem auto 0;padding:.25rem .7rem;font-size:.85rem;cursor:pointer;background:transparent;color:var(--global-theme-color,purple);border:1px solid var(--global-theme-color,purple);border-radius:4px}',
    '.sgbm-dl:hover{background:var(--global-theme-color,purple);color:#fff}',
    '.sgbm-na{padding:2rem;text-align:center;opacity:.6;border:1px dashed currentColor}',
    '.sgbm-h{text-align:center;margin:2rem 0 1rem}',
    '#sgbm-app .sgbm-h{font-weight:700}',
    '#sgbm-app .sgbm-grid .sgbm-h,#sgbm-app .sgbm-fig .sgbm-h{margin-top:0}',
    '.sgbm-meta{text-align:center}',
    '.sgbm-meta p{margin:.4rem 0}',
    '.sgbm-info{padding:.75rem 0;margin:2rem 0 1rem}'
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
