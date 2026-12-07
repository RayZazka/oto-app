
  /* ============================================================
     DATA & HELPERS
     ============================================================ */
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => 'u' + Math.random().toString(36).slice(2, 9);
  function refreshIcons() { try { if (window.lucide) window.lucide.createIcons(); } catch (e) {} }
  function lsGet(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  const CATS = ['Atasan', 'Bawahan', 'Luaran', 'Sepatu', 'Aksesori'];
  const SLOT_OF = { Atasan: 'top', Bawahan: 'bottom', Luaran: 'outer', Sepatu: 'shoes', Aksesori: 'acc' };
  const SHAPES = {
    tee: { label: 'Kaos', cat: 'Atasan', kg: 0.18 },
    polo: { label: 'Polo', cat: 'Atasan', kg: 0.22 },
    shirt: { label: 'Kemeja', cat: 'Atasan', kg: 0.25 },
    sweater: { label: 'Sweater Rajut', cat: 'Atasan', kg: 0.5 },
    trousers: { label: 'Celana Panjang', cat: 'Bawahan', kg: 0.55 },
    shorts: { label: 'Celana Pendek', cat: 'Bawahan', kg: 0.25 },
    blazer: { label: 'Blazer', cat: 'Luaran', kg: 0.8 },
    jacket: { label: 'Jaket / Overshirt', cat: 'Luaran', kg: 0.7 },
    sneakers: { label: 'Sneakers', cat: 'Sepatu', kg: 0.9 },
    loafers: { label: 'Loafers', cat: 'Sepatu', kg: 0.8 },
    boots: { label: 'Boots', cat: 'Sepatu', kg: 1.2 },
    bag: { label: 'Tas', cat: 'Aksesori', kg: 0.5 },
    watch: { label: 'Jam Tangan', cat: 'Aksesori', kg: 0.1 },
  };
  const FORMAL_LABEL = { 1: 'Santai', 2: 'Smart-casual', 3: 'Formal' };
  const WARM_LABEL = { 1: 'Ringan', 2: 'Sedang', 3: 'Tebal' };

  const DEFAULT_ITEMS = [
    { id: 'i1', name: 'Kaos Katun Putih', cat: 'Atasan', shape: 'tee', hex: '#F4F1EA', material: 'Katun supima', f: 1, w: 1, worn: 14 },
    { id: 'i2', name: 'Kemeja Oxford Biru Muda', cat: 'Atasan', shape: 'shirt', hex: '#AFC4DA', material: 'Katun oxford', f: 2.5, w: 2, worn: 9 },
    { id: 'i3', name: 'Kemeja Linen Krem', cat: 'Atasan', shape: 'shirt', hex: '#E8DCC4', material: 'Linen', f: 2, w: 1, worn: 7 },
    { id: 'i4', name: 'Polo Piqué Navy', cat: 'Atasan', shape: 'polo', hex: '#1F2F4A', material: 'Katun piqué', f: 2, w: 1, worn: 8 },
    { id: 'i5', name: 'Sweater Rajut Taupe', cat: 'Atasan', shape: 'sweater', hex: '#A89885', material: 'Wol merino', f: 2, w: 3, worn: 5 },
    { id: 'i6', name: 'Kaos Hitam Basic', cat: 'Atasan', shape: 'tee', hex: '#22201F', material: 'Katun combed', f: 1, w: 1, worn: 11 },
    { id: 'i7', name: 'Chino Pasir', cat: 'Bawahan', shape: 'trousers', hex: '#CDB896', material: 'Katun twill', f: 2, w: 2, worn: 12 },
    { id: 'i8', name: 'Jeans Indigo Lurus', cat: 'Bawahan', shape: 'trousers', hex: '#36496B', material: 'Denim 12 oz', f: 1.3, w: 2, worn: 13 },
    { id: 'i9', name: 'Celana Bahan Charcoal', cat: 'Bawahan', shape: 'trousers', hex: '#3A3B3E', material: 'Wol campuran', f: 3, w: 2, worn: 6 },
    { id: 'i10', name: 'Celana Pendek Olive', cat: 'Bawahan', shape: 'shorts', hex: '#6B6B45', material: 'Katun ripstop', f: 1, w: 1, worn: 4 },
    { id: 'i11', name: 'Blazer Katun Navy', cat: 'Luaran', shape: 'blazer', hex: '#26344F', material: 'Katun tak berlapis', f: 3, w: 2, worn: 6 },
    { id: 'i12', name: 'Bomber Olive', cat: 'Luaran', shape: 'jacket', hex: '#5C5B3A', material: 'Nilon ringan', f: 1.2, w: 2, worn: 5 },
    { id: 'i13', name: 'Overshirt Cokelat Tua', cat: 'Luaran', shape: 'jacket', hex: '#6B4A33', material: 'Katun kanvas', f: 1.6, w: 2, worn: 7 },
    { id: 'i14', name: 'Sneakers Kulit Putih', cat: 'Sepatu', shape: 'sneakers', hex: '#F2F0EC', material: 'Kulit', f: 1, w: 2, worn: 15 },
    { id: 'i15', name: 'Loafers Kulit Cognac', cat: 'Sepatu', shape: 'loafers', hex: '#854D27', material: 'Kulit penuh', f: 2.8, w: 2, worn: 6 },
    { id: 'i16', name: 'Boots Hitam', cat: 'Sepatu', shape: 'boots', hex: '#1E1B1A', material: 'Kulit suede', f: 2, w: 3, worn: 3 },
    { id: 'i17', name: 'Tote Kanvas Pasir', cat: 'Aksesori', shape: 'bag', hex: '#D8CBB0', material: 'Kanvas tebal', f: 1.5, w: 2, worn: 10 },
    { id: 'i18', name: 'Jam Strap Kulit', cat: 'Aksesori', shape: 'watch', hex: '#854D27', material: 'Kulit & baja', f: 2.5, w: 2, worn: 9 },
  ];

  let items = lsGet('oto-wardrobe-v1', null) || DEFAULT_ITEMS.map((i) => ({ ...i }));
  let savedLooks = lsGet('oto-looks-v1', []);
  const saveItems = () => lsSet('oto-wardrobe-v1', items);
  const saveLooks = () => lsSet('oto-looks-v1', savedLooks);

  /* ---------- Colour utilities ---------- */
  function hexRGB(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgbHex(r, g, b) {
    return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  }
  function shade(h, a) {
    const [r, g, b] = hexRGB(h);
    return a < 0 ? rgbHex(r * (1 + a), g * (1 + a), b * (1 + a)) : rgbHex(r + (255 - r) * a, g + (255 - g) * a, b + (255 - b) * a);
  }
  function lum(h) { const [r, g, b] = hexRGB(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; }
  function hslOf(h) {
    const [r, g, b] = hexRGB(h).map((v) => v / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, L = (mx + mn) / 2;
    let H = 0, S = 0;
    if (d) {
      S = d / (1 - Math.abs(2 * L - 1));
      if (mx === r) H = ((g - b) / d) % 6; else if (mx === g) H = (b - r) / d + 2; else H = (r - g) / d + 4;
      H *= 60; if (H < 0) H += 360;
    }
    return { h: H, s: S, l: L };
  }
  function colorGroup(hex) {
    const { h, s, l } = hslOf(hex);
    if (l > 0.82) return 'Putih';
    if (s > 0.2 && h >= 195 && h <= 265 && l < 0.8) return 'Biru';
    if (s > 0.12 && h >= 55 && h <= 165 && l < 0.7) return 'Hijau';
    if (l < 0.26) return 'Gelap';
    return 'Netral';
  }
  const GROUP_LABEL = { Putih: 'Putih & Krem', Biru: 'Biru & Navy', Netral: 'Cokelat, Pasir & Taupe', Gelap: 'Hitam & Charcoal', Hijau: 'Olive' };
  const isNeutral = (g) => g === 'Putih' || g === 'Gelap' || g === 'Netral';

  /* ---------- Flat-lay garment illustrations ---------- */
  function garmentSVG(shape, hex, cls) {
    cls = cls || 'garment-shadow-sm';
    const light = lum(hex) > 0.55;
    const edge = shade(hex, light ? -0.28 : 0.22);
    const dtl = shade(hex, light ? -0.16 : 0.14);
    const dtl2 = shade(hex, light ? 0.45 : 0.3);
    const P = `fill="${hex}" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"`;
    const L = (extra) => `fill="none" stroke="${dtl}" stroke-linecap="round" ${extra || ''}`;
    let g = '';
    switch (shape) {
      case 'tee':
        g = `<path d="M30 18 L41 13 Q50 22 59 13 L70 18 L91 33 L81 46 L72 40 L72 87 L28 87 L28 40 L19 46 L9 33 Z" ${P}/>
             <path d="M41 13 Q50 22 59 13" ${L('stroke-width="2.4"')}/><path d="M28 82 H72" ${L('stroke-width="1" opacity=".5"')}/>`;
        break;
      case 'polo':
        g = `<path d="M30 18 L41 13 Q50 22 59 13 L70 18 L91 33 L81 46 L72 40 L72 87 L28 87 L28 40 L19 46 L9 33 Z" ${P}/>
             <path d="M41 13 L50 27 L44 31 L35 18 Z" fill="${dtl2}" stroke="${edge}" stroke-width="1" stroke-linejoin="round"/>
             <path d="M59 13 L50 27 L56 31 L65 18 Z" fill="${dtl2}" stroke="${edge}" stroke-width="1" stroke-linejoin="round"/>
             <path d="M50 27 V50" ${L('stroke-width="1.2"')}/><circle cx="50" cy="35" r="1.3" fill="${dtl}"/><circle cx="50" cy="43" r="1.3" fill="${dtl}"/>`;
        break;
      case 'shirt':
        g = `<path d="M32 14 L42 11 Q50 17 58 11 L68 14 L92 60 L82 64 L70 36 L70 88 L30 88 L30 36 L18 64 L8 60 Z" ${P}/>
             <path d="M42 11 L50 24 L44 27 L35 15 Z" fill="${dtl2}" stroke="${edge}" stroke-width="1" stroke-linejoin="round"/>
             <path d="M58 11 L50 24 L56 27 L65 15 Z" fill="${dtl2}" stroke="${edge}" stroke-width="1" stroke-linejoin="round"/>
             <path d="M50 24 V88" ${L('stroke-width="1"')}/>
             ${[34, 46, 58, 70, 80].map((y) => `<circle cx="50" cy="${y}" r="1.3" fill="${dtl}"/>`).join('')}
             <path d="M12 58 L22 62 M88 58 L78 62" ${L('stroke-width="1"')}/>`;
        break;
      case 'sweater':
        g = `<path d="M30 16 L42 13 Q50 20 58 13 L70 16 L94 64 L82 70 L72 42 L72 88 L28 88 L28 42 L18 70 L6 64 Z" ${P}/>
             <path d="M42 13 Q50 21 58 13" ${L('stroke-width="3"')}/>
             <rect x="28" y="80" width="44" height="8" fill="${dtl}" opacity=".35"/>
             ${[38, 44, 56, 62].map((x) => `<path d="M${x} 28 V78" ${L('stroke-width="1" opacity=".3"')}/>`).join('')}`;
        break;
      case 'trousers':
        g = `<path d="M30 10 H70 L75 91 H54 L50 40 L46 91 H25 Z" ${P}/>
             <path d="M30 17 H70" ${L('stroke-width="1.2"')}/><path d="M50 17 V40" ${L('stroke-width="1"')}/>
             <path d="M32 18 Q38 28 40 36 M68 18 Q62 28 60 36" ${L('stroke-width="1"')}/>`;
        break;
      case 'shorts':
        g = `<path d="M28 14 H72 L79 60 H54 L50 36 L46 60 H21 Z" ${P}/>
             <path d="M28 21 H72" ${L('stroke-width="1.2"')}/><path d="M50 21 V36" ${L('stroke-width="1"')}/>`;
        break;
      case 'blazer':
        g = `<path d="M29 10 L42 8 L50 28 L58 8 L71 10 L93 62 L83 68 L73 40 L73 90 L27 90 L27 40 L17 68 L7 62 Z" ${P}/>
             <path d="M42 8 L50 28 L41 50 L33 24 Z" fill="${dtl2}" stroke="${edge}" stroke-width="1.1" stroke-linejoin="round"/>
             <path d="M58 8 L50 28 L59 50 L67 24 Z" fill="${dtl2}" stroke="${edge}" stroke-width="1.1" stroke-linejoin="round"/>
             <circle cx="50" cy="58" r="1.8" fill="${dtl}"/><path d="M32 70 H42 M58 70 H68" ${L('stroke-width="1.2"')}/>`;
        break;
      case 'jacket':
        g = `<path d="M28 12 L42 9 Q50 15 58 9 L72 12 L94 60 L84 66 L74 40 L74 88 L26 88 L26 40 L16 66 L6 60 Z" ${P}/>
             <path d="M42 9 Q50 15 58 9" ${L('stroke-width="3"')}/>
             <path d="M50 14 V88" ${L('stroke-width="1.6" stroke-dasharray="2 1.5"')}/>
             <path d="M32 62 H42 M58 62 H68" ${L('stroke-width="1.4"')}/>
             <rect x="26" y="80" width="48" height="8" fill="${dtl}" opacity=".35"/>`;
        break;
      case 'sneakers':
        g = `<path d="M8 60 Q8 46 22 44 L34 42 Q44 34 54 42 L68 50 Q93 52 93 66 L93 71 L8 71 Z" ${P}/>
             <path d="M7 68 H94 V77 Q94 79 91 79 H10 Q7 79 7 77 Z" fill="#EEE9E0" stroke="#BDB5A6" stroke-width="1.2"/>
             <path d="M40 44 L46 50 M46 40 L52 46 M52 42 L58 48" fill="none" stroke="${dtl2}" stroke-width="1.8" stroke-linecap="round"/>
             <path d="M68 50 Q80 56 80 70" ${L('stroke-width="1.2"')}/>`;
        break;
      case 'loafers':
        g = `<path d="M9 58 Q12 44 30 44 L46 47 Q62 54 80 54 Q93 56 93 66 L93 72 L9 72 Z" ${P}/>
             <path d="M9 72 H36 V78 H9 Z" fill="${dtl}" stroke="${edge}" stroke-width="1"/>
             <path d="M9 72 H93 V75 H9 Z" fill="#2B2420"/>
             <path d="M44 47 Q50 60 62 54" ${L('stroke-width="1.6"')}/><path d="M14 52 Q26 42 42 49" ${L('stroke-width="1.2"')}/>`;
        break;
      case 'boots':
        g = `<path d="M26 12 H55 V44 Q72 46 88 56 Q95 60 95 70 V78 H22 Z" ${P}/>
             <path d="M22 78 V70 H44 V78 Z" fill="${dtl}" stroke="${edge}" stroke-width="1"/>
             <path d="M22 74 H95" ${L('stroke-width="1.2"')}/><path d="M30 12 V6 H38 V12" ${L('stroke-width="1.6"')}/>
             <path d="M26 22 H55 M26 30 H55 M26 38 H55" ${L('stroke-width="1.2"')}/>`;
        break;
      case 'bag':
        g = `<path d="M34 38 Q34 10 50 10 Q66 10 66 38" fill="none" stroke="${edge}" stroke-width="3" stroke-linecap="round"/>
             <path d="M16 36 H84 L90 90 H10 Z" ${P}/>
             <path d="M16 36 H84" ${L('stroke-width="1.4"')}/><rect x="42" y="52" width="16" height="10" rx="1" fill="${dtl2}" stroke="${edge}" stroke-width="1"/>`;
        break;
      case 'watch':
        g = `<path d="M40 4 H60 L62 38 H38 Z" ${P}/><path d="M38 62 H62 L60 96 H40 Z" ${P}/>
             <circle cx="50" cy="50" r="17" fill="#EFEAE0" stroke="#A89F91" stroke-width="2"/>
             <path d="M50 50 V40 M50 50 L58 54" fill="none" stroke="#2B2724" stroke-width="1.8" stroke-linecap="round"/>
             <circle cx="46" cy="82" r="1.1" fill="${dtl}"/><circle cx="54" cy="82" r="1.1" fill="${dtl}"/>`;
        break;
      default:
        g = `<rect x="20" y="20" width="60" height="60" rx="8" ${P}/>`;
    }
    return `<svg viewBox="0 0 100 100" class="${cls}" style="width:100%;height:100%;display:block;overflow:visible" aria-hidden="true">${g}</svg>`;
  }

  function placeHTML(p, o) {
    o = o || {};
    const tag = o.tag || 'div';
    const cls = 'flat-item' + (o.cls ? ' ' + o.cls : '');
    const attrs = (o.attrs || '') + (tag === 'button' ? ` type="button" aria-label="${esc(p.name)}"` : '');
    const style = `left:${p.x}%;top:${p.y}%;width:${p.w}%;z-index:${p.z || 1};transform:translate(-50%,-50%) rotate(${p.r || 0}deg)`;
    return `<${tag} class="${cls}" ${attrs} style="${style}">${garmentSVG(p.shape, p.hex)}</${tag}>`;
  }
  const lookThumb = (pl) => `<div class="relative w-full overflow-hidden bg-sand rounded-xl" style="aspect-ratio:4/3">${pl.map((p) => placeHTML(p)).join('')}</div>`;

  /* ---------- Toasts ---------- */
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast px-4 py-2.5 rounded-full bg-espresso text-linen text-xs font-semibold shadow-pill';
    el.textContent = msg;
    $('toast-container').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 2400);
  }

  /* ============================================================
     TABS
     ============================================================ */
  const TABS = ['wardrobe', 'stylist', 'canvas', 'packing'];
  function showTab(name) {
    if (!TABS.includes(name)) name = 'wardrobe';
    document.querySelectorAll('.tab-section').forEach((s) => {
      const on = s.id === 'tab-' + name;
      s.classList.toggle('hidden', !on);
      if (on) { s.classList.remove('fade-in'); void s.offsetWidth; s.classList.add('fade-in'); }
    });
    TABS.forEach((t) => {
      const on = t === name;
      $('nav-' + t).className = 'nav-btn px-4 py-2 rounded-full text-xs font-semibold transition-all ' + (on ? 'bg-espresso text-linen shadow-pill' : 'text-stoneMuted hover:text-espresso');
      $('m-nav-' + t).className = 'm-nav-btn whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ' + (on ? 'bg-espresso text-linen' : 'bg-white border border-sandDark text-stoneMuted');
    });
    state.tab = name;
  }
  function switchTab(name) {
    try { if (location.hash.slice(1) !== name) location.hash = name; } catch (e) {}
    showTab(name);
    window.scrollTo({ top: 0 });
  }

  /* ============================================================
     TAB 1: WARDROBE
     ============================================================ */
  const state = { tab: 'wardrobe', cat: 'Semua', pickCat: 'Semua', occ: 'kampus', stylist: null, canvas: [], sel: null, confirmDelete: null };

  function renderCategoryPills() {
    const cats = ['Semua', ...CATS];
    $('wardrobe-category-pills').innerHTML = cats.map((c) => {
      const n = c === 'Semua' ? items.length : items.filter((i) => i.cat === c).length;
      const on = state.cat === c;
      return `<button onclick="setWardrobeCat('${c}')" class="px-4 py-2 rounded-full text-xs font-semibold transition-all ${on ? 'bg-espresso text-linen' : 'bg-white border border-sandDark text-stoneMuted hover:text-espresso'}">${c} <span class="opacity-60">${n}</span></button>`;
    }).join('');
  }
  function setWardrobeCat(c) { state.cat = c; renderCategoryPills(); renderWardrobe(); }

  function renderWardrobe() {
    const q = $('wardrobe-search').value.trim().toLowerCase();
    const col = $('wardrobe-color-filter').value;
    const list = items.filter((i) =>
      (state.cat === 'Semua' || i.cat === state.cat) &&
      (col === 'Semua' || colorGroup(i.hex) === col) &&
      (!q || (i.name + ' ' + i.material + ' ' + SHAPES[i.shape].label).toLowerCase().includes(q)));
    $('wardrobe-grid').innerHTML = list.length ? list.map((i) => `
      <button onclick="openItemDetail('${i.id}')" class="group text-left bg-white rounded-2xl border border-sandDark p-3 hover:border-espresso/30 hover:shadow-editorial transition-all min-w-0">
        <div class="aspect-square bg-sand/70 rounded-xl p-5 flex items-center justify-center">${garmentSVG(i.shape, i.hex, 'garment-shadow')}</div>
        <div class="mt-3 min-w-0">
          <p class="text-xs font-semibold text-espresso leading-snug">${esc(i.name)}</p>
          <p class="text-[11px] text-stoneMuted mt-1 flex items-center gap-1.5">
            <span class="inline-block w-2.5 h-2.5 rounded-full border border-black/10 shrink-0" style="background:${i.hex}"></span>
            <span class="truncate">${esc(i.cat)} · ${esc(i.material || SHAPES[i.shape].label)}</span>
          </p>
          <p class="text-[11px] text-stoneMuted mt-0.5">Dipakai ${i.worn}×</p>
        </div>
      </button>`).join('') :
      `<div class="col-span-full text-center py-16 text-sm text-stoneMuted">Tidak ada pakaian yang cocok dengan filter ini. Ubah kata kunci atau pilih kategori lain.</div>`;
  }

  function countBy(cat) { return items.filter((i) => i.cat === cat).length; }
  function updateStats() {
    $('stat-total-items').textContent = items.length;
    const combos = Math.max(1, countBy('Atasan')) * Math.max(1, countBy('Bawahan')) * Math.max(1, countBy('Sepatu')) * (countBy('Luaran') + 1);
    $('stat-combos').textContent = combos + ' Look';
    const most = items.slice().sort((a, b) => b.worn - a.worn)[0];
    $('stat-most-worn').textContent = most ? most.name : '-';
    const ratio = items.length ? items.filter((i) => ['Putih', 'Gelap', 'Netral', 'Biru'].includes(colorGroup(i.hex))).length / items.length : 0;
    const bal = (Math.min(1, countBy('Atasan') / 4) + Math.min(1, countBy('Bawahan') / 3) + Math.min(1, countBy('Luaran') / 2) + Math.min(1, countBy('Sepatu') / 2)) / 4;
    const score = Math.round(50 + ratio * 25 + bal * 25);
    const label = score >= 90 ? 'Sangat Serbaguna' : score >= 75 ? 'Serbaguna' : 'Perlu Dilengkapi';
    const el = $('stat-score');
    el.textContent = score + '% ' + label;
    el.className = 'text-xs font-semibold inline-block px-2 py-0.5 rounded-full mt-1 ' + (score >= 90 ? 'text-emerald-800 bg-emerald-900/10' : score >= 75 ? 'text-cognac bg-cognac/10' : 'text-stoneMuted bg-sand');
  }

  function populateLockSelect() {
    const sel = $('lock-item-select');
    const cur = sel.value;
    sel.innerHTML = '<option value="">Bebas (Pilihkan Semua oleh OTO)</option>' +
      CATS.map((c) => `<optgroup label="${c}">${items.filter((i) => i.cat === c).map((i) => `<option value="${i.id}">${esc(i.name)}</option>`).join('')}</optgroup>`).join('');
    sel.value = items.some((i) => i.id === cur) ? cur : '';
  }

  /* ---------- Item detail ---------- */
  function openModal(id) { const m = $(id); m.classList.remove('hidden'); m.classList.add('flex'); }
  function closeModal(id) { const m = $(id); m.classList.add('hidden'); m.classList.remove('flex'); }
  function openItemDetail(id) {
    const i = items.find((x) => x.id === id); if (!i) return;
    state.confirmDelete = null;
    const grp = colorGroup(i.hex);
    $('detail-body').innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[10px] uppercase tracking-[0.2em] text-cognac font-semibold">${esc(i.cat)} · ${esc(SHAPES[i.shape].label)}</p>
          <h2 class="font-serif text-2xl text-espresso leading-tight mt-1">${esc(i.name)}</h2>
        </div>
        <button onclick="closeDetail()" aria-label="Tutup" class="p-2 rounded-full hover:bg-sand shrink-0"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <div class="mt-4 bg-sand rounded-2xl p-6 mx-auto w-full max-w-[240px] aspect-square">${garmentSVG(i.shape, i.hex, 'garment-shadow')}</div>
      <dl class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
        <div><dt class="text-[11px] text-stoneMuted">Warna</dt><dd class="font-semibold flex items-center gap-1.5 mt-0.5"><span class="inline-block w-3 h-3 rounded-full border border-black/10" style="background:${i.hex}"></span>${GROUP_LABEL[grp]}</dd></div>
        <div><dt class="text-[11px] text-stoneMuted">Bahan</dt><dd class="font-semibold mt-0.5">${esc(i.material || '-')}</dd></div>
        <div><dt class="text-[11px] text-stoneMuted">Tingkat formal</dt><dd class="font-semibold mt-0.5">${FORMAL_LABEL[Math.round(i.f)] || 'Santai'}</dd></div>
        <div><dt class="text-[11px] text-stoneMuted">Ketebalan</dt><dd class="font-semibold mt-0.5">${WARM_LABEL[i.w]}</dd></div>
        <div><dt class="text-[11px] text-stoneMuted">Dipakai</dt><dd class="font-semibold mt-0.5">${i.worn} kali</dd></div>
        <div><dt class="text-[11px] text-stoneMuted">Kode warna</dt><dd class="font-semibold mt-0.5 uppercase">${i.hex}</dd></div>
      </dl>
      <div class="mt-6 grid grid-cols-2 gap-2">
        <button onclick="lockItemFromDetail('${i.id}')" class="py-2.5 rounded-full bg-espresso hover:bg-cognac text-linen text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"><i data-lucide="lock" class="w-3.5 h-3.5"></i>Kunci di Outfit</button>
        <button onclick="addToCanvasFromDetail('${i.id}')" class="py-2.5 rounded-full bg-sand hover:bg-sandDark text-espresso text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"><i data-lucide="sliders-horizontal" class="w-3.5 h-3.5"></i>Ke Kanvas</button>
      </div>
      <button id="detail-delete" onclick="deleteItem('${i.id}')" class="mt-2 w-full py-2.5 rounded-full border border-sandDark text-stoneMuted hover:text-espresso hover:border-espresso/40 text-xs font-semibold transition-colors">Hapus dari Lemari</button>`;
    openModal('detail-modal'); refreshIcons();
  }
  function closeDetail() { closeModal('detail-modal'); }
  function lockItemFromDetail(id) { closeDetail(); $('lock-item-select').value = id; switchTab('stylist'); generateStyledOutfit(); }
  function addToCanvasFromDetail(id) { closeDetail(); addToCanvas(id); switchTab('canvas'); }
  function deleteItem(id) {
    const btn = $('detail-delete');
    if (state.confirmDelete !== id) {
      state.confirmDelete = id;
      btn.textContent = 'Ketuk lagi untuk menghapus';
      btn.className = 'mt-2 w-full py-2.5 rounded-full bg-cognac text-linen text-xs font-semibold transition-colors';
      return;
    }
    items = items.filter((i) => i.id !== id);
    state.canvas = state.canvas.filter((c) => c.id !== id);
    saveItems(); closeDetail(); refreshAll(); toast('Pakaian dihapus dari lemari');
  }

  /* ---------- Add item ---------- */
  const SWATCHES = ['#F4F1EA', '#E8DCC4', '#CDB896', '#A89885', '#854D27', '#6B4A33', '#5C5B3A', '#AFC4DA', '#36496B', '#1F2F4A', '#3A3B3E', '#22201F'];
  function openAddItemModal() {
    $('ai-cat').innerHTML = CATS.map((c) => `<option value="${c}">${c}</option>`).join('');
    $('ai-swatches').innerHTML = SWATCHES.map((h) => `<button type="button" onclick="pickSwatch('${h}')" aria-label="Warna ${h}" class="w-7 h-7 rounded-full border border-black/10" style="background:${h}"></button>`).join('');
    $('ai-name').value = ''; $('ai-material').value = '';
    syncAddShapes(); openModal('add-modal'); refreshIcons();
    setTimeout(() => $('ai-name').focus(), 50);
  }
  function closeAddItemModal() { closeModal('add-modal'); }
  function syncAddShapes() {
    const cat = $('ai-cat').value;
    $('ai-shape').innerHTML = Object.entries(SHAPES).filter(([, v]) => v.cat === cat).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('');
    updateAddPreview();
  }
  function pickSwatch(h) { $('ai-hex').value = h; updateAddPreview(); }
  function updateAddPreview() {
    const hex = $('ai-hex').value;
    $('ai-hex-label').textContent = hex.toUpperCase();
    $('ai-preview').innerHTML = garmentSVG($('ai-shape').value, hex);
  }
  function submitAddItem(e) {
    e.preventDefault();
    const name = $('ai-name').value.trim(); if (!name) return;
    items.push({
      id: 'i' + Date.now().toString(36), name, cat: $('ai-cat').value, shape: $('ai-shape').value, hex: $('ai-hex').value,
      material: $('ai-material').value.trim(), f: +$('ai-formal').value, w: +$('ai-warm').value, worn: 0,
    });
    saveItems(); closeAddItemModal(); refreshAll(); toast(name + ' masuk ke lemari');
  }

  /* ============================================================
     TAB 2: STYLIST
     ============================================================ */
  const OCC = {
    kampus: { label: 'Kuliah & Kantor', icon: 'graduation-cap', desc: 'Rapi, nyaman seharian', f: 2, outer: 0.6,
      prefer: { shirt: 0.7, polo: 0.6, trousers: 0.3, loafers: 0.5, sneakers: 0.3, bag: 0.5 },
      titles: ['Smart-Casual Terstruktur', 'Rapi Tanpa Kaku', 'Seragam Pintar Harian'] },
    santai: { label: 'Santai Akhir Pekan', icon: 'coffee', desc: 'Longgar dan bebas pikir', f: 1.1, outer: 0.35,
      prefer: { tee: 0.8, sneakers: 1.2, shorts: 0.4, jacket: 0.5, bag: 0.4 },
      titles: ['Minggu Pagi Berkopi', 'Kasual Berlapis', 'Santai yang Disengaja'] },
    malam: { label: 'Makan Malam', icon: 'utensils', desc: 'Hangat dan sedikit dressy', f: 2.5, outer: 0.85,
      prefer: { loafers: 1, boots: 0.7, sweater: 0.6, shirt: 0.6, blazer: 0.8, watch: 0.6 },
      titles: ['Malam di Meja Sudut', 'Dressy Tanpa Dasi', 'Hangat dan Tajam'] },
    formal: { label: 'Rapat & Presentasi', icon: 'presentation', desc: 'Tegas dan kredibel', f: 3, outer: 1,
      prefer: { loafers: 1.5, blazer: 1, shirt: 0.9, trousers: 0.6, watch: 0.8 },
      titles: ['Siluet Presentasi', 'Otoritas yang Tenang', 'Rapat Pukul Sembilan'] },
    travel: { label: 'Jalan-Jalan Kota', icon: 'map-pin', desc: 'Ringan dan banyak berjalan', f: 1.3, outer: 0.6,
      prefer: { sneakers: 1.6, bag: 0.9, tee: 0.5, polo: 0.4, jacket: 0.5, boots: -0.8, loafers: -0.4 },
      titles: ['Langkah Panjang', 'Peta di Saku', 'Siap Jalan Seharian'] },
  };

  function renderOccasionCards() {
    $('occasion-cards').innerHTML = Object.entries(OCC).map(([k, o]) => {
      const on = state.occ === k;
      return `<button onclick="setOccasion('${k}')" class="text-left p-3.5 rounded-2xl border transition-all ${on ? 'bg-white border-espresso shadow-card' : 'bg-sand/50 border-sandDark hover:border-espresso/30'}">
        <span class="w-8 h-8 rounded-full flex items-center justify-center ${on ? 'bg-espresso text-linen' : 'bg-white text-cognac'}"><i data-lucide="${o.icon}" class="w-4 h-4"></i></span>
        <span class="block text-xs font-semibold text-espresso mt-2.5">${o.label}</span>
        <span class="block text-[11px] text-stoneMuted mt-0.5">${o.desc}</span>
      </button>`;
    }).join('');
    refreshIcons();
  }
  function setOccasion(k) { state.occ = k; renderOccasionCards(); generateStyledOutfit(); }

  function harmony(it, chosen) {
    const g = colorGroup(it.hex); let s = 0;
    chosen.forEach((c) => {
      const cg = colorGroup(c.hex);
      if (!isNeutral(g) && !isNeutral(cg) && g !== cg) s -= 1.2;
      else if (g === cg && g === 'Gelap') s -= 0.4;
      else if (g === cg && !isNeutral(g)) s -= 0.3;
      else if ((g === 'Biru' && cg === 'Netral') || (g === 'Netral' && cg === 'Biru')) s += 0.2;
      else if ((g === 'Putih' && !isNeutral(cg)) || (cg === 'Putih' && !isNeutral(g))) s += 0.3;
    });
    return s;
  }

  function buildOutfit(occ, locked) {
    const slots = {};
    if (locked) slots[SLOT_OF[locked.cat]] = locked;
    const order = ['top', 'bottom', 'outer', 'shoes', 'acc'];
    const catOf = { top: 'Atasan', bottom: 'Bawahan', outer: 'Luaran', shoes: 'Sepatu', acc: 'Aksesori' };
    order.forEach((slot) => {
      if (slots[slot]) return;
      if (slot === 'outer' && Math.random() > occ.outer) return;
      const pool = items.filter((i) => i.cat === catOf[slot]);
      if (!pool.length) return;
      const chosen = Object.values(slots);
      const best = pool.map((i) => ({
        i, s: -Math.abs(i.f - occ.f) * 1.4 + (occ.prefer[i.shape] || 0) + harmony(i, chosen) + Math.random() * 0.7,
      })).sort((a, b) => b.s - a.s)[0];
      slots[slot] = best.i;
    });
    return slots;
  }

  function computePlacements(sl) {
    const out = [];
    const add = (it, x, y, w, r, z) => { if (it) out.push({ id: it.id, name: it.name, shape: it.shape, hex: it.hex, x, y, w, r, z }); };
    if (sl.outer) {
      add(sl.outer, 70, 29, 36, -3, 1); add(sl.top, 29, 29, 35, 2, 2); add(sl.bottom, 29, 74, 35, -1, 2);
      add(sl.shoes, 70, 72, 31, 4, 2); add(sl.acc, 50, 52, 16, -6, 3);
    } else {
      add(sl.top, 30, 29, 36, 2, 2); add(sl.bottom, 30, 74, 36, -1, 2);
      add(sl.shoes, 71, 72, 32, 4, 2); add(sl.acc, 71, 29, 28, -6, 2);
    }
    return out;
  }

  const TRICKS = {
    tee: 'Masukkan bagian depan kaos ke dalam celana (half-tuck) agar pinggang terlihat jelas dan siluet tidak boxy.',
    polo: 'Buka satu kancing polo saja dan tegakkan kerahnya dengan rapi, jangan dilipat keluar.',
    shirt: 'Gulung lengan dua lipatan sampai di bawah siku, lalu biarkan satu kancing teratas terbuka.',
    sweater: 'Tarik sedikit ujung kemeja atau kaos dalam keluar dari bawah sweater untuk lapisan yang disengaja.',
    trousers: 'Pastikan ujung celana menyentuh bagian atas sepatu dengan satu lipatan ringan, bukan menumpuk.',
    shorts: 'Pilih panjang tepat di atas lutut dan padukan dengan atasan yang jatuh di bawah ikat pinggang.',
    blazer: 'Kancingkan hanya kancing pertama saat berdiri dan lepas saat duduk.',
    jacket: 'Biarkan resleting terbuka separuh agar lapisan dalam terlihat dan tampilan tidak kaku.',
    sneakers: 'Jaga sol putih tetap bersih; itu detail kecil yang membuat seluruh tampilan terasa baru.',
    loafers: 'Pakai kaus kaki no-show supaya pergelangan kaki terlihat dan langkah terasa lebih ringan.',
    boots: 'Biarkan ujung celana jatuh di atas boots, jangan dimasukkan, supaya siluet tetap lurus.',
    bag: 'Isi tas secukupnya agar bentuknya tetap tegak, dan bawa satu tas saja.',
    watch: 'Cukup satu aksesori di pergelangan tangan agar jam tetap jadi titik fokus.',
  };

  function buildGuide(sl, occ) {
    const order = ['outer', 'top', 'bottom', 'shoes', 'acc'].map((s) => sl[s]).filter(Boolean);
    const tricks = order.slice(0, 3).map((i) => TRICKS[i.shape]);
    if (tricks.length < 3 && sl.shoes) tricks.push(TRICKS[sl.shoes.shape]);

    const parts = ['top', 'bottom', 'outer', 'shoes'].map((s) => sl[s]).filter(Boolean);
    const accents = parts.filter((p) => !isNeutral(colorGroup(p.hex)));
    const avgF = parts.reduce((a, p) => a + p.f, 0) / (parts.length || 1);
    const level = avgF < 1.6 ? 'santai' : avgF < 2.6 ? 'smart-casual' : 'formal';
    let why = '';
    if (sl.top && sl.bottom) {
      why += `${sl.top.name} dan ${sl.bottom.name} ` + (accents.length ? `dipadukan dengan ${accents[0].name.toLowerCase()} sebagai satu-satunya aksen, sehingga mata punya satu titik fokus. ` : 'berada di keluarga warna netral, jadi mudah dipadukan tanpa terlihat membosankan. ');
    }
    if (sl.shoes) why += `${sl.shoes.name} menjaga tampilan tetap ${level}, sesuai agenda ${occ.label.toLowerCase()}. `;
    if (sl.outer) why += `${sl.outer.name} menambah lapisan sehingga komposisi terasa lebih utuh.`;

    const checks = [
      `Bahu dan lengan ${sl.outer ? sl.outer.name.toLowerCase() : sl.top ? sl.top.name.toLowerCase() : 'atasan'} pas, tidak turun dan tidak menyempit.`,
      'Ujung celana tidak menumpuk dan tidak menggantung terlalu tinggi.',
      'Paling banyak dua warna dominan, sisanya netral.',
      `Sepatu bersih dan sesuai untuk ${occ.label.toLowerCase()}.`,
    ];
    return { tricks, why: why.trim(), checks };
  }

  function generateStyledOutfit() {
    if (!items.length) return;
    const occ = OCC[state.occ];
    const lockId = $('lock-item-select').value;
    const locked = items.find((i) => i.id === lockId) || null;
    const slots = buildOutfit(occ, locked);
    const title = occ.titles[Math.floor(Math.random() * occ.titles.length)];
    state.stylist = { occ: state.occ, title, slots, placements: computePlacements(slots) };
    renderStylist();
  }

  function renderStylist() {
    const s = state.stylist; if (!s) return;
    const occ = OCC[s.occ];
    $('stylist-occasion-tag').textContent = occ.label;
    $('stylist-look-title').textContent = s.title;
    $('stylist-flatlay-stage').innerHTML = s.placements.map((p) => placeHTML(p, { tag: 'button', cls: 'stage-item', attrs: `onclick="openItemDetail('${p.id}')"` })).join('');
    const g = buildGuide(s.slots, occ);
    $('guide-tricks').innerHTML = g.tricks.map((t) => `<li class="flex gap-2"><span class="mt-1.5 w-1 h-1 rounded-full bg-cognac shrink-0"></span><span>${esc(t)}</span></li>`).join('');
    $('guide-why').textContent = g.why;
    $('guide-mirror-check').innerHTML = g.checks.map((c, i) => `<label class="check-row flex items-start gap-2.5 text-xs text-espresso/90 leading-relaxed cursor-pointer"><input type="checkbox" id="mc-${i}" class="mt-0.5 w-3.5 h-3.5 shrink-0" style="accent-color:#854D27"><span>${esc(c)}</span></label>`).join('');
  }

  function markOutfitAsWorn() {
    const s = state.stylist; if (!s) return;
    Object.values(s.slots).forEach((it) => { const m = items.find((i) => i.id === it.id); if (m) m.worn++; });
    saveItems(); updateStats(); renderWardrobe(); renderPackingIfReady();
    toast('Outfit dicatat sebagai dipakai hari ini');
  }

  function saveCurrentStylistLook() {
    const s = state.stylist; if (!s) return;
    addSavedLook(s.title, OCC[s.occ].label, s.placements);
  }

  function sendCurrentOutfitToCanvas() {
    const s = state.stylist; if (!s) return;
    state.canvas = s.placements.map((p) => ({ ...p, uid: uid() }));
    state.sel = null;
    $('canvas-title').value = s.title; updateCanvasTitle();
    renderCanvas(); switchTab('canvas');
    toast('Outfit dikirim ke Kanvas Look');
  }

  /* ============================================================
     TAB 3: CANVAS
     ============================================================ */
  function renderCanvasPicker() {
    const cats = ['Semua', ...CATS];
    $('canvas-picker-cats').innerHTML = cats.map((c) => {
      const on = state.pickCat === c;
      return `<button onclick="setPickCat('${c}')" class="whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all ${on ? 'bg-espresso text-linen' : 'bg-sand text-stoneMuted hover:text-espresso'}">${c}</button>`;
    }).join('');
    const list = items.filter((i) => state.pickCat === 'Semua' || i.cat === state.pickCat);
    $('canvas-picker-grid').innerHTML = list.map((i) => `
      <button onclick="addToCanvas('${i.id}')" class="text-left bg-linen hover:bg-sand rounded-xl border border-sandDark p-2 transition-colors min-w-0">
        <div class="aspect-square p-2">${garmentSVG(i.shape, i.hex)}</div>
        <p class="text-[11px] font-semibold text-espresso leading-snug mt-1 truncate">${esc(i.name)}</p>
      </button>`).join('');
  }
  function setPickCat(c) { state.pickCat = c; renderCanvasPicker(); }

  function nextZ() { return state.canvas.reduce((m, c) => Math.max(m, c.z || 1), 1) + 1; }
  function addToCanvas(id) {
    const i = items.find((x) => x.id === id); if (!i) return;
    const jitter = () => (Math.random() - 0.5) * 16;
    const c = { uid: uid(), id: i.id, name: i.name, shape: i.shape, hex: i.hex, x: 50 + jitter(), y: 55 + jitter(), w: i.cat === 'Aksesori' ? 18 : i.cat === 'Sepatu' ? 26 : 32, r: 0, z: nextZ() };
    state.canvas.push(c); state.sel = c.uid; renderCanvas();
    toast(i.name + ' ditambahkan ke kanvas');
  }

  function renderCanvas() {
    $('canvas-items').innerHTML = state.canvas.map((c) => placeHTML(c, { cls: 'canvas-item' + (c.uid === state.sel ? ' is-selected' : ''), attrs: `data-uid="${c.uid}"` })).join('');
    const empty = $('canvas-empty');
    empty.classList.toggle('hidden', state.canvas.length > 0);
    empty.classList.toggle('flex', state.canvas.length === 0);
    syncControls();
  }
  function getC(u) { return state.canvas.find((c) => c.uid === u); }
  function markSelected() {
    document.querySelectorAll('#canvas-items .canvas-item').forEach((el) => el.classList.toggle('is-selected', el.dataset.uid === state.sel));
    syncControls();
  }
  function syncControls() {
    const c = getC(state.sel);
    const size = $('canvas-size'), rot = $('canvas-rot');
    size.disabled = rot.disabled = !c;
    if (c) { size.value = c.w; rot.value = c.r || 0; $('canvas-sel-name').textContent = c.name; }
    else { $('canvas-sel-name').textContent = 'Pilih satu item di kanvas untuk mengatur'; }
  }
  function applyCanvasControls() {
    const c = getC(state.sel); if (!c) return;
    c.w = +$('canvas-size').value; c.r = +$('canvas-rot').value;
    const el = document.querySelector(`#canvas-items [data-uid="${c.uid}"]`);
    if (el) { el.style.width = c.w + '%'; el.style.transform = `translate(-50%,-50%) rotate(${c.r}deg)`; }
  }
  function bringSelectedToFront() {
    const c = getC(state.sel); if (!c) return;
    c.z = nextZ();
    const el = document.querySelector(`#canvas-items [data-uid="${c.uid}"]`); if (el) el.style.zIndex = c.z;
  }
  function removeSelectedFromCanvas() {
    if (!state.sel) return;
    state.canvas = state.canvas.filter((c) => c.uid !== state.sel); state.sel = null; renderCanvas();
  }
  function clearManualCanvas() { state.canvas = []; state.sel = null; renderCanvas(); toast('Kanvas dibersihkan'); }
  function updateCanvasTitle() { $('canvas-cover-title').textContent = $('canvas-title').value.trim() || 'Look Tanpa Judul'; }

  function saveManualCanvasLook() {
    if (!state.canvas.length) { toast('Tambahkan pakaian ke kanvas terlebih dahulu'); return; }
    const title = $('canvas-title').value.trim() || 'Look Tanpa Judul';
    addSavedLook(title, 'Kanvas Manual', state.canvas.map(({ id, name, shape, hex, x, y, w, r, z }) => ({ id, name, shape, hex, x, y, w, r, z })));
  }

  function initCanvasDrag() {
    const cv = $('look-canvas');
    let drag = null;
    cv.addEventListener('pointerdown', (e) => {
      const t = e.target.closest('.canvas-item');
      if (!t) { state.sel = null; markSelected(); return; }
      const c = getC(t.dataset.uid); if (!c) return;
      state.sel = c.uid; markSelected();
      drag = { c, el: t, sx: e.clientX, sy: e.clientY, ox: c.x, oy: c.y, rect: cv.getBoundingClientRect() };
      try { t.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const nx = drag.ox + ((e.clientX - drag.sx) / drag.rect.width) * 100;
      const ny = drag.oy + ((e.clientY - drag.sy) / drag.rect.height) * 100;
      drag.c.x = Math.max(4, Math.min(96, nx)); drag.c.y = Math.max(4, Math.min(96, ny));
      drag.el.style.left = drag.c.x + '%'; drag.el.style.top = drag.c.y + '%';
    });
    const end = () => { drag = null; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    document.addEventListener('keydown', (e) => {
      if (state.tab !== 'canvas' || !state.sel) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (/INPUT|SELECT|TEXTAREA/.test(tag)) return;
      if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removeSelectedFromCanvas(); }
    });
  }

  /* ============================================================
     SAVED LOOKS
     ============================================================ */
  function addSavedLook(title, occ, placements) {
    const date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    savedLooks.unshift({ id: uid(), title, occ, date, placements: JSON.parse(JSON.stringify(placements)) });
    saveLooks(); renderSaved(); toast('Look disimpan ke koleksi');
  }
  function renderSaved() {
    $('saved-count-badge').textContent = savedLooks.length;
    $('saved-list').innerHTML = savedLooks.length ? savedLooks.map((l) => `
      <article class="bg-white rounded-2xl border border-sandDark p-3">
        ${lookThumb(l.placements)}
        <div class="mt-3 flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h4 class="font-serif text-lg text-espresso leading-tight">${esc(l.title)}</h4>
            <p class="text-[11px] text-stoneMuted mt-0.5">${esc(l.occ)} · ${esc(l.date)}</p>
          </div>
          <button onclick="deleteLook('${l.id}')" aria-label="Hapus look" class="p-1.5 rounded-full hover:bg-sand text-stoneMuted shrink-0"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        </div>
        <button onclick="openLookInCanvas('${l.id}')" class="mt-3 w-full py-2 rounded-full bg-sand hover:bg-sandDark text-espresso text-xs font-semibold transition-colors">Buka di Kanvas Look</button>
      </article>`).join('') :
      `<div class="text-center py-16 px-6">
        <div class="w-12 h-12 mx-auto rounded-full bg-sand text-cognac flex items-center justify-center"><i data-lucide="bookmark" class="w-5 h-5"></i></div>
        <p class="font-serif text-xl text-espresso mt-4">Belum ada look tersimpan</p>
        <p class="text-xs text-stoneMuted mt-1.5 leading-relaxed">Tekan Simpan Look di Rekomendasi Outfit atau Kanvas Look, dan hasilnya muncul di sini.</p>
      </div>`;
    refreshIcons();
  }
  function openSavedDrawer() { renderSaved(); $('saved-drawer').classList.remove('hidden'); }
  function closeSavedDrawer() { $('saved-drawer').classList.add('hidden'); }
  function deleteLook(id) { savedLooks = savedLooks.filter((l) => l.id !== id); saveLooks(); renderSaved(); }
  function openLookInCanvas(id) {
    const l = savedLooks.find((x) => x.id === id); if (!l) return;
    state.canvas = l.placements.map((p) => ({ ...p, uid: uid() })); state.sel = null;
    $('canvas-title').value = l.title; updateCanvasTitle();
    closeSavedDrawer(); renderCanvas(); switchTab('canvas');
  }

  /* ============================================================
     TAB 4: PACKING
     ============================================================ */
  const pack = { dest: 'Yogyakarta', days: 4, trip: 'kota', climate: 'panas', laundry: false };
  const packChecked = new Set();
  const TRIPS = { kota: 'Liburan Kota', bisnis: 'Dinas / Bisnis', alam: 'Alam & Petualangan' };
  const CLIMATES = { panas: 'Panas', sedang: 'Sedang', dingin: 'Dingin' };

  function renderPackPills() {
    $('pk-trip').innerHTML = Object.entries(TRIPS).map(([k, v]) => `<button type="button" onclick="pack.trip='${k}'; renderPackPills(); renderPacking()" class="px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${pack.trip === k ? 'bg-espresso text-linen' : 'bg-linen border border-sandDark text-stoneMuted hover:text-espresso'}">${v}</button>`).join('');
    $('pk-climate').innerHTML = Object.entries(CLIMATES).map(([k, v]) => `<button type="button" onclick="pack.climate='${k}'; renderPackPills(); renderPacking()" class="px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${pack.climate === k ? 'bg-espresso text-linen' : 'bg-linen border border-sandDark text-stoneMuted hover:text-espresso'}">${v}</button>`).join('');
  }

  function buildPackingList() {
    const tf = { kota: 1.6, bisnis: 2.7, alam: 1.1 }[pack.trip];
    const cw = { panas: 1, sedang: 2, dingin: 3 }[pack.climate];
    const eff = pack.laundry ? Math.min(pack.days, 5) : Math.min(pack.days, 8);
    const score = (i) => {
      let s = -Math.abs(i.f - tf) * 1.1 - Math.abs(i.w - cw) * 1.0 + (isNeutral(colorGroup(i.hex)) ? 0.4 : 0) + Math.min(i.worn, 20) * 0.02;
      if (pack.climate === 'panas') { if (i.shape === 'shorts' && pack.trip !== 'bisnis') s += 0.6; if (i.shape === 'boots') s -= 1.5; if (i.shape === 'sweater') s -= 2; }
      if (pack.trip === 'alam') { if (i.shape === 'sneakers') s += 1; if (i.shape === 'boots') s += 0.5; }
      if (pack.trip === 'bisnis') { if (i.shape === 'loafers') s += 1.2; if (i.shape === 'blazer') s += 0.8; }
      return s;
    };
    const take = (cat, n) => items.filter((i) => i.cat === cat).map((i) => ({ i, s: score(i) })).sort((a, b) => b.s - a.s).slice(0, Math.max(0, n)).map((x) => x.i);
    const nTops = Math.max(2, Math.min(8, Math.round(eff * 0.8)));
    const nBottoms = Math.max(1, Math.min(3, Math.ceil(nTops / 2.5)));
    const nOuter = pack.climate === 'dingin' ? 2 : pack.climate === 'sedang' ? 1 : pack.trip === 'bisnis' ? 1 : 0;
    const nShoes = pack.days <= 3 ? 1 : 2;
    const nAcc = pack.days > 3 ? 2 : 1;
    return {
      Atasan: take('Atasan', nTops), Bawahan: take('Bawahan', nBottoms), Luaran: take('Luaran', nOuter),
      Sepatu: take('Sepatu', nShoes), Aksesori: take('Aksesori', nAcc),
    };
  }

  function essentialsList() {
    const base = ['Dokumen & tiket', 'Dompet & kartu identitas', 'Pengisi daya & power bank', 'Perlengkapan mandi', 'Obat pribadi'];
    const extra = { kota: ['Payung lipat', 'Kartu transportasi'], bisnis: ['Laptop & pengisi daya', 'Kartu nama'], alam: ['Botol minum', 'Jas hujan ringan', 'P3K kecil'] }[pack.trip];
    const clim = { panas: ['Tabir surya', 'Topi'], sedang: [], dingin: ['Kaus kaki tebal', 'Pelembap bibir'] }[pack.climate];
    return [...base, ...extra, ...clim];
  }

  let packReady = false;
  function renderPackingIfReady() { if (packReady) renderPacking(); }
  function renderPacking() {
    packReady = true;
    $('pk-days-label').textContent = pack.days + ' hari';
    const list = buildPackingList();
    const all = Object.values(list).flat();
    const looks = Math.max(1, list.Atasan.length) * Math.max(1, list.Bawahan.length) * Math.max(1, list.Sepatu.length) * (list.Luaran.length + 1);
    const kg = all.reduce((a, i) => a + (SHAPES[i.shape].kg || 0.3), 0);
    $('pk-stat-pieces').textContent = all.length;
    $('pk-stat-looks').textContent = looks + ' Look';
    $('pk-stat-weight').textContent = kg.toFixed(1).replace('.', ',') + ' kg';
    $('pk-title').textContent = 'Daftar Pakaian' + (pack.dest.trim() ? ' · ' + pack.dest.trim() : '');

    const essentials = essentialsList();
    const keys = [...all.map((i) => i.id), ...essentials.map((e) => 'e:' + e)];
    const done = keys.filter((k) => packChecked.has(k)).length;
    $('pk-progress-text').textContent = done + ' dari ' + keys.length + ' siap';
    $('pk-progress-bar').style.width = (keys.length ? (done / keys.length) * 100 : 0) + '%';

    const rewear = pack.laundry ? 'Karena ada laundry, cukup bawa untuk 5 hari pemakaian.' : pack.days > 8 ? 'Untuk perjalanan panjang, bawa untuk 8 hari lalu pakai ulang bawahan setiap 2 sampai 3 hari.' : 'Pakai ulang bawahan setiap 2 sampai 3 hari dan ganti atasan setiap hari.';
    $('pk-tip').textContent = `Dengan ${list.Atasan.length} atasan, ${list.Bawahan.length} bawahan, dan ${list.Sepatu.length} sepatu, Anda bisa membuat ${looks} look. ${rewear}`;

    $('pk-list').innerHTML = CATS.filter((c) => list[c].length).map((c) => `
      <div>
        <h4 class="text-[11px] font-bold uppercase tracking-wider text-cognac mb-2">${c} <span class="text-stoneMuted font-semibold">· ${list[c].length}</span></h4>
        <div class="flex flex-col gap-1.5">
          ${list[c].map((i) => `
            <label class="check-row flex items-center gap-3 p-2 rounded-xl hover:bg-linen cursor-pointer">
              <input type="checkbox" ${packChecked.has(i.id) ? 'checked' : ''} onchange="togglePack('${i.id}', this.checked)" class="w-4 h-4 shrink-0" style="accent-color:#854D27">
              <span class="w-10 h-10 shrink-0 bg-sand rounded-lg p-1.5">${garmentSVG(i.shape, i.hex)}</span>
              <span class="min-w-0 text-xs"><span class="block font-semibold">${esc(i.name)}</span></span>
              <span class="ml-auto text-[11px] text-stoneMuted whitespace-nowrap">${(SHAPES[i.shape].kg).toFixed(2).replace('.', ',')} kg</span>
            </label>`).join('')}
        </div>
      </div>`).join('') || '<p class="text-xs text-stoneMuted">Lemari masih kosong. Tambahkan pakaian terlebih dahulu.</p>';

    $('pk-essentials').innerHTML = essentials.map((e) => `
      <label class="check-row flex items-center gap-2.5 py-1.5 cursor-pointer">
        <input type="checkbox" ${packChecked.has('e:' + e) ? 'checked' : ''} onchange="togglePack('e:${esc(e)}', this.checked)" class="w-4 h-4 shrink-0" style="accent-color:#854D27">
        <span class="text-xs">${esc(e)}</span>
      </label>`).join('');
  }
  function togglePack(k, on) { if (on) packChecked.add(k); else packChecked.delete(k); renderPacking(); }

  /* ============================================================
     INIT
     ============================================================ */
  function refreshAll() {
    renderCategoryPills(); renderWardrobe(); updateStats(); populateLockSelect();
    renderCanvasPicker(); renderSaved(); renderPackingIfReady();
    if (state.stylist) {
      const alive = (it) => items.some((i) => i.id === it.id);
      if (!Object.values(state.stylist.slots).every(alive)) generateStyledOutfit();
    }
    state.canvas = state.canvas.filter((c) => items.some((i) => i.id === c.id) || true);
    renderCanvas(); refreshIcons();
  }

  (function init() {
    renderOccasionCards();
    renderPackPills();
    $('pk-laundry').checked = pack.laundry;
    initCanvasDrag();
    renderCategoryPills(); renderWardrobe(); updateStats(); populateLockSelect(); renderCanvasPicker(); renderSaved();
    generateStyledOutfit();
    state.canvas = state.stylist.placements.map((p) => ({ ...p, uid: uid() }));
    renderCanvas();
    renderPacking();
    const h = (location.hash || '').slice(1);
    showTab(TABS.includes(h) ? h : 'wardrobe');
    window.addEventListener('hashchange', () => showTab((location.hash || '').slice(1)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeSavedDrawer(); closeDetail(); closeAddItemModal(); }
    });
    refreshIcons();
  })();


/* ---------- PWA: daftarkan service worker (tidak diperlukan di dalam aplikasi Android) ---------- */
if ('serviceWorker' in navigator && !window.Capacitor && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
