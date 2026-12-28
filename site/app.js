"use strict";
function coverArt() {
    const mountains = `
    <circle cx="88" cy="201" r="43" fill="var(--ink)"/>
    <path fill="var(--accent)" mask="url(#lines)" d="M36 184h120v61H36z"/>
    <path d="M0 217l33-14 30 12 27-12 20 7 44-40 55 64 53-38 22 8 55-51 61 49v126H0Z" fill="url(#dots)"/>
    <path d="M0 194l26-19 17 17 18-12 50 51 33-17 22 21 21 9 89-82 19 19 23-7 21 22 26-28 35 12v220H0Z"/>
    <path fill="currentColor" d="M61 180l2 24 13 5-3 8 38 14-34-29ZM276 162l-54 74 29-17-13 22 36-29-3-18 9-11 15-2ZM318 174l-14 16 7 3-13 24 26-20 15-1Z"/>
    <path fill="currentColor" d="M0 208l65 17 26 13 39-21 47 19 21 8 32-17 54-13 33 10 83 7v53H0Z"/>
    <path d="M0 244l44 7 77 5 51 10 35-8 96-7 97-24v173H0Z"/>
    <defs><g id="fir"><path d="M0 0l-7 25 4-2-9 18 5-2-10 18h34L7 39l5 2-9-18 4 2Z"/></g></defs>
    ${[1.2, .88, 1.34, .75, .62, .5, .63, .54, .32, .18, .26, .47, .6, .4, .84, .65, 1.06].map((s, i) => `<use href="#fir" transform="translate(${15 + 18 * i} ${271 - s * 55}) scale(${s} ${s * 1.2})"/>`).join('')}`;
    const city = `
    <circle cx="295" cy="209" r="51" fill="var(--ink)"/>
    <path fill="var(--accent)" mask="url(#lines)" d="M230 185h128v77H230z"/>
    <path fill="url(#dots)" d="M0 179h105v36h21v-21h20v25h27v20h63v-42h25v-19h18v53h35v-35h27v-34h32v65h27v95H0Z"/>
    <path d="M0 210h24v-60h29v62h11v-31h16v-16h5v-11h2v11h5v16h7v54h8v-38h28v42h12v-21h16v32h26v7h21v-11h19v-24h11v-18h12v29h17v-42h23v49h8v-73h5v-12h6v-23h2v23h5v12h7v49h4v-13h29v27h11v-76h31v246H0Z"/>
    <path fill="url(#windows)" d="M26 159h20v90H26zM72 190h23v56H72zM111 202h18v35h-18zM271 198h15v42h-15zM304 170h16v80h-16zM331 209h21v46h-21z"/>
    <path fill="currentColor" d="M0 231l198 32L0 248zm400 0-198 32 198-15zM80 293l116-28-82 28zm240 0-116-28 82 28zm-123-21 3-6 3 6zm-4 20 3-14h8l3 14z"/>`;
    function disc(m, art, position) {
        const best = peak(m);
        const label = m === 'sales' ? 'Puncak penjualan' : 'Jumlah game terbanyak';
        const value = format(best[m], m) + (m === 'sales' ? ' juta unit' : ' catatan');
        return `<g transform="${position}" class="${m}">
      <circle cx="200" cy="204" r="201" stroke="var(--bg)" stroke-width="6"/>
      <circle cx="200" cy="200" r="199" fill="var(--muted)"/>
      <circle cx="200" cy="200" r="195" stroke-width="3" stroke="var(--line)"/>
      <g clip-path="url(#disc)">
        <circle cx="200" cy="200" r="191" fill="currentColor"/>
        <circle cx="200" cy="200" r="190" fill="url(#dots)" opacity=".18"/>
        ${art}
        <text font-size="14" font-weight="700" letter-spacing="2.5"><textPath href="#arc" startOffset="50%">${label.toUpperCase()}</textPath></text>
        <text x="200" y="153" class="year">${best.label}</text>
        <text x="200" y="328" font-size="25" font-weight="700" fill="var(--ink)">${value}</text>
        <path d="M155 345h90" stroke="currentColor" stroke-width="3" stroke-dasharray="2 4"/>
      </g>
      <circle cx="200" cy="200" r="40" stroke="var(--bg)" fill="none"/>
      <circle cx="200" cy="200" r="35" fill="var(--muted)" stroke="var(--bg)" stroke-width="3"/>
      <circle cx="200" cy="200" r="29" stroke="var(--line)" stroke-width="4" fill="none"/>
      <circle cx="200" cy="200" r="23" stroke="var(--ink)" stroke-width="2"/>
    </g>`;
    }
    el('#cover').innerHTML = `<svg viewBox="-4 -4 745 538" role="img" aria-label="${description(peak('sales'))}. ${description(peak('games'))}.">
    <defs>
      <clipPath id="disc"><circle cx="200" cy="200" r="190"/></clipPath>
      <path id="arc" d="M30 200a170 170 0 0 1 340 0"/>
      <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2" cy="2" r="1.2"/></pattern>
      <pattern id="hatch" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M0 0h4v2H0z" fill="white"/></pattern>
      <mask id="lines"><rect width="400" height="400" fill="url(#hatch)"/></mask>
      <pattern id="windows" width="7" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h3v4H0z" fill="currentColor"/></pattern>
    </defs>
    ${disc('sales', mountains, 'rotate(-10 200 200)')}
    ${disc('games', city, 'translate(335 125) rotate(10 200 200)')}
  </svg>`;
}
const dimensions = ['Tahun', 'Genre', 'Platform', 'Penerbit'];
const metrics = ['sales', 'games'];
const title = { sales: 'Total penjualan', games: 'Jumlah game' };
const unit = { sales: 'juta unit', games: 'game' };
const fmt = new Intl.NumberFormat('id-ID');
const decimal = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const format = (value, m) => m === 'sales' ? decimal.format(value / 100) : fmt.format(value);
const el = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const escapeText = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
function aggregate(dim) {
    const groups = new Map();
    for (const row of records) {
        const label = String(row[dim]);
        const item = groups.get(label) ?? { label, sales: 0, games: 0 };
        item.sales += row[4];
        item.games++;
        groups.set(label, item);
    }
    return [...groups.values()];
}
const grouped = dimensions.map((_, i) => aggregate(i));
const years = grouped[0].sort((a, b) => Number(a.label) - Number(b.label));
const ranked = (d, m) => [...grouped[d]].sort((a, b) => b[m] - a[m]);
const total = years.reduce((sum, r) => sum + r.sales, 0);
const peak = (m) => ranked(0, m)[0];
function stats() {
    const genre = ranked(1, 'sales')[0], platform = ranked(2, 'sales')[0];
    const key = [
        [title.sales, format(total, 'sales'), 'juta unit'],
        [title.games, format(records.length, 'games'), 'catatan game'],
        ['Genre terlaris', genre.label, format(genre.sales, 'sales') + ' juta unit'],
        ['Platform terlaris', platform.label, format(platform.sales, 'sales') + ' juta unit']
    ];
    el('.stats').innerHTML = key.map(([label, value, caption], i) => `
    <div class="stat ${metrics[i] || ''}">
      <dt>${label}</dt><dd><strong>${value}</strong> <small>${caption}</small></dd>
    </div>`).join('');
}
function description(r) {
    return escapeText(r.label) + ' · ' + format(r.sales, 'sales') + ' juta unit · ' + format(r.games, 'games') + ' game';
}
function mark(r) {
    return `tabindex="0" role="img" aria-label="${description(r)}" data-tip="${description(r)}"`;
}
function trend(m) {
    const max = m === 'sales' ? 80000 : 1600;
    const points = years.map((r, i) => [100 * i / (years.length - 1), 100 - r[m] * 100 / max]);
    const line = points.map(([x, y]) => x + ',' + y).join(' ');
    const ticks = [4, 3, 2, 1, 0].map(i => `<div class="gridline" style="top:${100 - i * 25}%"><span>${fmt.format(i * (m === 'sales' ? 200 : 400))}</span></div>`).join('');
    const best = peak(m);
    return `<article class="trend ${m}">
    <h3>${title[m]} <small>${m === 'sales' ? 'Juta unit' : 'Catatan game'}</small></h3>
    <div class="plot">${ticks}
      <svg preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
        <polygon fill="currentColor" fill-opacity=".07" points="0,100 ${line} 100,100"/>
        <polyline points="${line}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke" pathLength="1"/>
      </svg>
      ${points.map(([x, y], i) => `<div class="point ${years[i] === best ? 'peak' : ''}" ${mark(years[i])} style="left:${x}%;--y:${y}%">
        <i></i>${years[i] === best ? `<b>${format(best[m], m)}</b>` : ''}
        ${i % 5 === 0 ? `<span>${years[i].label}</span>` : ''}</div>`).join('')}
    </div>
  </article>`;
}
function bars(d, m) {
    const rows = ranked(d, m).slice(0, d === 1 ? 12 : 10);
    return `<article class="chart ${m}"><h3>${title[m]} per ${dimensions[d].toLowerCase()}</h3>
    <small>${d === 1 ? 'Semua genre' : '10 teratas'} · ${m === 'sales' ? 'Juta unit' : 'Catatan game'}</small>
    ${rows.map(r => `<div class="bar" ${mark(r)}><span>${escapeText(r.label)}</span>
      <div><i style="width:${100 * r[m] / rows[0][m]}%"></i></div><b>${format(r[m], m)}</b></div>`).join('')}
  </article>`;
}
function comparison(d) {
    const rows = ranked(d, 'sales').slice(0, d === 1 ? 12 : 10);
    const maxima = { sales: rows[0].sales, games: ranked(d, 'games')[0].games };
    el('#scale').textContent = (d === 1 ? 'Semua genre' : '10 ' + dimensions[d].toLowerCase() + ' terlaris') +
        ' diurutkan berdasarkan penjualan. Panjang batang mengikuti nilai tertinggi tiap ukuran.';
    el('#both').innerHTML = rows.map(r => `<div class="duo" ${mark(r)}>
    <span>${escapeText(r.label)}</span>
    ${metrics.map(m => `<div class="${m}"><i style="width:${100 * r[m] / maxima[m]}%"></i></div><b class="${m}">${format(r[m], m)}</b>`).join('')}
  </div>`).join('');
}
function toggle(id, change) {
    const buttons = all(id + ' button');
    buttons.forEach((b, i) => b.onclick = () => {
        if (b.getAttribute('aria-pressed') === 'true')
            return;
        buttons.forEach(a => a.setAttribute('aria-pressed', String(a === b)));
        change(i);
    });
}
function createCharts() {
    stats();
    coverArt();
    el('#annual').innerHTML = metrics.map(trend).join('');
    el('#annualTable').innerHTML = `<table><caption>21 tahun rilis, 1995–2015. Gulir tabel untuk melihat semua tahun.</caption><thead><tr><th>Tahun</th><th>Penjualan (juta unit)</th><th>Jumlah game</th></tr></thead><tbody>${years.map(r => `<tr><td>${r.label}</td><td>${format(r.sales, 'sales')}</td><td>${format(r.games, 'games')}</td></tr>`).join('')}</tbody></table>`;
    toggle('#display', i => {
        el('#annual').hidden = !!i;
        el('#annualTable').hidden = !i;
    });
    el('#ranks').innerHTML = [1, 2, 3].map(d => metrics.map(m => bars(d, m)).join('')).join('');
    const findings = [
        'Action memimpin kedua peringkat dengan penjualan 1.631,44 juta unit dan 3.048 catatan game.',
        'DS unggul empat game dengan 2.131 catatan, sedangkan PS2 mencatat 2.127. PS2 memimpin penjualan dengan 1.233,46 juta unit, diikuti X360 dengan 968,78 juta dan PS3 dengan 946,76 juta.',
        'Nintendo memimpin penjualan dengan 1.411,44 juta unit. Electronic Arts berada di urutan kedua dengan 1.080,43 juta unit dan memimpin jumlah game dengan 1.316 catatan.'
    ];
    function showRank(index) {
        el('#finding').textContent = findings[index];
        all('.chart').forEach((chart, i) => chart.hidden = Math.floor(i / 2) !== index);
    }
    showRank(0);
    toggle('#ranking', showRank);
    comparison(1);
    toggle('#dimension', i => comparison((i + 1)));
}
function tooltips() {
    const tip = el('#tip');
    const hide = () => tip.hidden = true;
    let width = 0, height = 0;
    function show(item, x, y) {
        const value = item.dataset.tip;
        if (tip.hidden || tip.textContent !== value) {
            tip.textContent = value;
            tip.hidden = false;
            tip.className = item.closest('.games') ? 'games' : 'sales';
            width = tip.offsetWidth;
            height = tip.offsetHeight;
        }
        tip.style.left = Math.max(8, Math.min(innerWidth - width - 8, x + 14)) + 'px';
        tip.style.top = (y < height + 90 ? y + 18 : y - height - 14) + 'px';
    }
    addEventListener('resize', hide);
    document.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse')
            return;
        const item = e.target.closest('[data-tip]');
        if (item)
            show(item, e.clientX, e.clientY);
        else
            hide();
    });
    document.addEventListener('pointermove', e => {
        const item = e.target.closest('[data-tip]');
        if (item)
            show(item, e.clientX, e.clientY);
        else
            hide();
    });
    document.addEventListener('focusin', e => {
        const item = e.target;
        if (!item.dataset.tip)
            return hide();
        const rect = item.getBoundingClientRect();
        show(item, rect.left, rect.top);
    });
    document.addEventListener('focusout', hide);
    document.addEventListener('scroll', hide, { passive: true });
    document.addEventListener('keydown', e => { if (e.key === 'Escape')
        hide(); });
    document.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse')
        hide(); });
}
function explorer() {
    const form = el('#filters');
    form.innerHTML = dimensions.map((label, i) => {
        const values = grouped[i].map(g => g.label).sort((a, b) => a.localeCompare(b, 'id'));
        return `<label>${label}<select name="${label}"><option value="">Semua ${label.toLowerCase()}</option>${values.map(v => `<option>${escapeText(v)}</option>`).join('')}</select></label>`;
    }).join('');
    const selects = Array.from(form.querySelectorAll('select'));
    const prev = el('#prev'), next = el('#next');
    const search = el('#search');
    const headers = all('.explorer th');
    const size = 10;
    let order = -1, direction = 1;
    let results = [], page = 0;
    function render() {
        const start = page * size, end = Math.min(start + size, results.length);
        el('.explorer tbody').innerHTML = results.slice(start, end).map(([year, genre, platform, publisher, sales]) => `<tr><td>${year}</td><td>${escapeText(genre)}</td><td>${escapeText(platform)}</td><td>${escapeText(publisher)}</td><td>1</td><td>${format(sales, 'sales')}</td></tr>`).join('') ||
            '<tr><td colspan="6"><span>Tidak ada data. Ubah filter atau atur ulang pilihan.</span></td></tr>';
        prev.disabled = !page;
        next.disabled = end >= results.length;
        el('#page').textContent = results.length ? `${fmt.format(start + 1)}–${fmt.format(end)} dari ${fmt.format(results.length)} catatan` : '0 catatan';
    }
    function filter() {
        const values = selects.map(s => s.value);
        const query = search.value.trim().toLocaleLowerCase('id');
        results = records.filter(row => values.every((v, i) => !v || String(row[i]) === v)
            && (!query || row.slice(0, 4).join(' ').toLocaleLowerCase('id').includes(query)));
        // Jumlah_Game bernilai 1 di setiap baris.
        if (order >= 0 && order !== 4) {
            const index = order === 5 ? 4 : order;
            const collator = new Intl.Collator('id', { numeric: true });
            results.sort((a, b) => direction * collator.compare(String(a[index]), String(b[index])));
        }
        const sum = results.reduce((a, r) => a + r[4], 0);
        el('#summary').innerHTML = `<b class="games">${fmt.format(results.length)} catatan</b><b class="sales">${format(sum, 'sales')} juta unit</b>`;
        page = 0;
        render();
    }
    headers.forEach((header, i) => header.querySelector('button').onclick = () => {
        direction = order === i ? -direction : 1;
        order = i;
        headers.forEach(h => h.removeAttribute('aria-sort'));
        header.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
        filter();
    });
    search.oninput = filter;
    form.onchange = filter;
    el('#reset').onclick = () => { selects.forEach(s => s.value = ''); search.value = ''; filter(); };
    prev.onclick = () => { page--; render(); };
    next.onclick = () => { page++; render(); };
    filter();
}
function download() {
    const rows = records.map(([year, genre, platform, publisher, sales]) => [platform, '01/01/' + year, genre, publisher, (sales / 100).toFixed(2).replace('.', ','), 1]
        .map(v => '"' + String(v).replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"').join(';'));
    const csv = '\uFEFFPlatform;Tahun;Genre;Penerbit;Total_Penjualan;Jumlah_Game\r\n' + rows.join('\r\n');
    const a = document.createElement('a');
    a.download = 'Penjualan-Video-Game-1995-2015.csv';
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function setupNav() {
    const menu = el('#menu'), nav = el('nav'), links = all('nav a');
    const sections = links.map(link => el(link.getAttribute('href')));
    function expand(open) {
        menu.setAttribute('aria-expanded', String(open));
        nav.classList.toggle('open', open);
    }
    menu.onclick = () => expand(!nav.classList.contains('open'));
    document.addEventListener('click', e => { if (!menu.contains(e.target))
        expand(false); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
            expand(false);
            menu.focus();
        }
    });
    document.addEventListener('focusin', e => {
        if (!nav.contains(e.target) && e.target !== menu)
            expand(false);
    });
    let active = -1;
    function sync() {
        const current = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .32).length - 1;
        if (current !== active) {
            links.forEach(l => l.removeAttribute('aria-current'));
            links[Math.max(0, current)].setAttribute('aria-current', 'location');
            active = current;
        }
    }
    sync();
    addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
}
function motion() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined')
        return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
        const entrance = { duration: .55, ease: 'power2.out', clearProps: 'opacity,transform' };
        gsap.timeline({ defaults: entrance })
            .from('.intro h1', { y: 10, opacity: .78 })
            .from('#cover', { y: 14, opacity: .45 }, '<0.06')
            .from('.intro p,.actions', { y: 6, opacity: .6, stagger: .05 }, '<0.05');
        for (const trigger of all('.history,.schema,.conclusion')) {
            gsap.from(trigger, { ...entrance, y: 12, opacity: .65, immediateRender: false,
                scrollTrigger: { trigger, start: 'top 92%', once: true } });
        }
        const observer = new ResizeObserver(() => ScrollTrigger.refresh());
        observer.observe(el('main'));
        return () => observer.disconnect();
    });
    addEventListener('pagehide', e => { if (!e.persisted)
        media.revert(); });
}
createCharts();
tooltips();
explorer();
setupNav();
el('#download').onclick = download;
motion();
