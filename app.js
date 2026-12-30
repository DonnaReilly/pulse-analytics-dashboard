(() => {
  const KEY = 'pulse_demo_v1';
  const datasets = {
    '7D': {
      kpis: [
        { l: 'Gross Revenue', v: '$12,480', d: '+9.4%', pts: [14,17,15,19,21,18,24] },
        { l: 'Active Customers', v: '318', d: '+6.1%', pts: [38,41,44,43,48,51,53] },
        { l: 'Conversion Rate', v: '3.82%', d: '+0.4%', pts: [3.2,3.4,3.5,3.7,3.6,3.9,3.8] },
        { l: 'Avg Order Value', v: '$86.40', d: '+3.1%', pts: [81,82,84,83,85,87,86] }
      ],
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      rev: [1420, 1680, 1590, 1920, 2140, 1790, 1940],
      sess: [1120, 1290, 1210, 1490, 1620, 1410, 1580],
      channels: [['Organic Search', 42, '#3b82f6'], ['Direct & Repeat', 28, '#8b5cf6'], ['Email Campaigns', 19, '#10b981'], ['Paid Social', 11, '#f59e0b']],
      mult: 0.25
    },
    '30D': {
      kpis: [
        { l: 'Gross Revenue', v: '$48,920', d: '+16.8%', pts: [32,35,34,40,42,46,49] },
        { l: 'Active Customers', v: '1,284', d: '+12.4%', pts: [140,158,164,172,188,205,221] },
        { l: 'Conversion Rate', v: '4.14%', d: '+0.7%', pts: [3.4,3.6,3.7,3.9,4.0,4.1,4.14] },
        { l: 'Avg Order Value', v: '$91.20', d: '+5.2%', pts: [84,85,87,88,89,90,91] }
      ],
      labels: ['Wk 1','Wk 2','Wk 3','Wk 4','Wk 5','Wk 6'],
      rev: [7100, 7950, 7600, 8450, 8720, 9100],
      sess: [5800, 6300, 6100, 6850, 7100, 7420],
      channels: [['Organic Search', 44, '#3b82f6'], ['Direct & Repeat', 26, '#8b5cf6'], ['Email Campaigns', 20, '#10b981'], ['Paid Social', 10, '#f59e0b']],
      mult: 1
    },
    '90D': {
      kpis: [
        { l: 'Gross Revenue', v: '$142,600', d: '+21.3%', pts: [36,41,44,48,52,55,61] },
        { l: 'Active Customers', v: '3,640', d: '+18.2%', pts: [420,460,510,540,590,630,680] },
        { l: 'Conversion Rate', v: '4.05%', d: '+0.6%', pts: [3.3,3.5,3.7,3.8,3.9,4.0,4.05] },
        { l: 'Avg Order Value', v: '$93.80', d: '+6.0%', pts: [85,86,88,90,91,92,94] }
      ],
      labels: ['Oct W1','Oct W3','Nov W1','Nov W3','Dec W1','Dec W3'],
      rev: [19800, 21400, 22900, 24100, 26500, 27900],
      sess: [16200, 17400, 18900, 19600, 21100, 22400],
      channels: [['Organic Search', 46, '#3b82f6'], ['Direct & Repeat', 25, '#8b5cf6'], ['Email Campaigns', 18, '#10b981'], ['Paid Social', 11, '#f59e0b']],
      mult: 2.9
    },
    '12M': {
      kpis: [
        { l: 'Gross Revenue', v: '$548,300', d: '+34.2%', pts: [28,34,39,43,49,54,62] },
        { l: 'Active Customers', v: '11,920', d: '+29.5%', pts: [720,840,910,980,1080,1190,1310] },
        { l: 'Conversion Rate', v: '3.96%', d: '+0.9%', pts: [3.0,3.2,3.4,3.6,3.8,3.9,3.96] },
        { l: 'Avg Order Value', v: '$94.50', d: '+8.4%', pts: [82,85,87,89,91,93,95] }
      ],
      labels: ['Jan','Mar','May','Jul','Sep','Nov'],
      rev: [74000, 82000, 89500, 94000, 101200, 107600],
      sess: [61000, 68000, 74000, 79000, 84500, 91000],
      channels: [['Organic Search', 45, '#3b82f6'], ['Direct & Repeat', 29, '#8b5cf6'], ['Email Campaigns', 17, '#10b981'], ['Paid Social', 9, '#f59e0b']],
      mult: 11.2
    }
  };
  const baseProducts = [
    { name: 'Pro Annual Subscription', cat: 'SaaS Plan', orders: 142, conv: 5.4, rev: 17040 },
    { name: 'Starter Monthly Bundle', cat: 'SaaS Plan', orders: 286, conv: 4.8, rev: 11154 },
    { name: 'Team Onboarding Workshop', cat: 'Services', orders: 24, conv: 3.2, rev: 9600 },
    { name: 'Design System Template Kit', cat: 'Digital Pack', orders: 164, conv: 6.1, rev: 7380 },
    { name: 'Priority Support Add-on', cat: 'Add-on', orders: 98, conv: 2.9, rev: 3746 }
  ];

  let prefs = loadPrefs();
  let sortKey = 'rev', sortDir = -1;

  function loadPrefs() {
    try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch {}
    return { range: '30D', dark: false };
  }
  function savePrefs() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch {} }

  function sparkSvg(pts, color) {
    const min = Math.min(...pts), max = Math.max(...pts);
    const d = pts.map((v, i) => {
      const x = (i / (pts.length - 1)) * 120;
      const y = 26 - ((v - min) / Math.max(0.1, max - min)) * 22;
      return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    return `<svg width="100%" height="30" viewBox="0 0 120 30" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function render() {
    document.body.classList.toggle('dark', prefs.dark);
    document.getElementById('theme-toggle').textContent = prefs.dark ? '☀️ Light' : '🌙 Dark';
    document.querySelectorAll('.r-btn').forEach(b => b.classList.toggle('active', b.dataset.range === prefs.range));

    const ds = datasets[prefs.range];
    const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];
    document.getElementById('kpi-grid').innerHTML = ds.kpis.map((k, i) => `<article class="kpi-card">
      <div class="kpi-top"><span>${k.l}</span><span class="kpi-delta">${k.d}</span></div>
      <div class="kpi-val mono">${k.v}</div>
      ${sparkSvg(k.pts, colors[i])}
    </article>`).join('');

    // Trend chart
    const W = 580, H = 220, padL = 44, padR = 16, padT = 16, padB = 28;
    const maxR = Math.max(...ds.rev) * 1.1;
    const maxS = Math.max(...ds.sess) * 1.15;
    const ptsR = ds.rev.map((v, i) => ({ x: padL + (i / (ds.rev.length - 1)) * (W - padL - padR), y: padT + (1 - v / maxR) * (H - padT - padB) }));
    const ptsS = ds.sess.map((v, i) => ({ x: padL + (i / (ds.sess.length - 1)) * (W - padL - padR), y: padT + (1 - v / maxS) * (H - padT - padB) }));
    const pathR = ptsR.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');
    const areaR = pathR + ` L${ptsR[ptsR.length - 1].x},${H - padB} L${ptsR[0].x},${H - padB} Z`;
    const pathS = ptsS.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');
    const gridColor = prefs.dark ? '#23304d' : '#e2e8f0';
    const textColor = prefs.dark ? '#94a3b8' : '#64748b';
    document.getElementById('trend-chart').innerHTML = `<svg viewBox="0 0 ${W} ${H}">
      <defs><linearGradient id="gBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.28"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/></linearGradient></defs>
      ${[0.25, 0.5, 0.75, 1].map(f => { const y = padT + (1 - f) * (H - padT - padB); return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${gridColor}" stroke-dasharray="3 3"/>`; }).join('')}
      <path d="${areaR}" fill="url(#gBlue)"/>
      <path d="${pathR}" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/>
      <path d="${pathS}" fill="none" stroke="#8b5cf6" stroke-width="2.5" stroke-dasharray="6 4" stroke-linecap="round"/>
      ${ptsR.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#3b82f6"/><text x="${p.x}" y="${H - 8}" text-anchor="middle" fill="${textColor}" font-size="11">${ds.labels[i]}</text>`).join('')}
    </svg>`;

    // Channels donut
    const r = 56, c = 2 * Math.PI * r;
    let off = 0;
    const segs = ds.channels.map(([n, pct, col]) => {
      const len = (pct / 100) * c;
      const el = `<circle cx="76" cy="76" r="${r}" fill="none" stroke="${col}" stroke-width="18" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-off}" transform="rotate(-90 76 76)"/>`;
      off += len; return el;
    }).join('');
    document.getElementById('channel-donut').innerHTML = `<svg width="152" height="152" viewBox="0 0 152 152">${segs}
      <text x="76" y="73" text-anchor="middle" font-size="10" fill="${textColor}" font-weight="700">RANGE</text>
      <text x="76" y="91" text-anchor="middle" font-size="17" fill="${prefs.dark ? '#f8fafc' : '#0f172a'}" font-weight="800">${prefs.range}</text>
    </svg>`;
    document.getElementById('channel-list').innerHTML = ds.channels.map(([n, pct, col]) =>
      `<li><span><i class="dot" style="background:${col}"></i>${n}</span><strong class="mono">${pct}%</strong></li>`
    ).join('');

    // Table
    const rows = baseProducts.map(p => ({
      ...p,
      orders: Math.max(4, Math.round(p.orders * ds.mult)),
      rev: Math.round(p.rev * ds.mult)
    })).sort((a, b) => (a[sortKey] - b[sortKey]) * sortDir);

    document.getElementById('products-body').innerHTML = rows.map(p => `<tr>
      <td><strong>${p.name}</strong></td>
      <td style="color:var(--muted)">${p.cat}</td>
      <td class="mono">${p.orders.toLocaleString()}</td>
      <td class="mono">${p.conv.toFixed(1)}%</td>
      <td class="mono"><strong>$${p.rev.toLocaleString()}</strong></td>
    </tr>`).join('');
  }

  document.getElementById('range-group').addEventListener('click', (e) => {
    const b = e.target.closest('.r-btn'); if (!b) return;
    prefs.range = b.dataset.range; savePrefs(); render();
  });
  document.getElementById('theme-toggle').addEventListener('click', () => {
    prefs.dark = !prefs.dark; savePrefs(); render();
  });
  document.querySelectorAll('.sort-btn').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.sort;
    if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = -1; }
    render();
  }));
  document.getElementById('export-csv-btn').addEventListener('click', () => {
    const mult = datasets[prefs.range].mult;
    const csv = ['Offering,Category,Orders,ConversionRate,Revenue']
      .concat(baseProducts.map(p => `"${p.name}","${p.cat}",${Math.round(p.orders * mult)},${p.conv}%,${Math.round(p.rev * mult)}`)).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `pulse-report-${prefs.range}.csv`;
    a.click();
  });

  render();
})();
