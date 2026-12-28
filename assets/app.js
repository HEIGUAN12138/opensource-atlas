/* 全栈项目图谱 · 页面渲染 */
(function () {
  'use strict';

  var D = window.ATLAS_DATA;
  if (!D) return;

  var T = D.totals;
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var fmt = function (n) {
    return Number(n).toLocaleString('en-US');
  };
  var fmtWan = function (n) {
    return (n / 10000).toFixed(1).replace(/\.0$/, '');
  };
  var linkHtml = function (l) {
    return '<a class="' + esc(l.cls || 'plink') + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>';
  };
  var metricsHtml = function (metrics) {
    return (metrics || []).map(function (m) {
      var v = String(m.v);
      var cls = v.length > 8 ? ' class="sm"' : '';
      return '<div class="sbox"><b' + cls + '>' + esc(v) + '</b><span>' + esc(m.l) + '</span></div>';
    }).join('');
  };
  var tagsHtml = function (tags, extra) {
    var all = (extra || []).concat(tags || []);
    return all.map(function (t) {
      var isFull = t === '全栈';
      return '<span class="' + (isFull ? 'tag2 full' : 'tag2') + '">' + esc(t) + '</span>';
    }).join('');
  };

  /* ---------- Hero ---------- */
  var sub = document.getElementById('heroSub');
  if (sub) {
    sub.textContent = T.projects + ' 个亲手做过的全栈项目、' + fmtWan(T.codeLines) + ' 万行业务源码、' + T.knowledge +
      ' 份全栈知识沉淀，外加 ' + T.repos + ' 条按业务领域归档的开源参考——从项目到代码，都在这张卡片地图里。';
  }
  var kpiData = [
    { v: T.projects, u: '个', l: '我的全栈项目' },
    { v: fmtWan(T.codeLines), u: '万行', l: '业务源码' },
    { v: fmt(T.codeFiles), u: '个', l: '源码文件' },
    { v: T.knowledge, u: '份', l: '知识沉淀' },
    { v: T.notes, u: '篇', l: '技术笔记' },
    { v: T.repos, u: '条', l: '开源参考' }
  ];
  document.getElementById('kpis').innerHTML = kpiData.map(function (k) {
    return '<div class="kpi"><b>' + esc(k.v) + '<small>' + esc(k.u) + '</small></b><span>' + esc(k.l) + '</span></div>';
  }).join('');

  /* ---------- Timeline ---------- */
  document.getElementById('timeline').innerHTML = D.timeline.map(function (it) {
    var tags = (it.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
    var links = (it.links || []).map(linkHtml).join('');
    return '<li>' +
      '<div class="date">' + esc(it.date) + '</div>' +
      '<div class="tt">' + esc(it.title) + '</div>' +
      '<div class="td">' + esc(it.desc) + '</div>' +
      '<div>' + tags + '</div>' +
      (links ? '<div class="tl-links">' + links + '</div>' : '') +
      '</li>';
  }).join('');

  /* ---------- Steps ---------- */
  document.getElementById('steps').innerHTML = D.steps.map(function (s) {
    return '<div class="step"><div class="no">' + esc(s.no) + '</div><div class="st">' + esc(s.title) + '</div><div class="sd">' + esc(s.desc) + '</div></div>';
  }).join('');
  document.getElementById('scopeNote').textContent = D.scopeNote || '';

  /* ---------- Donut ---------- */
  var dist = D.endDistribution || [];
  var totalLines = dist.reduce(function (a, x) { return a + x.lines; }, 0);
  var r = 70;
  var C = 2 * Math.PI * r;
  var off = 0;
  var svg = '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#eef1fa" stroke-width="26"></circle>';
  var legend = '';
  dist.forEach(function (x) {
    var pct = x.lines / totalLines;
    var len = pct * C;
    svg += '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="' + esc(x.color) + '" stroke-width="26" stroke-linecap="butt" stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '"></circle>';
    off += len;
    legend += '<div class="lg">' +
      '<span class="sw" style="background:' + esc(x.color) + '"></span>' +
      '<div><div class="ln">' + esc(x.name) + '</div><div class="lm">' + esc(x.desc) + ' · ' + fmt(x.files) + ' 文件 · ' + fmt(x.lines) + ' 行</div></div>' +
      '<div class="lp">' + (pct * 100).toFixed(1) + '%</div>' +
      '</div>';
  });
  document.getElementById('donut').innerHTML = svg;
  document.getElementById('legend').innerHTML = legend;
  document.getElementById('donutTotal').textContent = fmtWan(totalLines) + ' 万';
  document.getElementById('distNote').textContent = D.distNote || '';

  /* ---------- Project bars ---------- */
  var projects = D.projects || [];
  var maxL = 0;
  projects.forEach(function (p) { if (p.codeLines > maxL) maxL = p.codeLines; });
  document.getElementById('projBars').innerHTML = projects.slice().sort(function (a, b) { return b.codeLines - a.codeLines; }).map(function (p) {
    var pct = maxL ? (p.codeLines / maxL * 100) : 0;
    return '<div class="bar-row">' +
      '<div class="bar-name" title="' + esc(p.title) + '">' + esc(p.name) + '</div>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + pct.toFixed(1) + '%;background:#5b5bf6"></div></div>' +
      '<div class="bar-val">' + fmt(p.codeLines) + ' 行</div>' +
      '</div>';
  }).join('');
  document.getElementById('projNote').textContent = D.projNote || '';

  /* ---------- Project / note cards ---------- */
  var cardHtml = function (it) {
    return '<article class="card proj">' +
      '<div class="proj-head"><h3 class="proj-title">' + esc(it.title) + '</h3>' +
      '<span class="pkind ' + esc(it.kind) + '">' + esc(it.kindText) + '</span></div>' +
      '<div class="proj-desc">' + esc(it.desc) + '</div>' +
      '<div class="tags">' + tagsHtml(it.tags) + '</div>' +
      '<div class="proj-stats">' + metricsHtml(it.metrics) + '</div>' +
      (it.note ? '<p class="proj-note">' + esc(it.note) + '</p>' : '') +
      '<div class="proj-links">' + (it.links || []).map(linkHtml).join('') + '</div>' +
      '</article>';
  };
  document.getElementById('projCards').innerHTML = projects.map(cardHtml).join('');
  document.getElementById('noteCards').innerHTML = (D.notes || []).map(cardHtml).join('');

  /* ---------- Repos: chips + search ---------- */
  var cats = D.categories || [];
  var repos = D.repos || [];
  var catMap = {};
  cats.forEach(function (c) { catMap[c.id] = c; });
  var chipCounts = {};
  repos.forEach(function (rp) { chipCounts[rp.category] = (chipCounts[rp.category] || 0) + 1; });

  var chipsHtml = '<button type="button" class="chip on" data-cat="all">全部（' + repos.length + '）</button>';
  cats.forEach(function (c) {
    if (!chipCounts[c.id]) return;
    chipsHtml += '<button type="button" class="chip" data-cat="' + esc(c.id) + '">' + esc(c.name) + '（' + chipCounts[c.id] + '）</button>';
  });
  document.getElementById('chips').innerHTML = chipsHtml;

  var repoBox = document.getElementById('repoCards');
  repoBox.innerHTML = repos.map(function (rp) {
    var cat = catMap[rp.category] || { name: '', icon: '📦' };
    var q = [rp.name, rp.desc, (rp.tags || []).join(' '), cat.name, rp.kindText, rp.note]
      .join(' ').toLowerCase();
    var links = '';
    if (rp.mine) {
      var label = rp.kind === 'mirror' ? '我的镜像仓库 →' : '我的 Fork →';
      links += '<a class="plink" href="' + esc(rp.mine) + '" target="_blank" rel="noopener">' + label + '</a>';
    }
    if (rp.upstream) {
      if (rp.kind === 'link') {
        links += '<a class="plink ext" href="' + esc(rp.upstream) + '" target="_blank" rel="noopener">查看教程原文 ↗</a>';
      } else if (rp.kind === 'course') {
        links += '<a class="plink ext" href="' + esc(rp.upstream) + '" target="_blank" rel="noopener">查看原仓库 ↗</a>';
      } else {
        links += '<a class="plink muted" href="' + esc(rp.upstream) + '" target="_blank" rel="noopener">上游仓库 ↗</a>';
      }
    }
    return '<article class="card proj repo" data-cat="' + esc(rp.category) + '" data-q="' + esc(q) + '">' +
      '<div class="proj-head">' +
        '<div class="repo-head-left"><span class="repo-ico" aria-hidden="true">' + esc(rp.icon) + '</span>' +
        '<h3 class="proj-title">' + esc(rp.name) + '</h3></div>' +
        '<div class="repo-pills"><span class="pkind ' + esc(rp.kind) + '">' + esc(rp.kindText) + '</span>' +
        '<span class="cat-tag">' + esc(cat.name) + '</span></div>' +
      '</div>' +
      '<div class="proj-desc">' + esc(rp.desc) + '</div>' +
      '<div class="tags">' + tagsHtml(rp.tags, rp.fullstack ? ['全栈'] : []) + '</div>' +
      '<div class="proj-stats">' + metricsHtml(rp.metrics) + '</div>' +
      (rp.note ? '<p class="proj-note">' + esc(rp.note) + '</p>' : '') +
      '<div class="proj-links">' + links + '</div>' +
      '</article>';
  }).join('');

  var active = 'all';
  var qInput = document.getElementById('q');
  var rc = document.getElementById('rc');
  var empty = document.getElementById('repoEmpty');
  var cards = Array.prototype.slice.call(repoBox.querySelectorAll('.repo'));

  function applyFilter() {
    var term = (qInput.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var okCat = active === 'all' || card.getAttribute('data-cat') === active;
      var okTerm = !term || card.getAttribute('data-q').indexOf(term) >= 0;
      var ok = okCat && okTerm;
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (term) {
      rc.textContent = '匹配到 ' + shown + ' 个开源项目' + (active !== 'all' ? '（' + (catMap[active] ? catMap[active].name : '') + '）' : '');
    } else if (active === 'all') {
      rc.textContent = '共 ' + repos.length + ' 个开源项目 · ' + cats.length + ' 个业务领域';
    } else {
      rc.textContent = (catMap[active] ? catMap[active].name : '') + ' · ' + shown + ' 个开源项目';
    }
    empty.hidden = shown !== 0;
  }

  document.getElementById('chips').addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.chip') : null;
    if (!btn) return;
    active = btn.getAttribute('data-cat');
    Array.prototype.forEach.call(document.querySelectorAll('#chips .chip'), function (x) {
      x.classList.toggle('on', x === btn);
    });
    applyFilter();
  });
  qInput.addEventListener('input', applyFilter);

  /* Keyboard shortcut: "/" focuses the repo search, Esc clears it */
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== qInput &&
        !(document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))) {
      e.preventDefault();
      qInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === qInput) {
      qInput.value = '';
      applyFilter();
    }
  });

  applyFilter();

  /* ---------- Footer ---------- */
  var updated = document.getElementById('updated');
  if (updated) {
    updated.setAttribute('datetime', D.updated);
    updated.textContent = D.updated;
  }
  document.getElementById('footNote').textContent = D.footNote || '';
})();
