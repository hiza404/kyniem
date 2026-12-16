(function () {
  const CARD_W = 736;
  const CARD_H = 981;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ICONS = {
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    shapes: '<circle cx="8" cy="8" r="4"/><rect x="13" y="4" width="7" height="7" rx="1"/><polygon points="12,13 18,21 6,21"/>',
    cat: '<path d="M5 9l-1-5 5 3h6l5-3-1 5a7 7 0 0 1-14 0z"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/>',
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    scene: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/>',
    'image-add': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 8v8m-4-4h8"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    cutout: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    rotate: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    more: '<circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2m-9 0l1 14h8l1-14"/>',
    expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    collapse: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7"/>'
  };

  document.querySelectorAll('[data-icon]').forEach((el) => {
    const key = el.dataset.icon;
    if (!ICONS[key]) return;
    el.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[key]}</svg>`;
  });

  const art = document.getElementById('art');
  const scenery = document.getElementById('scenery');
  const snowfall = document.getElementById('snowfall');
  const objectsLayer = document.getElementById('objects');
  const selectionLayer = document.getElementById('selection');
  const libraryContent = document.getElementById('library-content');
  const panelTitle = document.getElementById('panel-title');
  const cardSizeEl = document.getElementById('card-size');
  const notice = document.getElementById('notice');

  const TYPEFACES = [
    { label: 'Cổ điển', value: "'Playfair Display', Georgia, serif" },
    { label: 'Viết tay', value: "'Dancing Script', cursive" },
    { label: 'Dễ thương', value: "'Mali', sans-serif" },
    { label: 'Hiện đại', value: "'Be Vietnam Pro', sans-serif" },
    { label: 'Pacifico', value: "'Pacifico', cursive" }
  ];

  const typefaceSel = document.getElementById('typeface');
  TYPEFACES.forEach((f) => {
    const opt = document.createElement('option');
    opt.value = f.value;
    opt.textContent = f.label;
    typefaceSel.appendChild(opt);
  });

  art.setAttribute('viewBox', `0 0 ${CARD_W} ${CARD_H}`);
  if (cardSizeEl) cardSizeEl.textContent = `${CARD_W} × ${CARD_H} px`;

  const state = {
    tab: 'elements',
    zoom: 0.72,
    snowEnabled: true,
    bg: (window.WINTER_BACKGROUNDS && window.WINTER_BACKGROUNDS[0]) || null,
    bgPhoto: null, // { href, x, y, scale, rot }
    editingPhoto: false,
    objects: [],
    selectedId: null,
    starterName: 'An Nhiên',
    history: [],
    historyIndex: -1
  };

  function showNotice(msg) {
    notice.textContent = msg;
    clearTimeout(notice._t);
    notice._t = setTimeout(() => { notice.textContent = ''; }, 2200);
  }

  function snapshot() {
    const snap = JSON.stringify({
      bgId: state.bg?.id || null,
      bgPhoto: state.bgPhoto,
      snowEnabled: state.snowEnabled,
      objects: state.objects
    });
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snap);
    state.historyIndex = state.history.length - 1;
    updateHistoryButtons();
  }

  function restoreSnapshot(idx) {
    if (idx < 0 || idx >= state.history.length) return;
    state.historyIndex = idx;
    const data = JSON.parse(state.history[idx]);
    state.bg = (window.WINTER_BACKGROUNDS || []).find((b) => b.id === data.bgId) || state.bg;
    state.bgPhoto = data.bgPhoto;
    state.snowEnabled = data.snowEnabled;
    state.objects = data.objects || [];
    if (!state.objects.some((o) => o.id === state.selectedId)) {
      state.selectedId = null;
    }
    renderAll();
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    document.getElementById('undo').disabled = state.historyIndex <= 0;
    document.getElementById('redo').disabled = state.historyIndex >= state.history.length - 1;
  }

  function renderScenery() {
    if (state.bgPhoto) {
      const p = state.bgPhoto;
      scenery.innerHTML = `
        <rect width="${CARD_W}" height="${CARD_H}" fill="#0f172a"/>
        <g transform="translate(${CARD_W / 2 + p.x} ${CARD_H / 2 + p.y}) rotate(${p.rot}) scale(${p.scale})">
          <image href="${p.href}" x="${-CARD_W / 2}" y="${-CARD_H / 2}" width="${CARD_W}" height="${CARD_H}" preserveAspectRatio="xMidYMid slice"/>
        </g>
      `;
    } else if (state.bg) {
      scenery.innerHTML = `<image href="${state.bg.thumb}" x="0" y="0" width="${CARD_W}" height="${CARD_H}" preserveAspectRatio="xMidYMid slice"/>`;
    } else {
      scenery.innerHTML = `<rect width="${CARD_W}" height="${CARD_H}" fill="#173548"/>`;
    }
  }

  function renderSnowfall() {
    if (!state.snowEnabled) {
      snowfall.innerHTML = '';
      return;
    }
    let flakes = '';
    for (let i = 0; i < 65; i++) {
      const x = (i * 113 + 37) % CARD_W;
      const y = (i * 173 + 59) % CARD_H;
      const r = (i % 3) * 1.1 + 1.2;
      const op = (0.35 + (i % 5) * 0.12).toFixed(2);
      flakes += `<circle cx="${x}" cy="${y}" r="${r}" opacity="${op}"/>`;
    }
    snowfall.innerHTML = flakes;
  }

  function buildObjectInnerSvg(obj) {
    if (obj.type === 'tree') {
      const tpl = (window.TREE_TEMPLATES || []).find((t) => t.id === obj.templateId) || window.TREE_TEMPLATES[0];
      const lines = window.buildTreeLines(obj.text, obj.treeStyle || 'letters');
      if (tpl.kind === 'stained') {
        return window.buildStainedGlassTreeSvg(lines, obj.color || tpl.accent);
      }
      return window.buildKeepsakeTreeSvg(tpl, lines, obj.color || tpl.accent);
    }
    if (obj.type === 'text') {
      const esc = String(obj.text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `<text x="0" y="0" text-anchor="middle" dominant-baseline="central" fill="${obj.color || '#ffffff'}" font-family="${obj.font || "'Dancing Script', cursive"}" font-size="46" font-weight="700" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,0.45))">${esc}</text>`;
    }
    if (obj.type === 'sticker') {
      return obj.svg || '';
    }
    if (obj.type === 'image') {
      return `<image href="${obj.href}" x="-90" y="-90" width="180" height="180" preserveAspectRatio="xMidYMid meet"/>`;
    }
    return '';
  }

  function renderObjects() {
    objectsLayer.innerHTML = state.objects.map((obj) => {
      return `<g data-id="${obj.id}" transform="translate(${obj.x} ${obj.y}) rotate(${obj.rot || 0}) scale(${obj.scale || 1})">${buildObjectInnerSvg(obj)}</g>`;
    }).join('');
    renderSelection();
    updateActionBar();
  }

  function renderSelection() {
    selectionLayer.innerHTML = '';
    if (!state.selectedId) return;
    const g = objectsLayer.querySelector(`g[data-id="${state.selectedId}"]`);
    if (!g) return;
    try {
      const b = g.getBBox();
      const obj = state.objects.find((o) => o.id === state.selectedId);
      if (!obj) return;
      const pad = 12;
      selectionLayer.innerHTML = `
        <g transform="translate(${obj.x} ${obj.y}) rotate(${obj.rot || 0}) scale(${obj.scale || 1})" pointer-events="none">
          <rect x="${b.x - pad}" y="${b.y - pad}" width="${b.width + pad * 2}" height="${b.height + pad * 2}" fill="none" stroke="#ff7aa2" stroke-width="2" stroke-dasharray="6 4"/>
          <circle cx="${b.x - pad}" cy="${b.y - pad}" r="5" fill="#fff" stroke="#ac1836" stroke-width="2"/>
          <circle cx="${b.x + b.width + pad}" cy="${b.y - pad}" r="5" fill="#fff" stroke="#ac1836" stroke-width="2"/>
          <circle cx="${b.x - pad}" cy="${b.y + b.height + pad}" r="5" fill="#fff" stroke="#ac1836" stroke-width="2"/>
          <circle cx="${b.x + b.width + pad}" cy="${b.y + b.height + pad}" r="5" fill="#fff" stroke="#ac1836" stroke-width="2"/>
        </g>
      `;
    } catch (_) {}
  }

  function updateActionBar() {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    const actions = document.getElementById('actions');
    const editBtn = document.getElementById('edit');
    const cutoutBtn = document.getElementById('cutout');
    const inkInput = document.getElementById('ink');
    const copyBtn = document.getElementById('copytext');
    const has = !!obj && !state.editingPhoto;

    actions.classList.toggle('has-object', has);
    ['smaller', 'larger', 'rotate', 'duplicate', 'remove'].forEach((id) => {
      document.getElementById(id).disabled = !has;
    });
    editBtn.disabled = !has || (obj.type !== 'text' && obj.type !== 'tree');
    cutoutBtn.hidden = !has || obj.type !== 'image';
    typefaceSel.hidden = !has || obj.type !== 'text';
    inkInput.hidden = !has || (obj.type !== 'text' && obj.type !== 'tree');
    copyBtn.hidden = !has || obj.type !== 'tree';

    if (has && obj.color) inkInput.value = obj.color;
    if (has && obj.font) typefaceSel.value = obj.font;
  }

  function applyZoom() {
    const sheetbox = document.querySelector('.sheetbox');
    if (sheetbox) {
      sheetbox.style.width = `${Math.round(CARD_W * state.zoom)}px`;
    }
    document.getElementById('fit').textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function renderAll() {
    renderScenery();
    renderSnowfall();
    renderObjects();
    applyZoom();
  }

  function addObject(obj) {
    const item = Object.assign({
      id: 'obj-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      x: CARD_W / 2,
      y: CARD_H / 2,
      scale: 1,
      rot: 0
    }, obj);
    state.objects.push(item);
    state.selectedId = item.id;
    snapshot();
    renderObjects();
  }

  function renderLibrary() {
    const titles = {
      elements: 'Thành phần',
      cats: 'Mèo Noel',
      texts: 'Văn bản',
      background: 'Phông nền'
    };
    panelTitle.textContent = titles[state.tab] || 'Thành phần';

    if (state.tab === 'elements') {
      const tpls = window.TREE_TEMPLATES || [];
      const stickers = window.CHRISTMAS_STICKERS || [];
      libraryContent.innerHTML = `
        <h2>Cây thông chữ</h2>
        <button class="feature" id="btn-add-tree">
          <span class="mini-tree">An\nBình</span>
          <span>Thêm cây chữ</span>
          <strong>+</strong>
        </button>
        <h2>Mẫu cây phát sáng</h2>
        <div class="tree-templates">
          ${tpls.map((t) => {
            const thumb = t.kind === 'stained'
              ? window.buildStainedGlassTreeSvg(['An', 'Bình'], t.accent)
              : window.buildKeepsakeTreeSvg(t, ['An', 'Bình'], t.accent);
            return `<button class="template-tile" data-tpl="${t.id}">
              <svg viewBox="-190 -205 380 410" style="background:#102536">${thumb}</svg>
              <span>${t.name}</span>
            </button>`;
          }).join('')}
        </div>
        <h2>Sticker Giáng sinh</h2>
        <div class="grid sticker-grid">
          ${stickers.map((s) => `
            <button class="asset" data-sticker="${s.id}">
              <svg class="picture" viewBox="-40 -40 80 80">${s.svg}</svg>
              <span>${s.label}</span>
            </button>
          `).join('')}
        </div>
      `;

      document.getElementById('btn-add-tree').onclick = () => {
        addObject({ type: 'tree', templateId: 'street-lamp', text: state.starterName, treeStyle: 'letters', color: '#9be7ff', scale: 1.15 });
      };
      libraryContent.querySelectorAll('[data-tpl]').forEach((btn) => {
        btn.onclick = () => {
          const tpl = tpls.find((t) => t.id === btn.dataset.tpl);
          if (!tpl) return;
          const existing = state.objects.find((o) => o.id === state.selectedId && o.type === 'tree');
          if (existing) {
            existing.templateId = tpl.id;
            existing.color = tpl.accent;
            snapshot();
            renderObjects();
          } else {
            addObject({ type: 'tree', templateId: tpl.id, text: state.starterName, treeStyle: 'letters', color: tpl.accent, scale: 1.15 });
          }
        };
      });
      libraryContent.querySelectorAll('[data-sticker]').forEach((btn) => {
        btn.onclick = () => {
          const s = stickers.find((x) => x.id === btn.dataset.sticker);
          if (s) addObject({ type: 'sticker', svg: s.svg, scale: 1.3, x: CARD_W / 2, y: CARD_H * 0.72 });
        };
      });
    } else if (state.tab === 'cats') {
      const cats = window.NOEL_CATS || [];
      libraryContent.innerHTML = `
        <p>Chọn bé mèo Noel để thêm vào thiệp:</p>
        <div class="grid cat-grid sticker-grid">
          ${cats.map((c) => `
            <button class="asset" data-cat="${c.id}">
              <svg class="picture" viewBox="-40 -40 80 80">${c.svg}</svg>
              <span>${c.label}</span>
            </button>
          `).join('')}
        </div>
      `;
      libraryContent.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.onclick = () => {
          const c = cats.find((x) => x.id === btn.dataset.cat);
          if (c) addObject({ type: 'sticker', svg: c.svg, scale: 1.4, x: CARD_W / 2, y: CARD_H * 0.78 });
        };
      });
    } else if (state.tab === 'texts') {
      const presets = [
        { label: 'Merry Christmas', text: 'Merry Christmas', font: "'Dancing Script', cursive", color: '#fff4d6' },
        { label: 'Chúc Giáng sinh an lành', text: 'Chúc Giáng sinh an lành', font: "'Playfair Display', Georgia, serif", color: '#ffffff' },
        { label: 'Giáng sinh vui vẻ ♥', text: 'Giáng sinh vui vẻ ♥', font: "'Mali', sans-serif", color: '#ffd6e0' }
      ];
      libraryContent.innerHTML = `
        <p>Nhấn để thêm lời chúc lên thiệp:</p>
        ${presets.map((p, idx) => `<button class="feature text-option" data-txt="${idx}"><span>${p.label}</span><strong>+</strong></button>`).join('')}
      `;
      libraryContent.querySelectorAll('[data-txt]').forEach((btn) => {
        btn.onclick = () => {
          const p = presets[Number(btn.dataset.txt)];
          addObject({ type: 'text', text: p.text, font: p.font, color: p.color, x: CARD_W / 2, y: 150 });
        };
      });
    } else if (state.tab === 'background') {
      const bgs = window.WINTER_BACKGROUNDS || [];
      libraryContent.innerHTML = `
        <label class="snow-switch">
          <input type="checkbox" id="toggle-snow" ${state.snowEnabled ? 'checked' : ''}>
          <span>Hiệu ứng tuyết rơi</span>
        </label>
        <h2>Phông nền mùa đông</h2>
        <div class="background-grid">
          ${bgs.map((b) => `
            <button class="theme" data-bg="${b.id}" aria-pressed="${!state.bgPhoto && state.bg?.id === b.id}">
              <img src="${b.thumb}" alt="${b.label}">
            </button>
          `).join('')}
        </div>
        <button class="feature upload-photo" id="btn-bg-upload">
          <span>Tải ảnh nền từ máy</span>
          <strong>+</strong>
        </button>
      `;
      document.getElementById('toggle-snow').onchange = (e) => {
        state.snowEnabled = e.target.checked;
        snapshot();
        renderSnowfall();
      };
      libraryContent.querySelectorAll('[data-bg]').forEach((btn) => {
        btn.onclick = () => {
          state.bg = bgs.find((b) => b.id === btn.dataset.bg) || state.bg;
          state.bgPhoto = null;
          snapshot();
          renderScenery();
          renderLibrary();
        };
      });
      document.getElementById('btn-bg-upload').onclick = () => {
        document.getElementById('photo-input').click();
      };
    }
  }

  // Rail tabs
  document.querySelectorAll('.rail button[data-tab]').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.rail button[data-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.tab = btn.dataset.tab;
      document.querySelector('main').classList.add('library-open');
      renderLibrary();
    };
  });
  document.getElementById('library-close').onclick = () => {
    document.querySelector('main').classList.remove('library-open');
  };
  document.getElementById('add-image').onclick = () => {
    document.getElementById('object-photo-input').click();
  };

  // Drag objects on SVG
  let dragInfo = null;
  function clientToSvg(e) {
    const rect = art.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CARD_W,
      y: ((e.clientY - rect.top) / rect.height) * CARD_H
    };
  }

  art.addEventListener('pointerdown', (e) => {
    if (state.editingPhoto && state.bgPhoto) {
      const pt = clientToSvg(e);
      dragInfo = { mode: 'bg', startX: pt.x, startY: pt.y, origX: state.bgPhoto.x, origY: state.bgPhoto.y };
      art.setPointerCapture(e.pointerId);
      return;
    }
    const targetG = e.target.closest('#objects > g[data-id]');
    if (!targetG) {
      state.selectedId = null;
      renderSelection();
      updateActionBar();
      return;
    }
    const id = targetG.dataset.id;
    state.selectedId = id;
    renderSelection();
    updateActionBar();
    const obj = state.objects.find((o) => o.id === id);
    if (!obj) return;
    const pt = clientToSvg(e);
    dragInfo = { mode: 'obj', id, startX: pt.x, startY: pt.y, origX: obj.x, origY: obj.y, moved: false };
    art.setPointerCapture(e.pointerId);
  });

  art.addEventListener('pointermove', (e) => {
    if (!dragInfo) return;
    const pt = clientToSvg(e);
    const dx = pt.x - dragInfo.startX;
    const dy = pt.y - dragInfo.startY;
    if (dragInfo.mode === 'bg' && state.bgPhoto) {
      state.bgPhoto.x = dragInfo.origX + dx;
      state.bgPhoto.y = dragInfo.origY + dy;
      renderScenery();
      return;
    }
    const obj = state.objects.find((o) => o.id === dragInfo.id);
    if (!obj) return;
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) dragInfo.moved = true;
    obj.x = Math.round(dragInfo.origX + dx);
    obj.y = Math.round(dragInfo.origY + dy);
    const g = objectsLayer.querySelector(`g[data-id="${obj.id}"]`);
    if (g) g.setAttribute('transform', `translate(${obj.x} ${obj.y}) rotate(${obj.rot || 0}) scale(${obj.scale || 1})`);
    renderSelection();
  });

  art.addEventListener('pointerup', () => {
    if (dragInfo && (dragInfo.moved || dragInfo.mode === 'bg')) {
      snapshot();
    }
    dragInfo = null;
  });

  // Action bar buttons
  document.getElementById('smaller').onclick = () => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    obj.scale = Math.max(0.3, Number(((obj.scale || 1) - 0.1).toFixed(2)));
    snapshot();
    renderObjects();
  };
  document.getElementById('larger').onclick = () => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    obj.scale = Math.min(3.5, Number(((obj.scale || 1) + 0.1).toFixed(2)));
    snapshot();
    renderObjects();
  };
  document.getElementById('rotate').onclick = () => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    obj.rot = ((obj.rot || 0) + 15) % 360;
    snapshot();
    renderObjects();
  };
  document.getElementById('duplicate').onclick = () => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    const copy = JSON.parse(JSON.stringify(obj));
    copy.id = 'obj-' + Date.now();
    copy.x += 28;
    copy.y += 28;
    state.objects.push(copy);
    state.selectedId = copy.id;
    snapshot();
    renderObjects();
  };
  document.getElementById('remove').onclick = () => {
    if (!state.selectedId) return;
    state.objects = state.objects.filter((o) => o.id !== state.selectedId);
    state.selectedId = null;
    snapshot();
    renderObjects();
  };
  typefaceSel.onchange = () => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    obj.font = typefaceSel.value;
    snapshot();
    renderObjects();
  };
  document.getElementById('ink').oninput = (e) => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    obj.color = e.target.value;
    renderObjects();
  };
  document.getElementById('ink').onchange = () => snapshot();

  // Editor dialog
  const editorDlg = document.getElementById('editor');
  const editVal = document.getElementById('value');
  const treeOpts = document.getElementById('tree-options');
  const treePreview = document.getElementById('tree-preview');

  function updateTreePreview() {
    const style = document.querySelector('input[name="treeStyle"]:checked')?.value || 'letters';
    treePreview.textContent = window.buildTreeLines(editVal.value, style).join('\n');
  }
  editVal.addEventListener('input', updateTreePreview);
  document.querySelectorAll('input[name="treeStyle"]').forEach((r) => r.addEventListener('change', updateTreePreview));

  document.getElementById('edit').onclick = () => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    editVal.value = obj.text || '';
    treeOpts.hidden = obj.type !== 'tree';
    if (obj.type === 'tree') {
      const radio = document.querySelector(`input[name="treeStyle"][value="${obj.treeStyle || 'letters'}"]`);
      if (radio) radio.checked = true;
      updateTreePreview();
    }
    editorDlg.showModal();
  };
  document.getElementById('cancel').onclick = () => editorDlg.close();
  editorDlg.querySelector('form').addEventListener('submit', () => {
    const obj = state.objects.find((o) => o.id === state.selectedId);
    if (!obj) return;
    obj.text = editVal.value.trim() || obj.text;
    if (obj.type === 'tree') {
      obj.treeStyle = document.querySelector('input[name="treeStyle"]:checked')?.value || 'letters';
    }
    snapshot();
    renderObjects();
  });

  // Copy plain tree
  document.getElementById('copytext').onclick = () => {
    const obj = state.objects.find((o) => o.id === state.selectedId && o.type === 'tree');
    if (!obj) return;
    document.getElementById('plain-tree').value = window.buildTreeLines(obj.text, obj.treeStyle).join('\n');
    document.getElementById('copy-dialog').showModal();
  };

  // Cutout
  document.getElementById('cutout').onclick = async () => {
    const obj = state.objects.find((o) => o.id === state.selectedId && o.type === 'image');
    if (!obj || !window.removeImageBackgroundSimple) return;
    obj.href = await window.removeImageBackgroundSimple(obj.href);
    snapshot();
    renderObjects();
    showNotice('Đã xóa nền ảnh!');
  };

  // Undo / Redo & Zoom & Preview
  document.getElementById('undo').onclick = () => restoreSnapshot(state.historyIndex - 1);
  document.getElementById('redo').onclick = () => restoreSnapshot(state.historyIndex + 1);
  document.getElementById('zoomout').onclick = () => { state.zoom = Math.max(0.35, Number((state.zoom - 0.1).toFixed(2))); applyZoom(); };
  document.getElementById('zoomin').onclick = () => { state.zoom = Math.min(1.5, Number((state.zoom + 0.1).toFixed(2))); applyZoom(); };
  document.getElementById('fit').onclick = () => { state.zoom = 0.72; applyZoom(); };

  const previewSec = document.getElementById('card-preview');
  document.getElementById('open-preview').onclick = () => {
    document.getElementById('preview-page').setAttribute('viewBox', `0 0 ${CARD_W} ${CARD_H}`);
    previewSec.hidden = false;
  };
  document.getElementById('close-preview').onclick = () => { previewSec.hidden = true; };

  // Photo uploads
  document.getElementById('object-photo-input').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => addObject({ type: 'image', href: reader.result, scale: 1 });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  document.getElementById('photo-input').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.bgPhoto = { href: reader.result, x: 0, y: 0, scale: 1, rot: 0 };
      state.editingPhoto = true;
      document.getElementById('photo-tools').hidden = false;
      art.classList.add('editing-photo');
      snapshot();
      renderScenery();
      updateActionBar();
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  document.getElementById('photo-minus').onclick = () => { if (state.bgPhoto) { state.bgPhoto.scale = Math.max(0.4, state.bgPhoto.scale - 0.1); renderScenery(); } };
  document.getElementById('photo-plus').onclick = () => { if (state.bgPhoto) { state.bgPhoto.scale = Math.min(3, state.bgPhoto.scale + 0.1); renderScenery(); } };
  document.getElementById('photo-turn').onclick = () => { if (state.bgPhoto) { state.bgPhoto.rot = (state.bgPhoto.rot + 90) % 360; renderScenery(); } };
  document.getElementById('photo-reset').onclick = () => { if (state.bgPhoto) { state.bgPhoto.x = 0; state.bgPhoto.y = 0; state.bgPhoto.scale = 1; state.bgPhoto.rot = 0; renderScenery(); } };
  document.getElementById('photo-done').onclick = () => {
    state.editingPhoto = false;
    document.getElementById('photo-tools').hidden = true;
    art.classList.remove('editing-photo');
    snapshot();
    updateActionBar();
  };

  // Export PNG
  document.getElementById('export').onclick = () => {
    const clone = art.cloneNode(true);
    const sel = clone.querySelector('#selection');
    if (sel) sel.remove();
    clone.setAttribute('width', CARD_W);
    clone.setAttribute('height', CARD_H);
    const svgStr = new XMLSerializer().serializeToString(clone);
    const svgUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = CARD_W;
      canvas.height = CARD_H;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, CARD_W, CARD_H);
      const pngUrl = canvas.toDataURL('image/png');
      document.getElementById('exported-photo').src = pngUrl;
      const dlBtn = document.getElementById('share-photo');
      dlBtn.hidden = false;
      dlBtn.textContent = 'Tải xuống PNG';
      dlBtn.onclick = () => {
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = 'thiep-noel-dlove.png';
        a.click();
      };
      document.getElementById('save-photo').showModal();
    };
    img.src = svgUrl;
  };
  document.getElementById('close-save-photo').onclick = () => document.getElementById('save-photo').close();

  // Starter dialog
  const starterDlg = document.getElementById('starter');
  const starterSample = document.getElementById('starter-sample');
  if (starterSample && window.buildKeepsakeTreeSvg && window.TREE_TEMPLATES) {
    starterSample.innerHTML = `<svg viewBox="-190 -205 380 410">${window.buildKeepsakeTreeSvg(window.TREE_TEMPLATES[1], ['An', 'Bình'], '#9be7ff')}</svg>`;
  }

  function initCardWithName(name) {
    state.starterName = name || 'An Nhiên';
    const stickers = window.CHRISTMAS_STICKERS || [];
    const snow = stickers.find((s) => s.id === 'snowflake');
    const gift = stickers.find((s) => s.id === 'gift');
    const snowman = stickers.find((s) => s.id === 'snowman');
    const santa = stickers.find((s) => s.id === 'santa');

    state.objects = [
      { id: 'obj-title', type: 'text', text: 'Merry Christmas', font: "'Dancing Script', cursive", color: '#fff4d6', x: CARD_W / 2, y: 120, scale: 1.25, rot: 0 },
      { id: 'obj-tree', type: 'tree', templateId: 'street-lamp', text: state.starterName, treeStyle: 'letters', color: '#9be7ff', x: CARD_W / 2, y: 500, scale: 1.35, rot: 0 }
    ];
    if (snow) state.objects.push({ id: 'obj-s1', type: 'sticker', svg: snow.svg, x: 95, y: 205, scale: 0.9, rot: 0 });
    if (snowman) state.objects.push({ id: 'obj-s2', type: 'sticker', svg: snowman.svg, x: 115, y: 890, scale: 1.4, rot: 0 });
    if (gift) state.objects.push({ id: 'obj-s3', type: 'sticker', svg: gift.svg, x: 368, y: 905, scale: 1.4, rot: 0 });
    if (santa) state.objects.push({ id: 'obj-s4', type: 'sticker', svg: santa.svg, x: 615, y: 890, scale: 1.4, rot: 0 });
    state.selectedId = 'obj-tree';
    snapshot();
    renderAll();
    renderLibrary();
  }

  starterDlg.addEventListener('close', () => {
    const val = document.getElementById('starter-name').value.trim();
    initCardWithName(val || 'An Nhiên');
  });

  // Fallback render if starter closed via Esc or already closed
  renderAll();
  renderLibrary();
})();
