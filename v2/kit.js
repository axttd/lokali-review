/* Lokali review v2 · helpers for proposed mocks + page renderer (works from disk) */
var K = (function () {
  function u(id, w) { return 'https://images.unsplash.com/photo-' + id + '?w=' + (w || 600) + '&q=60&auto=format&fit=crop'; }
  var IMG = { mang: '1784751449882-c2c28ca2dd78', mang2: '1644281264362-420bec9dbb73', forest: '1534953342533-7711c98712be', farm: '1625758476104-f2ed6c81248f', dan: '1500648767791-00dcc994a43e', hike: '1726091983472-a7da2540c492' };
  function bg(k, w) { return k ? 'background-image:url(' + u(IMG[k] || k, w) + ');' : ''; }
  function svg(p, s) { return '<svg class="ic" ' + (s ? 'style="' + s + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var I = {
    leaf: svg('<path d="M5 19c8 0 14-6 14-14C11 5 5 11 5 19zM5 19l7-7"/>', 'width:16px;height:16px'),
    cal: svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    users: svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2 .7 3.2 2.6 3.6 5.4"/>'),
    pin: svg('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    chat: svg('<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>'),
    phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
    lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    card: svg('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>'),
    bell: svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'),
    help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>'),
    sw: svg('<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'),
    out: svg('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'),
    trash: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
    bank: svg('<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>'),
    money: svg('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'),
    star: svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    ticket: svg('<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z"/>'),
    globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    dl: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    doc: svg('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>'),
    alert: svg('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>', 'color:#C8473F'),
    fork: svg('<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 6h3v12"/>'),
    child: svg('<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9 15c1.5 1 4.5 1 6 0"/>'),
    img: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>'),
    send: svg('<path d="M4 12l16-8-6 16-2-6z"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    edit: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
    check: svg('<path d="M5 12l4 4 10-10"/>'),
    shield: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>')
  };
  var CH = '<span class="chev">›</span>';
  function stars(n, sz) { var s = ''; for (var i = 0; i < 5; i++) s += i < n ? '★' : '☆'; return '<span class="st" style="font-size:' + (sz || 13) + 'px">' + s + '</span>'; }
  function bar(t, o) { o = o || {}; return '<div class="bar' + (o.ln ? ' ln' : '') + '">' + (o.l === false ? '' : '<span class="l">' + (o.l || '‹') + '</span>') + '<b>' + t + '</b>' + (o.sub ? '<small>' + o.sub + '</small>' : '') + (o.r ? '<span class="r">' + o.r + '</span>' : '') + '</div>'; }
  function lt(t, sub) { return '<div class="lt">' + t + '</div>' + (sub ? '<div class="in mut" style="margin-top:-2px">' + sub + '</div>' : ''); }
  function sec(t, r) { return '<div class="sec"><span>' + t + '</span>' + (r ? '<span class="r">' + r + '</span>' : '') + '</div>'; }
  function row(t, s, o) { o = o || {}; return '<div class="row"' + (o.st ? ' style="' + o.st + '"' : '') + '>' + (o.l || '') + '<div class="x"><b' + (o.tb ? ' style="' + o.tb + '"' : '') + '>' + t + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</div>' + (o.r !== undefined ? o.r : CH) + '</div>'; }
  function rows(arr, ln) { return '<div class="rows' + (ln ? ' ln' : '') + '">' + arr.join('') + '</div>'; }
  function av(x, o) { o = o || {}; var s = o.s || 40; if (x && (IMG[x] || x.length > 3)) return '<span class="av" style="width:' + s + 'px;height:' + s + 'px;' + bg(x, 160) + (o.st || '') + '"></span>'; return '<span class="av" style="width:' + s + 'px;height:' + s + 'px;font-size:' + Math.round(s / 3) + 'px;' + (o.c ? 'background:' + o.c + ';' : '') + (o.st || '') + '">' + x + '</span>'; }
  function img(k, h, o) { o = o || {}; return '<div class="img' + (o.ov ? ' dim' : '') + '" style="height:' + h + 'px;' + bg(k) + (o.r !== undefined ? 'border-radius:' + o.r + 'px;' : '') + (o.st || '') + '">' + (o.tl ? '<span class="tl">' + o.tl + '</span>' : '') + (o.tr ? '<span class="tr">' + o.tr + '</span>' : '') + (o.ov ? '<span class="ov">' + o.ov + '</span>' : '') + '</div>'; }
  function thumb(k, s) { return '<span class="thumb" style="' + bg(k, 200) + (s ? 'width:' + s + 'px;height:' + s + 'px;' : '') + '"></span>'; }
  function chips(a, cls) { return '<div class="chips ' + (cls || '') + '">' + a.map(function (c) { return typeof c === 'string' ? '<span class="chip">' + c + '</span>' : '<span class="chip ' + (c[1] || '') + '">' + c[0] + '</span>'; }).join('') + '</div>'; }
  function btn(t, k, st) { return '<span class="btn ' + (k || 'gold') + '"' + (st ? ' style="' + st + '"' : '') + '>' + t + '</span>'; }
  function dock(p, q, o) { o = o || {}; return '<div class="dock' + (o.two ? ' two' : '') + '">' + p + (q ? (o.two ? q : '<div class="q' + (o.qred ? ' red' : '') + '">' + q + '</div>') : '') + '</div>'; }
  function fbar(l, b) { return '<div class="fbar"><div>' + l + '</div>' + b + '</div>'; }
  function tabs(side, on) { var sun = svg('<circle cx="12" cy="14" r="4"/><path d="M12 4v3M4 14H2M22 14h-2M5.6 7.6l1.4 1.4M18.4 7.6L17 9M3 19h18"/>'), grid = svg('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'), menu = svg('<path d="M4 7h16M4 12h16M4 17h16"/>'); var G = [[I.search, 'Explore'], [I.ticket, 'Bookings'], [I.chat, 'Inbox'], [I.user, 'Account']], H = [[sun, 'Today'], [I.cal, 'Calendar'], [grid, 'Listings'], [I.chat, 'Inbox'], [menu, 'Menu']]; var L = side === 'h' ? H : G; return '<div class="tabbar">' + L.map(function (t, i) { return i === on ? '<span class="on">' + t[0] + t[1] + '</span>' : '<span>' + t[0] + '</span>'; }).join('') + '</div>'; }
  function gl(m) { return '<div class="gl"' + (m ? ' style="margin:' + m + '"' : '') + '></div>'; }
  function cal(sel, o) { o = o || {}; var h = '<div class="cal">' + ['M','T','W','T','F','S','S'].map(function (d) { return '<span class="h">' + d + '</span>'; }).join('') + '<span></span>'; for (var d = 1; d <= 31; d++) { var c = ''; if (d === sel) c = 'on'; else if (o.today === d) c = 't'; else if (d < (o.from || 2)) c = 'x'; else if ((o.full || []).indexOf(d) > -1) c = 'ful'; else if (!o.plain) c = 'a'; h += '<span class="' + c + '">' + d + '</span>'; } return h + '</div>'; }
  function hl(html, c, st) { return '<div class="hl ' + (c || '') + '"' + (st ? ' style="' + st + '"' : '') + '>' + html + '</div>'; }
  function obj(html, c, st) { return '<div class="obj ' + (c || '') + '"' + (st ? ' style="' + st + '"' : '') + '>' + html + '</div>'; }
  function field(lab, v, o) { o = o || {}; return '<div class="lab">' + lab + (o.req ? ' <span class="red">*</span>' : '') + (o.opt ? ' <span class="mut" style="font-weight:400">(optional)</span>' : '') + '</div><div class="field' + (o.ta ? ' ta' : '') + (o.ph ? ' phd' : '') + '">' + v + '</div>' + (o.hint ? '<div class="hint">' + o.hint + '</div>' : ''); }
  function now(id, H, offs) { return '<div class="nowph" style="height:' + H + 'px">' + offs.map(function (y, i) { return '<img src="now/' + id + '-' + i + '.jpg" style="top:' + y + 'px" alt="">'; }).join('') + '</div>'; }
  function nowOne(name, H) { return '<div class="nowph" style="height:' + H + 'px"><img src="now/' + name + '.jpg" style="top:0" alt=""></div>'; }

  function render(list) {
    var only = (location.search.match(/only=([\w-]+)/) || [])[1];
    if (only) list = list.filter(function (s) { return s.id === only; });
    var toc = '<div class="toc">' + list.map(function (s, i) { return '<a href="#' + s.id + '"><span>' + (i + 1) + ' · ' + s.name + '</span><span class="call ' + s.call + '">' + ({ keep: 'Keep', tweak: 'Tweak', re: 'Restructure' })[s.call] + '</span></a>'; }).join('') + '</div>';
    var body = list.map(function (s, i) {
      var nowHtml = s.states ? s.states.map(function (st) { return '<div class="stl">' + st[0] + '</div>' + nowOne(st[1], st[2]); }).join('') : now(s.id, s.H, s.offs);
      var propHtml = s.props ? s.props.map(function (p) { return '<div class="stl">' + p[0] + '</div><div class="ph">' + p[1] + '</div>'; }).join('') : '<div class="ph">' + s.prop + '</div>';
      return '<section class="scr" id="' + s.id + '"><h2>' + (i + 1) + ' · ' + s.name + ' <span class="call ' + s.call + '">' + ({ keep: 'Keep', tweak: 'Tweak', re: 'Restructure' })[s.call] + '</span><small>' + s.verdict + '</small></h2>' +
        '<div class="found"><b class="h">What I found, top to bottom</b><ul>' + s.found.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div>' +
        '<div class="wrap"><div class="col"><b>Now (live v0.57.3, full length)</b>' + nowHtml + '</div>' +
        '<div class="col rec"><b>Proposed</b>' + propHtml + '</div>' +
        '<div class="notes"><h4>Changes</h4><span class="hero"><b>Hero:</b> ' + s.hero + '</span><ul>' + s.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></div></div></section>';
    }).join('');
    document.getElementById('toc').innerHTML = toc;
    document.getElementById('screens').innerHTML = body;
  }
  return { u: u, bg: bg, I: I, CH: CH, stars: stars, bar: bar, lt: lt, sec: sec, row: row, rows: rows, av: av, img: img, thumb: thumb, chips: chips, btn: btn, dock: dock, fbar: fbar, tabs: tabs, gl: gl, cal: cal, hl: hl, obj: obj, field: field, render: render };
})();
