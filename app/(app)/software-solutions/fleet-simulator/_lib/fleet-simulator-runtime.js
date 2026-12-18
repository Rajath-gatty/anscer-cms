/* eslint-disable */
// @ts-nocheck
// Interactive behaviour of the simstudio (fleet simulator) page, ported from the standalone page script in
// tmp/anscer-fleet-simulator-partners.html. It drives the server-rendered markup inside `root` and returns a cleanup
// that stops every animation loop, timer, observer and listener it started.
export function initFleetSimulator(root) {
  let disposed = false;
  const cleanups = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };
  const timeouts = new Set();
  const setTimeout = (fn, ms) => { const id = window.setTimeout(() => { timeouts.delete(id); fn(); }, ms); timeouts.add(id); return id; };
  const requestAnimationFrame = (fn) => window.requestAnimationFrame((t) => { if (!disposed && root.isConnected) fn(t); });
  const dispose = () => {
    disposed = true;
    timeouts.forEach((id) => window.clearTimeout(id));
    cleanups.forEach((fn) => fn());
  };

  /* Sub-navigation active highlight & interactive 6-step timeline tabs */
  (function () {
    var stepItems = root.querySelectorAll('#stepTimeline .tl-item');
    var stepPanels = root.querySelectorAll('.stage-step-panel');
    var stepLabel = document.getElementById('stageStepLabel');
    var stepNames = [
      'Step 1 of 6 · Upload your floor plan',
      'Step 2 of 6 · Point and click your paths',
      'Step 3 of 6 · Choose your robots',
      'Step 4 of 6 · Enter moves per shift',
      'Step 5 of 6 · Watch live floor traffic',
      'Step 6 of 6 · Share your verified fleet plan'
    ];

    stepItems.forEach(function (item) {
      var btn = item.querySelector('.tl-btn');
      if (!btn) return;
      on(btn, 'click', function () {
        var idx = parseInt(item.getAttribute('data-step-tab'), 10);
        stepItems.forEach(function (el) {
          var on = el === item;
          el.classList.toggle('active', on);
          var b = el.querySelector('.tl-btn');
          if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
        });
        stepPanels.forEach(function (p) {
          p.classList.toggle('active', parseInt(p.getAttribute('data-step-panel'), 10) === idx);
        });
        if (stepLabel && stepNames[idx]) stepLabel.textContent = stepNames[idx];
      });
    });

    var subLinks = root.querySelectorAll('.subnav a');
    var sectionIds = ['sizing', 'workflow', 'committee', 'sites'];
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          subLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sectionIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) io.observe(el);
      });
      cleanups.push(function () { io.disconnect(); });
    }
  })();

  /* Hero playback: illustrative reference plant in simstudio colours */
  (function () {
    var canvas = document.getElementById('sim');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var W = 800, H = 480;
    var PLAY = 6;
    var CANVAS_FONT = (getComputedStyle(root).getPropertyValue('--font-inter').trim() || 'Inter') + ', system-ui, sans-serif';
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var C = {
      blue: '#005EAD', navy: '#011F40', ink: '#181818', wall: '#6E7883',
      cad: '#AEB7C1', cadSoft: '#D3D9DF', green: '#15803D', orange: '#D97706',
      red: '#C8281C', muted: '#5A6573', bg: '#F4F5F6', park: '#8E98A3',
      amber: '#D9A21B', walk: '#15803D', kraft: '#C8A06A', kraftDark: '#A9834F',
      wood: '#B79868', film: 'rgba(186,222,244,0.6)'
    };

    var seed = 424242;
    function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function expo(mean) { return -Math.log(1 - rand()) * mean; }
    function pickOne(list) { return list[Math.floor(rand() * list.length)]; }
    function ease(k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
    function angDiff(a, b) { return Math.atan2(Math.sin(b - a), Math.cos(b - a)); }

    var TOP = 52, BOT = 330, LEFT = 36, RIGHT = 764, CX1 = 560, CX2 = 290, WALK = 265, PACKY = 250;
    var nodes = [], edges = [], key = {};
    function N(x, y) {
      var k = x + ',' + y;
      if (key[k] !== undefined) return key[k];
      var id = nodes.length;
      nodes.push({ id: id, x: x, y: y, out: [], inn: [], res: null, cross: false, station: -1 });
      key[k] = id; return id;
    }
    function E(a, b, type) {
      var A = nodes[a], B = nodes[b], dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy);
      var id = edges.length;
      edges.push({ id: id, a: a, b: b, len: len, ux: dx / len, uy: dy / len, type: type || 'lane' });
      A.out.push(id); B.inn.push(id); return id;
    }
    function chain(xs, y) { for (var i = 0; i < xs.length - 1; i++) E(N(xs[i], y), N(xs[i + 1], y)); }

    chain([RIGHT, 720, 680, 640, 600, CX1, 530, 495, 460, 425, 390, 355, 320, CX2, WALK, 235, 165, 95, LEFT], TOP);
    E(N(LEFT, TOP), N(LEFT, BOT));
    chain([LEFT, 95, 110, 165, 190, 235, WALK, CX2, 355, 425, 495, CX1, 610, 670, 730, RIGHT], BOT);
    E(N(RIGHT, BOT), N(RIGHT, TOP));
    E(N(CX1, TOP), N(CX1, PACKY)); E(N(CX1, PACKY), N(CX1, BOT));
    E(N(CX2, BOT), N(CX2, TOP));
    nodes[N(WALK, TOP)].cross = true; nodes[N(WALK, BOT)].cross = true;

    var BAYY = [96, 120, 144, 168, 192, 216, 240, 264];
    var ROWS = [[302, 342], [368, 412], [438, 482], [508, 548]];
    var AISLES = [{ x: 355, up: true }, { x: 425, up: false }, { x: 495, up: true }];
    AISLES.forEach(function (a) {
      var ys = a.up ? [BOT].concat(BAYY.slice().reverse(), [TOP]) : [TOP].concat(BAYY, [BOT]);
      a.bayEdge = {};
      for (var i = 0; i < ys.length - 1; i++) {
        var eid = E(N(a.x, ys[i]), N(a.x, ys[i + 1]), 'aisle');
        if (BAYY.indexOf(ys[i + 1]) >= 0) a.bayEdge[ys[i + 1]] = eid;
      }
    });

    var stations = [];
    function S(name, kind, x, y, dx, dy) {
      var a = N(x, y), s = N(x + dx, y + dy);
      var st = {
        id: stations.length, name: name, kind: kind, x: x + dx, y: y + dy, dx: dx, dy: dy, attach: a, node: s,
        inE: E(a, s, 'in'), outE: E(s, a, 'out'), occ: null, claim: null, bound: null, items: [], fill: 0, clearAt: 0
      };
      nodes[s].station = st.id; stations.push(st); return st.id;
    }
    var CH = [640, 680, 720].map(function (x, i) { return S('Charger ' + (i + 1), 'charge', x, TOP, 0, -28); });
    var PK = [320, 390, 460, 530, 600].map(function (x, i) { return S('Parking ' + (i + 1), 'park', x, TOP, 0, -28); });
    var LIN = [95, 165, 235].map(function (x, i) { return S('Line ' + (i + 1) + ' infeed', 'drop', x, TOP, 0, 28); });
    var LOUT = [95, 165, 235].map(function (x, i) { return S('Line ' + (i + 1) + ' outfeed', 'pick', x, BOT, 0, -28); });
    var RCV = [110, 190].map(function (x, i) { return S('Receiving ' + (i + 1), 'pick', x, BOT, 0, 26); });
    var SHIP = [610, 670, 730].map(function (x, i) { return S('Door ' + (i + 1), 'drop', x, BOT, 0, 26); });
    var PACK = S('Wrapped pallets', 'pick', CX1, PACKY, 28, 0);
    var BAY = AISLES.map(function (a, ai) {
      return BAYY.map(function (y, bi) {
        var nid = N(a.x, y);
        var st = {
          id: stations.length, name: 'Aisle ' + (ai + 1) + ' bay ' + (bi + 1), kind: 'bay', x: a.x, y: y, node: nid, attach: nid,
          inE: a.bayEdge[y], outE: -1, occ: null, claim: null, bound: null, items: [], fill: 0, clearAt: 0, h: a.up ? -Math.PI / 2 : Math.PI / 2
        };
        nodes[nid].station = st.id; stations.push(st); return st.id;
      });
    });

    var cells = [];
    AISLES.forEach(function (a, ai) {
      [0, 1].forEach(function (side) {
        BAYY.forEach(function (y, bi) {
          var row = ROWS[ai + side], mid = (row[0] + row[1]) / 2;
          cells.push({
            ai: ai, side: side, bi: bi, cx: side === 0 ? (mid + row[1]) / 2 : (row[0] + mid) / 2, cy: y,
            st: BAY[ai][bi], count: Math.floor(rand() * 4), cap: 3, inRes: 0, outRes: 0
          });
        });
      });
    });

    function isJunction(nd) { return nd.cross || nd.inn.length + nd.out.length > 2; }

    function dijkstra(src) {
      var n = nodes.length, d = [], pe = [], done = [];
      for (var i = 0; i < n; i++) { d.push(Infinity); pe.push(-1); done.push(false); }
      d[src] = 0;
      for (; ;) {
        var u = -1, best = Infinity;
        for (var j = 0; j < n; j++) if (!done[j] && d[j] < best) { best = d[j]; u = j; }
        if (u < 0) break;
        done[u] = true;
        nodes[u].out.forEach(function (eid) {
          var e = edges[eid], w = e.len * (e.type === 'out' ? 4 : e.type === 'in' ? 2.5 : e.type === 'aisle' ? 3 : 1);
          if (d[u] + w < d[e.b]) { d[e.b] = d[u] + w; pe[e.b] = eid; }
        });
      }
      return { d: d, pe: pe };
    }
    var SPT = nodes.map(function (_, i) { return dijkstra(i); });
    function path(src, dst) {
      var tr = SPT[src], out = [], v = dst;
      if (tr.d[dst] === Infinity) return [];
      while (v !== src) { var eid = tr.pe[v]; out.push(eid); v = edges[eid].a; }
      return out.reverse();
    }

    var flows = [];
    LOUT.forEach(function (s) { flows.push({ kind: 'put', from: s, rate: 12 }); });
    flows.push({ kind: 'get', rate: 36 });
    RCV.forEach(function (s) { flows.push({ kind: 'rcv', from: s, rate: 12 }); });
    flows.forEach(function (f) { f.next = expo(3600 / f.rate) * 0.7; });
    var tasks = [];

    function pickCell(test) {
      var list = cells.filter(test);
      return list.length ? pickOne(list) : null;
    }
    function makeTask(f) {
      if (f.kind === 'rcv') return { from: f.from, to: pickOne(LIN), ready: true };
      if (f.kind === 'put') {
        var c = pickCell(function (c) { return c.count + c.inRes < c.cap; });
        if (!c) return { from: f.from, to: pickOne(SHIP), ready: true };
        c.inRes++;
        return { from: f.from, to: c.st, cell: c, side: c.side, ready: true };
      }
      var g = pickCell(function (c) { return c.count - c.outRes > 0; });
      if (!g) return null;
      g.outRes++;
      return { from: g.st, to: pickOne(SHIP), cell: g, side: g.side, ready: true };
    }

    var CASEX = 738, CASE_TOP = 86, CASE_PICK = 196, CASE_GAP = 11, PER_PALLET = 16;
    var PLY = 250, SLOTX = [604, 624, 645, 672, 700], OUTS = 0, WRAPS = 2, BUILD = 4, MAGX = 741;
    var WRAP_T = 36, WRAP_W = 10 * Math.PI / WRAP_T;
    var cases = [], caseNext = 2, pline = [];
    var ARMB = { x: 716, y: 216 }, HOME = { x: 728, y: 228 };
    var arm = { st: 'idle', t: 0, dur: 0, a: { x: HOME.x, y: HOME.y }, b: { x: HOME.x, y: HOME.y }, hold: false, k: 0 };
    function armPos() { var k = arm.dur ? ease(arm.t / arm.dur) : 1; return { x: arm.a.x + (arm.b.x - arm.a.x) * k, y: arm.a.y + (arm.b.y - arm.a.y) * k }; }
    function armGo(st, to, dur) { var p = armPos(); arm.st = st; arm.t = 0; arm.dur = dur; arm.a = p; arm.b = { x: to.x, y: to.y }; }
    function caseSpot(k) {
      var i = k % 4, odd = Math.floor(k / 4) % 2;
      var o = [[-3, -2.5], [3, -2.5], [-3, 2.5], [3, 2.5]][i];
      return { x: SLOTX[BUILD] + o[0] + (odd ? 0.6 : 0), y: PLY + o[1] + (odd ? 0.5 : 0) };
    }
    function buildPallet() { for (var i = 0; i < pline.length; i++) if (pline[i].slot === BUILD && Math.abs(pline[i].x - SLOTX[BUILD]) < 0.05) return pline[i]; return null; }

    function packStep(dt) {
      caseNext -= dt;
      if (caseNext <= 0 && (!cases.length || cases[cases.length - 1].y > CASE_TOP + 8)) { cases.push({ y: CASE_TOP }); caseNext = CASE_GAP; }
      for (var i = 0; i < cases.length; i++) {
        var lim = i === 0 ? CASE_PICK : cases[i - 1].y - 7;
        cases[i].y = Math.min(lim, cases[i].y + 6 * dt);
      }

      if (!pline.some(function (p) { return p.slot === BUILD; })) pline.push({ slot: BUILD, x: MAGX, cases: 0, wrapped: false, wrapT: 0, ang: 0, task: false });
      pline.forEach(function (p) {
        var tx = SLOTX[p.slot];
        if (Math.abs(p.x - tx) > 0.05) { p.x += Math.sign(tx - p.x) * Math.min(Math.abs(tx - p.x), 6 * dt); return; }
        if (p.slot === WRAPS && !p.wrapped) {
          p.wrapT += dt; p.ang = p.wrapT * WRAP_W;
          if (p.wrapT >= WRAP_T) { p.wrapped = true; p.ang = 0; }
          return;
        }
        if (p.slot === OUTS) {
          if (!p.task) { p.task = true; tasks.push({ from: PACK, to: pickOne(SHIP), ready: true }); }
          return;
        }
        var ready = p.slot === BUILD ? p.cases >= PER_PALLET : true;
        if (ready && !pline.some(function (q) { return q.slot === p.slot - 1; })) p.slot--;
      });

      arm.t = Math.min(arm.dur, arm.t + dt);
      var done = arm.t >= arm.dur, pal = buildPallet();
      var caseReady = cases.length && cases[0].y >= CASE_PICK - 0.01;
      if (arm.st === 'idle' || (arm.st === 'toHome' && done)) {
        if (pal && pal.cases < PER_PALLET && caseReady) armGo('toPick', { x: CASEX, y: CASE_PICK }, 1.5);
        else if (arm.st !== 'toHome' && Math.hypot(armPos().x - HOME.x, armPos().y - HOME.y) > 0.5) armGo('toHome', HOME, 1.2);
        else arm.st = 'idle';
      } else if (arm.st === 'toPick' && done) {
        armGo('grip', { x: CASEX, y: CASE_PICK }, 0.4);
      } else if (arm.st === 'grip' && done) {
        if (cases.length && pal) { cases.shift(); arm.hold = true; arm.k = pal.cases; armGo('toPlace', caseSpot(arm.k), 1.8); }
        else arm.st = 'idle';
      } else if (arm.st === 'toPlace' && done) {
        armGo('release', caseSpot(arm.k), 0.4);
      } else if (arm.st === 'release' && done) {
        if (pal) pal.cases++;
        arm.hold = false; arm.st = 'idle';
      }
    }

    var RL = 18, GAP = 8, HOLD = RL / 2 + 6, LOOK = 56, ACC = 5, DEC = 6;
    var VE = 15, VL = 12, VZONE = 8, VAISLE = 8, VIN = 5, VOUT = 3, VT = 3, HANDLE = 14, HRACK = 26;
    var t = 0, moves = 0;
    var robots = [];
    for (var i = 0; i < 8; i++) {
      robots.push({
        id: i, route: [], ei: 0, off: 0, v: 0, h: 0, loaded: false, loadKind: null, task: null, phase: 'idle', docked: false,
        at: -1, dwell: 0, batt: 0.5 + rand() * 0.45, held: [], waiting: false, spot: null, m1: false, m2: false
      });
    }

    function edgeOf(r) { return edges[r.route[r.ei]]; }
    function posOf(r) { var e = edgeOf(r), A = nodes[e.a]; return { x: A.x + e.ux * r.off, y: A.y + e.uy * r.off }; }
    function headingOf(r) { var e = edgeOf(r); return e.type === 'out' ? Math.atan2(-e.uy, -e.ux) : Math.atan2(e.uy, e.ux); }
    function distTo(r, nid) {
      var e = edgeOf(r);
      if (r.docked) return SPT[e.b].d[nid];
      return (e.len - r.off) + SPT[e.b].d[nid];
    }
    function aheadOn(r, eid, from) {
      var g = Infinity;
      for (var j = 0; j < robots.length; j++) {
        var o = robots[j];
        if (o === r || o.route[o.ei] !== eid) continue;
        if (o.off > from + 1e-6 || (from === 0 && o.off >= 0)) g = Math.min(g, o.off - from);
      }
      return g;
    }
    function atBay(r) { return r.docked && stations[r.at].kind === 'bay' && r.task && (r.phase === 'picking' || r.phase === 'dropping'); }

    function dockAt(r, sid, phase, task, dwell) {
      var st = stations[sid];
      r.route = [st.inE]; r.ei = 0; r.off = edges[st.inE].len; r.docked = true; r.at = sid;
      r.phase = phase; r.task = task || null; r.dwell = dwell || 0; if (st.kind !== 'bay') st.occ = r; r.h = headingOf(r);
      if (phase === 'parked' || phase === 'charging') { st.claim = r; r.spot = sid; }
      if (phase === 'picking') st.bound = r;
      if (phase === 'dropping') { r.loaded = true; r.loadKind = 'pallet'; }
    }

    function releaseAhead(r) {
      var e = edgeOf(r);
      r.held = r.held.filter(function (h) {
        if (!r.docked && h.n === e.a) { h.k = 0; return true; }
        if (!r.docked && h.n === e.b) { h.k = 1; return true; }
        if (nodes[h.n].res === r) nodes[h.n].res = null;
        return false;
      });
      stations.forEach(function (s) { if (s.occ === r && e.id !== s.inE && e.id !== s.outE) s.occ = null; });
    }

    function goTo(r, sid) {
      var st = stations[sid], e = edgeOf(r);
      releaseAhead(r);
      if (r.docked) {
        var p = path(e.b, st.node);
        if (!p.length) { if (e.b === st.node) arrive(r); return; }
        r.route = p; r.ei = 0; r.off = 0; r.docked = false; r.dwell = 0;
      } else {
        r.route = [e.id].concat(path(e.b, st.node)); r.ei = 0;
      }
    }

    function arrive(r) {
      var st = stations[nodes[edgeOf(r).b].station];
      r.docked = true; r.at = st.id; r.dwell = 0; r.v = 0; r.waiting = false; r.m1 = r.m2 = false;
      if (r.phase === 'toPick') r.phase = 'picking';
      else if (r.phase === 'toDrop') r.phase = 'dropping';
      else if (r.phase === 'toCharge') r.phase = 'charging';
      else if (r.phase === 'toPark') r.phase = 'parked';
    }

    function isFree(r) {
      if (r.task) return false;
      if (r.phase === 'charging' || r.phase === 'toCharge') return r.batt > 0.35;
      return r.batt >= 0.25 && (r.phase === 'idle' || r.phase === 'toPark' || r.phase === 'parked');
    }
    function dispatch() {
      for (var k = 0; k < tasks.length; k++) {
        var tk = tasks[k];
        if (!tk.ready) continue;
        var st = stations[tk.from];
        if (st.bound) continue;
        var best = null, bd = Infinity;
        for (var j = 0; j < robots.length; j++) {
          var r = robots[j];
          if (!isFree(r)) continue;
          var d = distTo(r, st.node);
          if (d < bd) { bd = d; best = r; }
        }
        if (!best) return;
        tasks.splice(k, 1); k--;
        st.bound = best;
        if (best.spot !== null) { stations[best.spot].claim = null; best.spot = null; }
        best.task = tk; best.phase = 'toPick';
        goTo(best, tk.from);
      }
    }
    function rest(r) {
      function nearest(list) {
        var best = null, bd = Infinity;
        list.forEach(function (sid) {
          var s = stations[sid];
          if ((s.occ && s.occ !== r) || (s.claim && s.claim !== r)) return;
          var d = distTo(r, s.node);
          if (d < bd) { bd = d; best = sid; }
        });
        return best;
      }
      var sid = r.batt < 0.9 ? nearest(CH) : null, phase = 'toCharge';
      if (sid === null) { sid = nearest(PK); phase = 'toPark'; }
      if (sid === null) { sid = nearest(CH); phase = 'toCharge'; }
      if (sid === null) return;
      stations[sid].claim = r; r.spot = sid; r.phase = phase;
      goTo(r, sid);
    }

    function tryReserve(r, nd, ne, k, dist) {
      var st = ne.type === 'in' ? stations[nodes[ne.b].station] : null;
      if (st && st.occ && st.occ !== r) {
        if (nd.res === r && dist < HOLD + 1) {
          var lane = nd.out.filter(function (eid) { return edges[eid].type !== 'in'; })[0];
          r.route = r.route.slice(0, k).concat([lane], path(edges[lane].b, st.node));
          return true;
        }
        if (nd.res === r) { nd.res = null; r.held = r.held.filter(function (h) { return h.n !== nd.id; }); }
        return false;
      }
      if (nd.res === r) { if (st) st.occ = r; return true; }
      if (nd.res) return false;
      if (!st && aheadOn(r, ne.id, 0) < RL + GAP) return false;
      nd.res = r; r.held.push({ n: nd.id, k: k });
      if (st) st.occ = r;
      return true;
    }
    function releaseBehind(r) {
      r.held = r.held.filter(function (h) {
        if (r.ei > h.k || (r.ei === h.k && r.off > RL * 0.65)) {
          if (nodes[h.n].res === r) nodes[h.n].res = null;
          return false;
        }
        return true;
      });
    }
    function advance(r, ds) {
      r.off += ds;
      var e = edgeOf(r);
      while (r.off >= e.len - 1e-6) {
        if (r.ei >= r.route.length - 1) { r.off = e.len; arrive(r); return; }
        r.off -= e.len;
        if (e.type === 'out') { var st = stations[nodes[e.a].station]; if (st.occ === r) st.occ = null; }
        r.ei++; e = edgeOf(r);
      }
    }

    function driveStep(r, dt) {
      var e = edgeOf(r);
      var vmax = e.type === 'in' ? VIN : e.type === 'out' ? VOUT : e.type === 'aisle' ? VAISLE : (r.loaded ? VL : VE);
      var p = posOf(r);
      if (e.type === 'lane' && p.x > 572 && p.y > 316) vmax = Math.min(vmax, VZONE);
      var endStop = Infinity, blockStop = Infinity, vCap = vmax;
      var gap = aheadOn(r, e.id, r.off);
      var dist = e.len - r.off, i = r.ei;
      while (dist <= LOOK) {
        var ce = edges[r.route[i]];
        if (i >= r.route.length - 1) { endStop = dist; break; }
        var ne = edges[r.route[i + 1]], nd = nodes[ce.b];
        if (gap < dist) break;
        if (isJunction(nd) && !tryReserve(r, nd, ne, i + 1, dist)) { blockStop = Math.min(blockStop, dist - HOLD); break; }
        ne = edges[r.route[i + 1]];
        if (ce.ux * ne.ux + ce.uy * ne.uy < 0.94) vCap = Math.min(vCap, Math.sqrt(VT * VT + 2 * DEC * dist));
        var g = aheadOn(r, ne.id, 0);
        if (g < Infinity) gap = Math.min(gap, dist + g);
        dist += ne.len; i++;
      }
      if (gap < Infinity) blockStop = Math.min(blockStop, gap - (RL + GAP));
      var stopD = Math.min(endStop, blockStop);
      var target = Math.min(vCap, Math.sqrt(2 * DEC * Math.max(0, stopD)));
      r.v = r.v < target ? Math.min(target, r.v + ACC * dt) : target;
      var ds = Math.min(r.v * dt, Math.max(0, stopD));
      r.waiting = r.v < 0.3 && blockStop <= endStop && blockStop < 1.5;
      r.batt = Math.max(0.05, r.batt - dt / 28800);
      if (ds > 0) advance(r, ds);
      releaseBehind(r);
    }

    function dockStep(r, dt) {
      var st = stations[r.at];
      r.dwell += dt;
      if (r.phase === 'charging') { r.batt = Math.min(1, r.batt + dt / 7200); return; }
      if (r.phase !== 'picking' && r.phase !== 'dropping') return;
      var bay = st.kind === 'bay', Ht = bay ? HRACK : HANDLE, f = r.dwell / Ht;
      if (!r.m1 && f >= 0.35) {
        r.m1 = true;
        if (r.phase === 'picking') {
          r.loaded = true; r.loadKind = 'pallet';
          if (bay) { r.task.cell.count--; r.task.cell.outRes--; }
          if (st.id === PACK) { r.loadKind = 'wrapped'; for (var q = 0; q < pline.length; q++) if (pline[q].slot === OUTS) { pline.splice(q, 1); break; } }
        } else if (bay) r.loaded = false;
      }
      if (!r.m2 && f >= 0.65) {
        r.m2 = true;
        if (r.phase === 'dropping') {
          r.loaded = false;
          if (bay) { r.task.cell.count++; r.task.cell.inRes--; }
          else if (SHIP.indexOf(st.id) >= 0) { st.fill++; if (st.fill >= 8 && !st.clearAt) st.clearAt = t + 110; }
          else if (LIN.indexOf(st.id) >= 0) st.items.push(t);
        }
      }
      if (f < 1) return;
      r.m1 = r.m2 = false;
      if (r.phase === 'picking') {
        st.bound = null; r.phase = 'toDrop';
        goTo(r, r.task.to);
      } else {
        moves++; r.task = null; r.phase = 'idle'; r.loadKind = null;
        dispatch();
        if (!r.task) rest(r);
      }
    }

    function poseOf(r) {
      var p = posOf(r);
      if (!atBay(r)) return { x: p.x, y: p.y, h: r.h, f: -1 };
      var st = stations[r.at], f = Math.min(1, r.dwell / HRACK), side = r.task.side;
      var face = side === 0 ? Math.PI : 0, rot, reach;
      if (f < 0.15) { rot = f / 0.15; reach = 0; }
      else if (f < 0.35) { rot = 1; reach = (f - 0.15) / 0.2; }
      else if (f < 0.65) { rot = 1; reach = 1; }
      else if (f < 0.85) { rot = 1; reach = 1 - (f - 0.65) / 0.2; }
      else { rot = 1 - (f - 0.85) / 0.15; reach = 0; }
      return { x: p.x + (side === 0 ? -5 : 5) * ease(reach), y: p.y, h: st.h + angDiff(st.h, face) * ease(rot), f: f };
    }

    var ped = { active: false, y: 0, dir: 1, next: 25 };
    var crossNodes = [nodes[N(WALK, TOP)], nodes[N(WALK, BOT)]];
    function pedStep(dt) {
      if (!ped.active) {
        ped.next -= dt;
        if (ped.next <= 0) { ped.active = true; ped.dir = rand() < 0.5 ? 1 : -1; ped.y = ped.dir > 0 ? 14 : 436; }
        return;
      }
      var ny = ped.y + ped.dir * 11 * dt;
      crossNodes.forEach(function (nd) {
        var d = (nd.y - ped.y) * ped.dir;
        if (d > 0 && d < 22) { if (nd.res && nd.res !== ped) ny = ped.y; else nd.res = ped; }
        if (d < -14 && nd.res === ped) nd.res = null;
      });
      ped.y = ny;
      if (ped.y < 12 || ped.y > 438) { ped.active = false; ped.next = 45 + rand() * 70; }
    }

    function upkeep() {
      flows.forEach(function (f) {
        while (f.next <= t) {
          var tk = makeTask(f);
          if (tk) tasks.push(tk);
          f.next += expo(3600 / f.rate);
        }
      });
      LIN.forEach(function (sid) { var s = stations[sid]; while (s.items.length && t - s.items[0] > 170) s.items.shift(); });
      SHIP.forEach(function (sid) { var s = stations[sid]; if (s.clearAt && t > s.clearAt) { s.fill = 0; s.clearAt = 0; } });
    }

    function step(dt) {
      t += dt;
      upkeep();
      dispatch();
      pedStep(dt);
      packStep(dt);
      for (var j = 0; j < robots.length; j++) { var r = robots[j]; if (r.docked) dockStep(r, dt); else driveStep(r, dt); }
      robots.forEach(function (r) {
        if (atBay(r)) { r.h = poseOf(r).h; return; }
        var th = headingOf(r), d = angDiff(r.h, th);
        r.h += Math.max(-2.6 * dt, Math.min(2.6 * dt, d));
      });
    }

    function cellAt(ai, side, bi) { for (var k = 0; k < cells.length; k++) { var c = cells[k]; if (c.ai === ai && c.side === side && c.bi === bi) return c; } }
    var c1 = cellAt(1, 0, 3); c1.count = Math.max(1, c1.count); c1.outRes++;
    var c2 = cellAt(2, 1, 5); c2.count = Math.min(2, c2.count); c2.inRes++;
    dockAt(robots[0], LOUT[0], 'picking', { from: LOUT[0], to: SHIP[1], ready: true }, 4);
    dockAt(robots[1], BAY[1][3], 'picking', { from: BAY[1][3], to: SHIP[1], cell: c1, side: 0, ready: true }, 3);
    dockAt(robots[2], SHIP[0], 'dropping', { from: LOUT[1], to: SHIP[0] }, 6);
    dockAt(robots[3], RCV[1], 'picking', { from: RCV[1], to: LIN[2], ready: true }, 2);
    dockAt(robots[4], LIN[0], 'dropping', { from: RCV[0], to: LIN[0] }, 10);
    dockAt(robots[5], CH[0], 'charging'); robots[5].batt = 0.34;
    dockAt(robots[6], PK[1], 'parked');
    dockAt(robots[7], BAY[2][5], 'dropping', { from: LOUT[2], to: BAY[2][5], cell: c2, side: 1 }, 1);
    stations[SHIP[0]].fill = 5; stations[SHIP[1]].fill = 2; stations[SHIP[2]].fill = 7;
    stations[LIN[1]].items = [-60]; stations[LIN[2]].items = [-120];
    tasks.push({ from: LOUT[1], to: SHIP[2], ready: true }, { from: RCV[0], to: LIN[1], ready: true });
    pline.push({ slot: 0, x: SLOTX[0], cases: PER_PALLET, wrapped: true, wrapT: WRAP_T, ang: 0, task: false });
    pline.push({ slot: 2, x: SLOTX[2], cases: PER_PALLET, wrapped: false, wrapT: 20, ang: 20 * WRAP_W, task: false });
    pline.push({ slot: 4, x: SLOTX[4], cases: 9, wrapped: false, wrapT: 0, ang: 0, task: false });
    cases.push({ y: 150 }, { y: 120 });

    var plan = document.createElement('canvas'), pctx = plan.getContext('2d');
    var scale = 1, dpr = 1;

    function label(g, text, x, y, size, opts) {
      g.save();
      g.fillStyle = (opts && opts.color) || C.muted;
      g.font = ((opts && opts.weight) || 500) + ' ' + size + 'px ' + CANVAS_FONT;
      g.textAlign = (opts && opts.align) || 'left';
      if (opts && opts.rotate) { g.translate(x, y); g.rotate(opts.rotate); g.fillText(text, 0, 0); }
      else g.fillText(text, x, y);
      g.restore();
    }
    function rollers(g, x, y, w, h, step) {
      g.strokeRect(x, y, w, h);
      g.beginPath();
      for (var yy = y + step; yy < y + h; yy += step) { g.moveTo(x + 2, yy); g.lineTo(x + w - 2, yy); }
      g.stroke();
    }
    function rollersX(g, x, y, w, h, step) {
      g.strokeRect(x, y, w, h);
      g.beginPath();
      for (var xx = x + step; xx < x + w; xx += step) { g.moveTo(xx, y + 2); g.lineTo(xx, y + h - 2); }
      g.stroke();
    }
    function person(g, x, y) {
      g.fillStyle = C.ink; g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.walk; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.stroke();
    }

    function drawPlan(g, small) {
      g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
      g.lineJoin = 'miter';

      g.lineWidth = 1; g.strokeStyle = C.cad; g.fillStyle = '#fff';
      [610, 670, 730, 110, 190].forEach(function (x) {
        g.fillRect(x - 15, 447, 30, 40); g.strokeRect(x - 15, 447, 30, 40);
        g.beginPath(); g.moveTo(x - 15, 452); g.lineTo(x + 15, 452); g.stroke();
      });

      g.fillStyle = 'rgba(21,128,61,0.10)'; g.fillRect(258, 10, 14, 428);
      g.strokeStyle = C.walk; g.lineWidth = 1; g.setLineDash([5, 3]);
      g.beginPath(); g.moveTo(258, 10); g.lineTo(258, 438); g.moveTo(272, 10); g.lineTo(272, 438); g.stroke();
      g.strokeStyle = C.amber; g.lineWidth = 1.4; g.setLineDash([6, 4]); g.strokeRect(573, 314, 213, 124);
      g.setLineDash([]);

      g.strokeStyle = C.wall; g.lineWidth = 3;
      g.beginPath();
      g.moveTo(8, 440); g.lineTo(8, 8); g.lineTo(792, 8); g.lineTo(792, 440);
      [730, 670, 610, 190, 110].forEach(function (d) { g.lineTo(d + 16, 440); g.moveTo(d - 16, 440); });
      g.lineTo(8, 440);
      g.stroke();
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(278, 8); g.lineTo(278, 36); g.moveTo(278, 68); g.lineTo(278, 314); g.moveTo(278, 346); g.lineTo(278, 440); g.stroke();
      g.lineWidth = 1; g.strokeStyle = C.cad;
      [730, 670, 610, 190, 110].forEach(function (d) { g.fillStyle = '#E7EAED'; g.fillRect(d - 12, 432, 24, 7); g.strokeRect(d - 12, 432, 24, 7); });
      g.strokeStyle = C.wall; g.beginPath(); g.moveTo(278, 36); g.lineTo(272, 40); g.moveTo(278, 314); g.lineTo(272, 318); g.stroke();

      g.fillStyle = C.cad;
      [[130, 150], [130, 270], [200, 150], [200, 270], [322, 156], [322, 252], [390, 156], [390, 252], [460, 156], [460, 252], [528, 156], [528, 252], [640, 140], [700, 300]]
        .forEach(function (c) { g.fillRect(c[0] - 3, c[1] - 3, 6, 6); });

      g.fillStyle = '#E9ECEF'; g.fillRect(10, 352, 56, 86);
      g.strokeStyle = C.cad; g.strokeRect(10, 352, 56, 86);
      g.beginPath(); g.moveTo(10, 395); g.lineTo(66, 395); g.moveTo(38, 395); g.lineTo(38, 438); g.stroke();

      [95, 165, 235].forEach(function (cx, i) {
        g.strokeStyle = C.cad; g.lineWidth = 1;
        rollers(g, cx - 14, 90, 28, 28, 4);
        g.fillStyle = '#fff';
        g.fillRect(cx - 18, 122, 36, 56); g.strokeRect(cx - 18, 122, 36, 56);
        g.fillRect(cx - 18, 186, 36, 56); g.strokeRect(cx - 18, 186, 36, 56);
        g.strokeStyle = C.cadSoft; g.strokeRect(cx - 12, 128, 24, 18); g.beginPath(); g.arc(cx, 214, 9, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = C.cad;
        rollers(g, cx - 14, 246, 28, 46, 4);
        if (!small) label(g, 'Line ' + (i + 1), cx, 168, 9, { align: 'center' });
      });

      var rng = 99;
      function r2() { rng = (rng * 16807) % 2147483647; return rng / 2147483647; }
      ROWS.forEach(function (row, ri) {
        var x0 = row[0], x1 = row[1], mid = (x0 + x1) / 2;
        g.strokeStyle = C.cad; g.lineWidth = 1; g.strokeRect(x0, 84, x1 - x0, 192);
        g.beginPath(); g.moveTo(mid, 84); g.lineTo(mid, 276);
        for (var y = 84; y <= 276; y += 24) { g.moveTo(x0, y); g.lineTo(x1, y); }
        g.stroke();
        g.fillStyle = C.wall;
        for (var yp = 84; yp <= 276; yp += 24) { g.fillRect(x0 - 1, yp - 1, 2.4, 2.4); g.fillRect(x1 - 1.4, yp - 1, 2.4, 2.4); }
        var backHalf = ri === 0 ? [x0, mid] : ri === ROWS.length - 1 ? [mid, x1] : null;
        if (backHalf) {
          for (var yy = 84; yy < 276; yy += 24) if (r2() < 0.75) {
            g.fillStyle = 'rgba(1,31,64,' + (0.2 + 0.15 * Math.floor(r2() * 3)) + ')';
            g.fillRect((backHalf[0] + backHalf[1]) / 2 - 7, yy + 6, 14, 12);
          }
        }
      });

      g.strokeStyle = C.cad; g.fillStyle = '#fff'; g.lineWidth = 1;
      g.fillRect(612, 78, 112, 14); g.strokeRect(612, 78, 112, 14);
      [632, 668, 704].forEach(function (x) { g.strokeRect(x - 6, 80, 12, 10); });
      person(g, 632, 102); person(g, 668, 102); person(g, 704, 102);
      g.strokeStyle = C.cad; g.lineWidth = 1;
      rollers(g, CASEX - 6, 80, 12, 124, 4);
      rollersX(g, 597, PLY - 7, 155, 14, 4);
      g.strokeStyle = C.wall; g.strokeRect(733, PLY - 10, 17, 20);
      g.beginPath(); g.moveTo(733, PLY - 10); g.lineTo(750, PLY + 10); g.moveTo(750, PLY - 10); g.lineTo(733, PLY + 10); g.stroke();
      g.strokeStyle = '#8E98A3'; g.setLineDash([2, 2]); g.strokeRect(684, 178, 70, 90); g.setLineDash([]);
      g.fillStyle = '#8E98A3';[[684, 178], [754, 178], [684, 268], [754, 268]].forEach(function (pp) { g.fillRect(pp[0] - 1.5, pp[1] - 1.5, 3, 3); });
      g.strokeStyle = C.red; g.lineWidth = 1; g.setLineDash([1.5, 1.5]); g.beginPath(); g.moveTo(684, PLY - 9); g.lineTo(684, PLY + 9); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#E3E7EB'; g.strokeStyle = C.wall; g.beginPath(); g.arc(ARMB.x, ARMB.y, 7, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.strokeStyle = C.wall; g.beginPath(); g.arc(SLOTX[WRAPS], PLY, 13, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = C.cad; g.beginPath(); g.arc(SLOTX[WRAPS], PLY, 16, 0, Math.PI * 2); g.stroke();
      g.fillStyle = C.wall; g.fillRect(SLOTX[WRAPS] - 3, PLY - 23, 6, 6);
      g.strokeStyle = C.cad;
      for (var a = 0; a < 3; a++) for (var b = 0; b < 2; b++) {
        var px = 586 + a * 16, py = 150 + b * 20;
        g.strokeRect(px, py, 13, 16);
        g.beginPath(); g.moveTo(px, py); g.lineTo(px + 13, py + 16); g.moveTo(px + 13, py); g.lineTo(px, py + 16); g.stroke();
      }

      SHIP.forEach(function (sid) {
        var s = stations[sid];
        for (var c = 0; c < 2; c++) for (var rr = 0; rr < 4; rr++) g.strokeRect(s.x - 14 + c * 14, 366 + rr * 16, 14, 16);
      });
      RCV.forEach(function (sid) {
        var s = stations[sid];
        for (var c = 0; c < 2; c++) for (var rr = 0; rr < 3; rr++) g.strokeRect(s.x - 14 + c * 14, 366 + rr * 21, 14, 21);
      });

      g.fillStyle = '#fff';
      [TOP, BOT].forEach(function (y) { for (var k = -12; k <= 10; k += 5) g.fillRect(259, y + k, 12, 2.5); });

      stations.forEach(function (s) {
        if (s.kind === 'bay') return;
        var A = nodes[s.attach], len = Math.hypot(s.dx, s.dy), ux = s.dx / len, uy = s.dy / len;
        g.strokeStyle = C.blue; g.lineWidth = 2;
        g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(s.x, s.y); g.stroke();
        g.fillStyle = s.kind === 'pick' ? C.green : s.kind === 'drop' ? C.navy : s.kind === 'charge' ? C.orange : C.park;
        var mx = s.x + ux * 8, my = s.y + uy * 8;
        if (uy) g.fillRect(mx - 4.5, my - 2.25, 9, 4.5); else g.fillRect(mx - 2.25, my - 4.5, 4.5, 9);
        if (s.kind === 'charge' || s.kind === 'park') { g.strokeStyle = s.kind === 'charge' ? C.orange : C.park; g.lineWidth = 1; g.strokeRect(s.x - 8, s.y - 12, 16, 24); }
      });

      g.strokeStyle = C.blue; g.lineCap = 'square';
      edges.forEach(function (e) {
        if (e.type !== 'lane' && e.type !== 'aisle') return;
        g.lineWidth = e.type === 'aisle' ? 2 : 2.6;
        g.beginPath(); g.moveTo(nodes[e.a].x, nodes[e.a].y); g.lineTo(nodes[e.b].x, nodes[e.b].y); g.stroke();
      });
      g.lineCap = 'butt';
      function chevron(x, y, ang) {
        g.save(); g.translate(x, y); g.rotate(ang);
        g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 1.4;
        g.beginPath(); g.moveTo(-2.5, -3.5); g.lineTo(2, 0); g.lineTo(-2.5, 3.5); g.stroke();
        g.restore();
      }
      edges.forEach(function (e) {
        if (e.type !== 'lane' || e.len < 40) return;
        for (var s = 22; s < e.len - 10; s += 46) chevron(nodes[e.a].x + e.ux * s, nodes[e.a].y + e.uy * s, Math.atan2(e.uy, e.ux));
      });
      AISLES.forEach(function (a) { [72, 180, 288].forEach(function (y) { chevron(a.x, y, a.up ? -Math.PI / 2 : Math.PI / 2); }); });

      if (!small) {
        label(g, 'Production', 44, 32, 10, { weight: 600 });
        label(g, 'Chargers', 734, 30, 9);
        label(g, 'Racking', 302, 79, 9, { weight: 600 });
        label(g, 'Packing', 578, 76, 9, { weight: 600 });
        label(g, 'Palletiser', 686, 174, 8);
        label(g, 'Wrapper', SLOTX[WRAPS], PLY + 27, 8, { align: 'center' });
        label(g, 'Office', 14, 388, 9);
        label(g, 'Walkway', 268, 230, 8, { rotate: -Math.PI / 2, color: C.walk });
        label(g, 'Receiving', 88, 470, 10, { weight: 600, align: 'right' });
        label(g, 'Shipping', 590, 470, 10, { weight: 600, align: 'right' });
        label(g, '0.8 m/s', 783, 432, 8, { align: 'right', color: '#9A7413' });
      }
      g.strokeStyle = C.muted; g.fillStyle = C.muted; g.lineWidth = 1;
      g.beginPath(); g.moveTo(260, 464); g.lineTo(360, 464); g.moveTo(260, 460); g.lineTo(260, 468); g.moveTo(310, 461); g.lineTo(310, 467); g.moveTo(360, 460); g.lineTo(360, 468); g.stroke();
      g.fillRect(260, 463, 50, 2);
      if (!small) label(g, '10 m', 366, 468, 9);
    }

    function pallet(x, y, w, h, alpha) {
      ctx.fillStyle = alpha ? 'rgba(1,31,64,' + alpha + ')' : C.navy;
      ctx.fillRect(x - w / 2, y - h / 2, w, h);
    }
    function pendingAt(sid) {
      var b = stations[sid].bound, n = b && !b.loaded ? 1 : 0;
      for (var k = 0; k < tasks.length; k++) if (tasks[k].from === sid && tasks[k].ready) n++;
      return n;
    }
    function casePallet(x, y, n, ang, wrapped) {
      ctx.save(); ctx.translate(x, y); if (ang) ctx.rotate(ang);
      ctx.fillStyle = C.wood; ctx.fillRect(-6, -5, 12, 10);
      ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 0.5;
      var full = Math.floor(n / 4), part = n % 4, pos = [[-3, -2.5], [3, -2.5], [-3, 2.5], [3, 2.5]];
      function layer(count, shade, odd) {
        for (var i = 0; i < count; i++) {
          ctx.fillStyle = shade;
          ctx.fillRect(pos[i][0] - 2.7 + (odd ? 0.3 : 0), pos[i][1] - 2.2 + (odd ? 0.25 : 0), 5.4, 4.4);
          ctx.strokeRect(pos[i][0] - 2.7 + (odd ? 0.3 : 0), pos[i][1] - 2.2 + (odd ? 0.25 : 0), 5.4, 4.4);
        }
      }
      if (full > 0 && part > 0) layer(4, C.kraftDark, (full - 1) % 2);
      if (part > 0) layer(part, C.kraft, full % 2);
      else if (full > 0) layer(4, C.kraft, (full - 1) % 2);
      if (wrapped) {
        ctx.fillStyle = C.film; ctx.fillRect(-6.3, -5.3, 12.6, 10.6);
        ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(-5, -4); ctx.lineTo(1, -4); ctx.stroke();
      }
      ctx.restore();
    }
    function caseBox(x, y) {
      ctx.fillStyle = C.kraft; ctx.fillRect(x - 2.7, y - 2.2, 5.4, 4.4);
      ctx.strokeStyle = C.kraftDark; ctx.lineWidth = 0.5; ctx.strokeRect(x - 2.7, y - 2.2, 5.4, 4.4);
    }

    function drawPacking() {
      cases.forEach(function (c) { caseBox(CASEX, c.y); });
      pline.forEach(function (p) {
        var wrapping = p.slot === WRAPS && !p.wrapped && Math.abs(p.x - SLOTX[WRAPS]) < 0.05;
        casePallet(p.x, PLY, p.cases, wrapping ? p.ang : 0, p.wrapped);
        if (wrapping) {
          var k = p.wrapT / WRAP_T, cx = SLOTX[WRAPS];
          ctx.strokeStyle = 'rgba(150,200,232,' + (0.35 + 0.5 * k) + ')'; ctx.lineWidth = 1 + 1.5 * k;
          ctx.beginPath(); ctx.arc(cx, PLY, 9, 0, Math.PI * 2); ctx.stroke();
          var cx2 = cx + 8 * Math.cos(p.ang - Math.PI / 2), cy2 = PLY + 8 * Math.sin(p.ang - Math.PI / 2);
          ctx.strokeStyle = 'rgba(150,200,232,0.9)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(cx, PLY - 20); ctx.lineTo(cx2, cy2); ctx.stroke();
        }
      });
      var g = armPos(), bx = ARMB.x, by = ARMB.y, L1 = 20, L2 = 18;
      var dx = g.x - bx, dy = g.y - by, d = Math.max(3, Math.min(L1 + L2 - 0.3, Math.hypot(dx, dy)));
      var a = Math.atan2(dy, dx), b = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
      var ex = bx + L1 * Math.cos(a + b), ey = by + L1 * Math.sin(a + b);
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#8F6A12'; ctx.lineWidth = 5.4;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.lineTo(g.x, g.y); ctx.stroke();
      ctx.strokeStyle = C.amber; ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.lineTo(g.x, g.y); ctx.stroke();
      ctx.lineCap = 'butt';
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ex, ey, 2, 0, Math.PI * 2); ctx.fill();
      if (arm.hold) caseBox(g.x, g.y);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.strokeRect(g.x - 3.2, g.y - 2.7, 6.4, 5.4);
    }

    function drawDynamic() {
      cells.forEach(function (c) {
        if (c.count <= 0) return;
        ctx.fillStyle = 'rgba(1,31,64,' + [0, 0.28, 0.48, 0.7][c.count] + ')';
        ctx.fillRect(c.cx - 7, c.cy - 6, 14, 12);
      });
      LOUT.forEach(function (sid) { var s = stations[sid], n = Math.min(3, pendingAt(sid)); for (var k = 0; k < n; k++) pallet(s.x, 284 - k * 15, 12, 10, 0.85); });
      LIN.forEach(function (sid) { var s = stations[sid], n = Math.min(2, s.items.length); for (var k = 0; k < n; k++) pallet(s.x, 97 + k * 14, 12, 10, 0.85); });
      RCV.forEach(function (sid) {
        var s = stations[sid], n = Math.min(6, pendingAt(sid));
        for (var k = 0; k < n; k++) pallet(s.x - 7 + (k % 2) * 14, 418 - Math.floor(k / 2) * 21, 11, 16, 0.7);
      });
      SHIP.forEach(function (sid) {
        var s = stations[sid], n = Math.min(8, s.fill);
        for (var k = 0; k < n; k++) pallet(s.x - 7 + (k % 2) * 14, 427 - Math.floor(k / 2) * 16, 11, 12, 0.7);
      });

      drawPacking();

      if (ped.active) {
        ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(265, ped.y, 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = C.walk; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(265, ped.y, 5.5, 0, Math.PI * 2); ctx.stroke();
      }

      robots.forEach(drawRobot);
    }

    function rr(x, y, w, h, q) {
      ctx.beginPath();
      ctx.moveTo(x + q, y); ctx.lineTo(x + w - q, y); ctx.quadraticCurveTo(x + w, y, x + w, y + q);
      ctx.lineTo(x + w, y + h - q); ctx.quadraticCurveTo(x + w, y + h, x + w - q, y + h);
      ctx.lineTo(x + q, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - q);
      ctx.lineTo(x, y + q); ctx.quadraticCurveTo(x, y, x + q, y); ctx.closePath();
    }
    function drawRobot(r) {
      var p = poseOf(r);
      var moving = p.f >= 0.35 && p.f < 0.65;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.h);
      ctx.fillStyle = C.ink;
      ctx.fillRect(-6, -6.4, 4, 1.6); ctx.fillRect(2, -6.4, 4, 1.6); ctx.fillRect(-6, 4.8, 4, 1.6); ctx.fillRect(2, 4.8, 4, 1.6);
      ctx.fillStyle = r.phase === 'charging' ? C.orange : C.blue;
      rr(-9, -5, 18, 10, 2.2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(7, -3.5, 1.6, 7);
      if (r.loaded && !moving) {
        if (r.loadKind === 'wrapped') { ctx.restore(); casePallet(p.x, p.y, PER_PALLET, p.h, true); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.h); }
        else {
          ctx.fillStyle = C.navy; ctx.fillRect(-6.5, -5.5, 12, 11);
          ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(-6.5, -1.8); ctx.lineTo(5.5, -1.8); ctx.moveTo(-6.5, 1.8); ctx.lineTo(5.5, 1.8); ctx.stroke();
        }
      }
      if (r.waiting) { ctx.strokeStyle = C.red; ctx.lineWidth = 1.8; rr(-11.5, -7.5, 23, 15, 3); ctx.stroke(); }
      ctx.restore();
      if (moving) {
        var c = r.task.cell, k = ease((p.f - 0.35) / 0.3);
        var fromX = r.phase === 'picking' ? c.cx : p.x, fromY = r.phase === 'picking' ? c.cy : p.y;
        var toX = r.phase === 'picking' ? p.x : c.cx, toY = r.phase === 'picking' ? p.y : c.cy;
        ctx.fillStyle = C.navy; ctx.fillRect(fromX + (toX - fromX) * k - 6.5, fromY + (toY - fromY) * k - 5.5, 13, 11);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.8; ctx.strokeRect(fromX + (toX - fromX) * k - 6.5, fromY + (toY - fromY) * k - 5.5, 13, 11);
      }
    }

    var clockEl = document.getElementById('clock'), movesEl = document.getElementById('moves'), busyEl = document.getElementById('busy');
    function draw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(plan, 0, 0);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawDynamic();
      var s = Math.floor(7 * 3600 + t), hh = Math.floor(s / 3600) % 24, mm = Math.floor(s / 60) % 60, ss = s % 60;
      clockEl.textContent = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
      movesEl.textContent = moves;
      if (busyEl) busyEl.textContent = robots.filter(function (r) { return r.task; }).length + ' of ' + robots.length;
    }
    function resize() {
      var w = canvas.clientWidth || 640;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * H / W * dpr);
      scale = canvas.width / W;
      plan.width = canvas.width; plan.height = canvas.height;
      pctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawPlan(pctx, w < 480);
      draw();
    }

    var running = !reduce, visible = true, last = 0;
    function frame(now) {
      if (!running || !visible) { last = 0; return; }
      var dt = last ? Math.min(0.05, (now - last) / 1000) * PLAY : 0;
      last = now;
      var n = Math.ceil(dt / 0.1);
      for (var k = 0; k < n; k++) step(dt / n);
      draw();
      requestAnimationFrame(frame);
    }
    function start() { if (running && visible) { last = 0; requestAnimationFrame(frame); } }

    var btn = document.getElementById('playToggle');
    function setBtn() { btn.textContent = running ? 'Pause' : 'Play'; btn.setAttribute('aria-pressed', running ? 'false' : 'true'); }
    on(btn, 'click', function () { running = !running; setBtn(); start(); });
    if ('IntersectionObserver' in window) {
      var vio = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; start(); }, { threshold: 0.05 });
      vio.observe(canvas);
      cleanups.push(function () { vio.disconnect(); });
    }
    on(window, 'resize', resize);

    if (reduce) { for (var w0 = 0; w0 < 3000; w0++) step(0.1); }
    setBtn();
    resize();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!disposed) resize(); });
    start();

    var sweep = document.getElementById('sweep');
    if (reduce || !('IntersectionObserver' in window)) { sweep.classList.add('run'); }
    else {
      var so = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { setTimeout(function () { sweep.classList.add('run'); }, 300); so.disconnect(); }
      }, { threshold: 0.4 });
      so.observe(sweep);
        cleanups.push(function () { so.disconnect(); });
    }
  })();

  /* ICP Request Form */
  (function () {
    var form = document.getElementById('accessForm');
    var status = document.getElementById('formStatus');
    if (!form) return;
    on(form, 'submit', function (e) {
      e.preventDefault();
      var first = null;
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.willValidate) return;
        var ok = el.checkValidity();
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !first) first = el;
      });
      if (first) {
        var lab = form.querySelector('label[for="' + first.id + '"]');
        status.classList.add('err');
        status.textContent = (lab ? lab.firstChild.textContent.trim() : 'This field') + (first.type === 'email' && first.value ? ' needs a valid work email address.' : ' is required.');
        first.focus();
        return;
      }
      status.classList.remove('err');
      var d = new FormData(form);
      var fullName = ((d.get('firstName') || '') + ' ' + (d.get('lastName') || '')).trim();
      var body = [
        'First Name: ' + d.get('firstName'),
        'Last Name: ' + d.get('lastName'),
        'Work Email Address: ' + d.get('email'),
        'Company Name: ' + d.get('company'),
        'Contact Number: ' + (d.get('phone') || '(not provided)')
      ].join('\n');
      var subject = 'simstudio Access Request: ' + d.get('company') + (fullName ? ' (' + fullName + ')' : '');
      window.location.href = 'mailto:sales@anscer.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Your email client has opened a pre-filled request to sales@anscer.com. Send it to complete your request.';
    });
  })();

  /* Quick Fleet Sizing Estimator */
  (function () {
    var movesEl = document.getElementById('est-moves');
    var distEl = document.getElementById('est-dist');
    var speedEl = document.getElementById('est-speed');
    var dwellEl = document.getElementById('est-dwell');
    var chargeEl = document.getElementById('est-charge');
    var availEl = document.getElementById('est-avail');
    var outCycle = document.getElementById('out-cycle');
    var outActive = document.getElementById('out-active');
    var outTotal = document.getElementById('out-total');
    var outSpares = document.getElementById('out-spares');
    if (!movesEl || !outTotal) return;

    function calc() {
      var moves = Math.max(1, parseFloat(movesEl.value) || 80);
      var dist = Math.max(10, parseFloat(distEl.value) || 140);
      var speed = Math.max(0.2, parseFloat(speedEl.value) || 1.2);
      var dwell = Math.max(5, parseFloat(dwellEl.value) || 40);
      var allowance = Math.max(0, parseFloat(chargeEl.value) || 0.25);
      var avail = Math.min(0.99, Math.max(0.5, parseFloat(availEl.value) || 0.95));

      var baseCycleSec = (dist / speed) + dwell;
      var effCycleSec = baseCycleSec * (1 + allowance);
      var active = Math.max(1, Math.ceil((moves * effCycleSec) / 3600));
      var total = Math.max(active, Math.ceil(active / avail));
      var spares = total - active;

      outCycle.textContent = (baseCycleSec / 60).toFixed(1) + ' min';
      outActive.textContent = active + (active === 1 ? ' robot' : ' robots');
      outTotal.textContent = total + (total === 1 ? ' robot' : ' robots');
      outSpares.textContent = spares > 0 ? ('+' + spares + (spares === 1 ? ' spare' : ' spares')) : '0 spares';
    }

    [movesEl, distEl, speedEl, dwellEl, chargeEl, availEl].forEach(function (el) {
      on(el, 'input', calc);
      on(el, 'change', calc);
    });
    calc();
  })();

  /* Interactive 3-Card -> Fleet Row Highlight */
  (function () {
    var cards = root.querySelectorAll('#sizingCards [data-sizing]');
    var demoTargets = root.querySelectorAll('#sizingDemo [data-sizing]');
    if (!cards.length || !demoTargets.length) return;

    function setSizingActive(id) {
      cards.forEach(function (el) { el.classList.toggle('is-active', el.getAttribute('data-sizing') === id); });
      demoTargets.forEach(function (el) { el.classList.toggle('is-active', el.getAttribute('data-sizing') === id); });
    }

    cards.forEach(function (el) {
      var id = el.getAttribute('data-sizing');
      on(el, 'mouseenter', function () { setSizingActive(id); });
      on(el, 'focus', function () { setSizingActive(id); });
      on(el, 'click', function () { setSizingActive(id); });
    });

    root.querySelectorAll('#sizingDemo .fleet-rows > div').forEach(function (el) {
      var id = el.getAttribute('data-sizing');
      on(el, 'mouseenter', function () { setSizingActive(id); });
      on(el, 'click', function () { setSizingActive(id); });
    });
  })();
    
  return dispose;
}
