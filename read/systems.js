
(function(){
  var doc = document.documentElement;
  var bar = document.querySelector('#progress i');
  function st(){ return doc.scrollTop || document.body.scrollTop; }
  function prog(){ var h = doc.scrollHeight - doc.clientHeight; bar.style.width = (h>0 ? st()/h*100 : 0) + '%'; }
  window.addEventListener('scroll', prog, {passive:true}); window.addEventListener('resize', prog); prog();

  var menuBtn = document.getElementById('menuBtn'), overlay = document.getElementById('overlay');
  function setDrawer(o){ document.body.classList.toggle('drawer-open', o); menuBtn.setAttribute('aria-expanded', o ? 'true':'false'); }
  menuBtn.addEventListener('click', function(){ setDrawer(!document.body.classList.contains('drawer-open')); });
  overlay.addEventListener('click', function(){ setDrawer(false); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') setDrawer(false); });

  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  var targets = links.map(function(a){ return document.getElementById(a.getAttribute('data-target')); });
  function offset(){ return window.innerWidth <= 1023 ? 72 : 28; }
  function updateActive(){
    var y = st() + offset() + 40, idx = 0;
    targets.forEach(function(t,i){ if(t && t.getBoundingClientRect().top + st() <= y) idx = i; });
    if(window.innerHeight + st() >= doc.scrollHeight - 4) idx = targets.length - 1;
    links.forEach(function(a,i){ a.classList.toggle('active', i===idx); if(i===idx) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
    var cur = document.getElementById('curTitle'); if(cur){ cur.textContent = links[idx].querySelector('span:last-child').textContent.trim(); }
  }

  var toggles = Array.prototype.slice.call(document.querySelectorAll('.toggle'));
  function setPO(on){ document.body.classList.toggle('po', on); toggles.forEach(function(t){ t.setAttribute('aria-pressed', on?'true':'false'); }); try{ localStorage.setItem('st_po', on?'1':'0'); }catch(e){} updateActive(); prog(); }
  toggles.forEach(function(t){ t.addEventListener('click', function(){ setPO(!document.body.classList.contains('po')); setDrawer(false); }); });

  links.forEach(function(a){ a.addEventListener('click', function(e){
    e.preventDefault(); var t = document.getElementById(a.getAttribute('data-target')); if(!t) return;
    setDrawer(false);
    var top = t.id==='top' ? 0 : t.getBoundingClientRect().top + st() - offset() + 1;
    window.scrollTo({top: top, behavior:'smooth'});
    try{ history.replaceState(null, '', '#'+t.id); }catch(e2){}
  }); });
  window.addEventListener('scroll', updateActive, {passive:true}); window.addEventListener('resize', updateActive);
  try{ if(localStorage.getItem('st_po')==='1') setPO(true); }catch(e){}
  updateActive();

  document.getElementById('printBtn').addEventListener('click', function(){ window.print(); });
  window.addEventListener('afterprint', function(){ document.body.classList.remove('print-practice'); });

  var toastEl = document.getElementById('toast'), toastTimer;
  function toast(msg){ toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 1800); }
  function copyText(text){
    function fallback(){
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select();
      var ok = false; try{ ok = document.execCommand('copy'); }catch(e){} document.body.removeChild(ta); toast(ok ? '已复制到剪贴板' : '复制失败，请手动选择文本');
    }
    if(navigator.clipboard && window.isSecureContext !== false){ navigator.clipboard.writeText(text).then(function(){ toast('已复制到剪贴板'); }, fallback); } else fallback();
  }
  function printPractice(){ document.body.classList.add('print-practice'); window.print(); setTimeout(function(){ document.body.classList.remove('print-practice'); }, 500); }

  function load(k, d){ try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }
  function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } }
  function stamp(el){ var d = new Date(); el.textContent = '已保存 ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0'); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function uid(){ return 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

  /* ---------- 第 16 节：一页纸系统图 ---------- */
  var K16 = 'st_practice16';
  var fresh = function(){ return {center:'储蓄', ins:[{id:'i1',t:'工资'},{id:'i2',t:'副业'}], outs:[{id:'o1',t:'房租'},{id:'o2',t:'外出就餐'},{id:'o3',t:'信用卡欠款'}], links:[{f:'o3',t:'c'}]}; };
  var s = load(K16, null);
  if(!s || !Array.isArray(s.ins) || !Array.isArray(s.outs) || !Array.isArray(s.links)) s = fresh();
  var centerEl = document.getElementById('p16-center'), saved16 = document.getElementById('p16-saved');
  var inInp = document.getElementById('p16-in'), outInp = document.getElementById('p16-out');
  var fromSel = document.getElementById('p16-from'), toSel = document.getElementById('p16-to');
  function persist16(){ if(save(K16, s)) stamp(saved16); else saved16.textContent = '当前浏览器无法保存，刷新后内容会丢失'; }
  function centerName(){ return (s.center || '').trim() || '中间项'; }
  function nodes(){
    var arr = s.ins.map(function(x){ return {id:x.id, t:x.t, side:'in'}; });
    arr.push({id:'c', t:centerName(), side:'c'});
    return arr.concat(s.outs.map(function(x){ return {id:x.id, t:x.t, side:'out'}; }));
  }
  function allEdges(){
    var e = [];
    s.ins.forEach(function(x){ e.push({f:x.id, t:'c', auto:true}); });
    s.outs.forEach(function(x){ e.push({f:'c', t:x.id, auto:true}); });
    s.links.forEach(function(l, i){ e.push({f:l.f, t:l.t, auto:false, idx:i}); });
    return e;
  }
  function findLoops(){
    var ns = nodes(), ids = ns.map(function(n){ return n.id; }), adj = {};
    ids.forEach(function(id){ adj[id] = []; });
    allEdges().forEach(function(e){ if(adj[e.f] && adj[e.t] && adj[e.f].indexOf(e.t) < 0) adj[e.f].push(e.t); });
    var loops = [], seen = {};
    ids.forEach(function(start){
      var path = [start];
      (function dfs(u){
        adj[u].forEach(function(v){
          if(v === start){ var key = path.slice().sort().join('|'); if(!seen[key]){ seen[key] = 1; loops.push(path.slice()); } }
          else if(path.indexOf(v) < 0 && ids.indexOf(v) > ids.indexOf(start)){ path.push(v); dfs(v); path.pop(); }
        });
      })(start);
    });
    return loops;
  }
  function outDegree(){
    var d = {}; nodes().forEach(function(n){ d[n.id] = 0; });
    var counted = {};
    allEdges().forEach(function(e){ var k = e.f + '>' + e.t; if(counted[k]) return; counted[k] = 1; if(d[e.f] !== undefined) d[e.f]++; });
    return d;
  }
  function renderList(el, arr, key){
    el.innerHTML = arr.map(function(x, i){ return '<li><span class="txt">' + esc(x.t) + '</span><button class="chip del no-print" type="button" data-k="' + key + '" data-i="' + i + '" aria-label="删除">×</button></li>'; }).join('');
  }
  function renderSelects(){
    var ns = nodes();
    var opts = ns.map(function(n){ return '<option value="' + n.id + '">' + esc(n.t) + (n.side==='c' ? '（中间）' : n.side==='in' ? '（增加）' : '（减少）') + '</option>'; }).join('');
    var pf = fromSel.value, pt = toSel.value;
    fromSel.innerHTML = opts; toSel.innerHTML = opts;
    if(ns.some(function(n){ return n.id===pf; })) fromSel.value = pf;
    if(ns.some(function(n){ return n.id===pt; })) toSel.value = pt; else if(ns.length) toSel.value = 'c';
  }
  function wrapText(t, max){
    t = String(t); if(t.length <= max) return [t];
    var lines = []; for(var i=0; i<t.length && lines.length<2; i+=max) lines.push(t.slice(i, i+max));
    if(t.length > max*2) lines[1] = lines[1].slice(0, max-1) + '…';
    return lines;
  }
  function drawPreview(loopEdges, topIds){
    var W = 600, boxW = 128, boxH = 50, gap = 22, top = 40;
    var nL = Math.max(s.ins.length, 1), nR = Math.max(s.outs.length, 1);
    var H = Math.max(nL, nR) * (boxH + gap) + top + 70;
    var cy = top + (H - top - 70)/2 + 10;
    var cx = W/2;
    var pos = {}; pos.c = {x:cx, y:cy, w:112, h:60};
    function place(arr, x, side){ var total = arr.length*(boxH+gap) - gap; var y0 = cy - total/2 + boxH/2; arr.forEach(function(n,i){ pos[n.id] = {x:x, y:y0 + i*(boxH+gap), w:boxW, h:boxH, side:side}; }); }
    place(s.ins, 20 + boxW/2, 'L'); place(s.outs, W - 20 - boxW/2, 'R');
    var o = [];
    o.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="你的一页纸系统图">');
    o.push('<defs><marker id="pvh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#1C1B18" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker><marker id="pva" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#B44B27" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>');
    o.push('<text x="' + (20+boxW/2) + '" y="24" text-anchor="middle" class="t-s">增加它的</text>');
    o.push('<text x="' + (W-20-boxW/2) + '" y="24" text-anchor="middle" class="t-s">减少它的</text>');
    function edgePoint(p, towardX, towardY){
      var dx = towardX - p.x, dy = towardY - p.y; var hw = p.w/2, hh = p.h/2;
      var sx = dx === 0 ? Infinity : hw/Math.abs(dx), sy = dy === 0 ? Infinity : hh/Math.abs(dy);
      var k = Math.min(sx, sy); return {x: p.x + dx*k, y: p.y + dy*k};
    }
    allEdges().forEach(function(e){
      var a = pos[e.f], b = pos[e.t]; if(!a || !b) return;
      var inLoop = loopEdges[e.f + '>' + e.t];
      var cls = inLoop ? 'acc dash' : 'ink';
      var mk = inLoop ? 'url(#pva)' : 'url(#pvh)';
      var d;
      var sameSide = a.side && a.side === b.side;
      var rank = function(n){ return n.side === 'L' ? 0 : n.id === 'c' ? 1 : 2; };
      var backward = !e.auto && rank(b) <= rank(a);
      if(e.f === e.t){ d = 'M' + (a.x-14) + ' ' + (a.y-a.h/2) + ' C ' + (a.x-30) + ' ' + (a.y-a.h/2-34) + ', ' + (a.x+30) + ' ' + (a.y-a.h/2-34) + ', ' + (a.x+14) + ' ' + (a.y-a.h/2); }
      else if(sameSide){
        var outX = a.side === 'L' ? a.x - a.w/2 : a.x + a.w/2; var dir = a.side === 'L' ? -1 : 1;
        d = 'M' + outX + ' ' + a.y + ' C ' + (outX + dir*26) + ' ' + a.y + ', ' + (outX + dir*26) + ' ' + b.y + ', ' + outX + ' ' + b.y;
      } else if(backward){
        var lowY = H - 18;
        var sax = a.side === 'R' ? a.x + a.w/2 : a.x, say = a.side === 'R' ? a.y : a.y + a.h/2;
        var sbx = b.side === 'L' ? b.x - b.w/2 : b.x, sby = b.side === 'L' ? b.y : b.y + b.h/2;
        var c1x = a.side === 'R' ? W - 6 : sax, c2x = b.side === 'L' ? 6 : sbx;
        d = 'M' + sax + ' ' + say + ' C ' + c1x + ' ' + lowY + ', ' + c2x + ' ' + lowY + ', ' + sbx + ' ' + sby;
      } else if(!e.auto && a.side === 'L' && b.side === 'R'){
        var topY = 30;
        d = 'M' + a.x + ' ' + (a.y - a.h/2) + ' C ' + a.x + ' ' + topY + ', ' + b.x + ' ' + topY + ', ' + b.x + ' ' + (b.y - b.h/2);
      } else {
        var p1 = edgePoint(a, b.x, b.y), p2 = edgePoint(b, a.x, a.y);
        d = 'M' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1) + ' L' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
      }
      o.push('<path d="' + d + '" class="' + cls + '" marker-end="' + mk + '" fill="none"/>');
    });
    function box(id, label, isCenter){
      var p = pos[id]; if(!p) return;
      var top = topIds.indexOf(id) >= 0;
      if(isCenter){ o.push('<rect x="' + (p.x-p.w/2) + '" y="' + (p.y-p.h/2) + '" width="' + p.w + '" height="' + p.h + '" rx="30" class="ink" fill="#FFFDF9"/>'); }
      else { o.push('<rect x="' + (p.x-p.w/2) + '" y="' + (p.y-p.h/2) + '" width="' + p.w + '" height="' + p.h + '" rx="4" class="ink" fill="#F3EFE7"/>'); }
      if(top) o.push('<ellipse cx="' + p.x + '" cy="' + p.y + '" rx="' + (p.w/2+9) + '" ry="' + (p.h/2+9) + '" class="acc" transform="rotate(-2 ' + p.x + ' ' + p.y + ')"/>');
      var lines = wrapText(label, 7);
      var cls = 't';
      if(lines.length === 1) o.push('<text x="' + p.x + '" y="' + (p.y+6) + '" text-anchor="middle" class="' + cls + '">' + esc(lines[0]) + '</text>');
      else { o.push('<text x="' + p.x + '" y="' + (p.y-3) + '" text-anchor="middle" class="' + cls + '">' + esc(lines[0]) + '</text>'); o.push('<text x="' + p.x + '" y="' + (p.y+17) + '" text-anchor="middle" class="' + cls + '">' + esc(lines[1]) + '</text>'); }
    }
    s.ins.forEach(function(n){ box(n.id, n.t, false); });
    s.outs.forEach(function(n){ box(n.id, n.t, false); });
    box('c', centerName(), true);
    if(!s.ins.length) o.push('<text x="' + (20+boxW/2) + '" y="' + (cy+6) + '" text-anchor="middle" class="t-s">（待填写）</text>');
    if(!s.outs.length) o.push('<text x="' + (W-20-boxW/2) + '" y="' + (cy+6) + '" text-anchor="middle" class="t-s">（待填写）</text>');
    o.push('</svg>');
    document.getElementById('p16-svg').innerHTML = o.join('');
  }
  function render16(){
    centerEl.value = s.center;
    var deg = outDegree();
    renderList(document.getElementById('p16-in-list'), s.ins, 'in');
    renderList(document.getElementById('p16-out-list'), s.outs, 'out');
    var nameOf = {}; nodes().forEach(function(n){ nameOf[n.id] = n.t; });
    s.links = s.links.filter(function(l){ return nameOf[l.f] !== undefined && nameOf[l.t] !== undefined; });
    document.getElementById('p16-link-list').innerHTML = s.links.map(function(l, i){ return '<li><span class="txt">' + esc(nameOf[l.f]) + ' → ' + esc(nameOf[l.t]) + '</span><button class="chip del no-print" type="button" data-k="link" data-i="' + i + '" aria-label="删除">×</button></li>'; }).join('');
    renderSelects();
    var loops = findLoops();
    var loopEdges = {};
    loops.forEach(function(lp){ for(var i=0;i<lp.length;i++){ loopEdges[lp[i] + '>' + lp[(i+1)%lp.length]] = 1; } });
    var maxD = 0; Object.keys(deg).forEach(function(k){ if(deg[k] > maxD) maxD = deg[k]; });
    var tops = maxD > 0 ? Object.keys(deg).filter(function(k){ return deg[k] === maxD; }) : [];
    drawPreview(loopEdges, tops);
    var nm = function(id){ return nameOf[id]; };
    var html = '<div>4 · 回路：' + (loops.length ? loops.map(function(lp){ return '<b>' + lp.map(nm).concat([nm(lp[0])]).map(esc).join(' → ') + '</b>'; }).join('；') : '暂未发现回到起点的路径。') + '</div>';
    html += '<div>5 · 向外发出箭头最多的项：' + (tops.length ? '<b>' + tops.map(nm).map(esc).join('、') + '</b>（各发出 ' + maxD + ' 个箭头），从这里开始。' : '先填写各项。') + '</div>';
    document.getElementById('p16-result').innerHTML = html;
    var steps = [
      ['写下中间的数量', !!(s.center||'').trim()],
      ['写下增加它和减少它的东西', s.ins.length > 0 && s.outs.length > 0],
      ['画出各项之间的箭头', s.links.length > 0],
      ['找出回路', loops.length > 0],
      ['圈出起点', tops.length > 0]
    ];
    document.getElementById('p16-steps').innerHTML = steps.map(function(x, i){ return '<li class="' + (x[1]?'done':'') + '"><span class="mk">' + (x[1]?'✓':(i+1)) + '</span><span>' + x[0] + '</span></li>'; }).join('');
  }
  function addItem(side){
    var inp = side === 'in' ? inInp : outInp; var t = inp.value.trim(); if(!t) return;
    (side === 'in' ? s.ins : s.outs).push({id:uid(), t:t}); inp.value = ''; render16(); persist16(); inp.focus();
  }
  document.getElementById('p16-in-add').addEventListener('click', function(){ addItem('in'); });
  document.getElementById('p16-out-add').addEventListener('click', function(){ addItem('out'); });
  inInp.addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); addItem('in'); } });
  outInp.addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); addItem('out'); } });
  centerEl.addEventListener('input', function(){ s.center = centerEl.value; var v = centerEl.value; render16(); centerEl.value = v; persist16(); });
  document.getElementById('p16-link-add').addEventListener('click', function(){
    var f = fromSel.value, t = toSel.value; if(!f || !t) return;
    if(s.links.some(function(l){ return l.f===f && l.t===t; })){ toast('这条箭头已经有了'); return; }
    s.links.push({f:f, t:t}); render16(); persist16();
  });
  document.getElementById('practice16').addEventListener('click', function(e){
    var b = e.target.closest('button[data-k]'); if(!b) return; var i = +b.getAttribute('data-i'), k = b.getAttribute('data-k');
    if(k === 'in') s.ins.splice(i,1); else if(k === 'out') s.outs.splice(i,1); else if(k === 'link') s.links.splice(i,1);
    render16(); persist16();
  });
  function text16(){
    var nameOf = {}; nodes().forEach(function(n){ nameOf[n.id] = n.t; });
    var loops = findLoops(); var deg = outDegree(); var maxD = 0; Object.keys(deg).forEach(function(k){ if(deg[k] > maxD) maxD = deg[k]; });
    var tops = maxD > 0 ? Object.keys(deg).filter(function(k){ return deg[k] === maxD; }) : [];
    var L = ['一页纸系统图：' + centerName(), '', '增加它的：' + (s.ins.map(function(x){ return x.t; }).join('、') || '（未填写）'), '减少它的：' + (s.outs.map(function(x){ return x.t; }).join('、') || '（未填写）'), '', '箭头：'];
    allEdges().forEach(function(e){ L.push('- ' + nameOf[e.f] + ' → ' + nameOf[e.t]); });
    L.push('', '回路：' + (loops.length ? loops.map(function(lp){ return lp.map(function(id){ return nameOf[id]; }).concat([nameOf[lp[0]]]).join(' → '); }).join('；') : '暂未发现'));
    L.push('起点（向外箭头最多）：' + (tops.map(function(id){ return nameOf[id]; }).join('、') || '—'));
    return L.join('\n');
  }
  document.getElementById('p16-copy').addEventListener('click', function(){ copyText(text16()); });
  document.getElementById('p16-print').addEventListener('click', printPractice);
  document.getElementById('p16-clear').addEventListener('click', function(){
    if(!confirm('清空「一页纸系统图」练习中的全部内容？')) return;
    s = {center:'', ins:[], outs:[], links:[]}; try{ localStorage.removeItem(K16); }catch(e){} render16(); saved16.textContent = '已清空';
  });
  render16();

  /* ---------- 附录：铁律自检 ---------- */
  var KR = 'st_rules';
  var checked = load(KR, {});
  var rules = Array.prototype.slice.call(document.querySelectorAll('section.sec blockquote.rule')).map(function(b){
    var sec = b.closest('section.sec');
    return {no: sec.getAttribute('data-no'), title: sec.querySelector('h2').textContent.trim(), text: b.querySelector('p').textContent.trim()};
  });
  var rl = document.getElementById('rules-list'), savedR = document.getElementById('rules-saved');
  function renderRules(){
    rl.innerHTML = rules.map(function(r){ var on = !!checked[r.no]; return '<li class="' + (on?'checked':'') + '"><span class="rn">' + r.no + '</span><span class="rt"><small>' + esc(r.title) + '</small>' + esc(r.text) + '</span><input type="checkbox" data-no="' + r.no + '"' + (on?' checked':'') + ' aria-label="标记第 ' + r.no + ' 节铁律已检查"></li>'; }).join('');
    var n = rules.filter(function(r){ return checked[r.no]; }).length;
    document.getElementById('rules-stats').innerHTML = '<span>已检查 <b>' + n + '</b> / ' + rules.length + ' 条</span>';
  }
  rl.addEventListener('change', function(e){ var c = e.target; if(c.type !== 'checkbox') return; checked[c.getAttribute('data-no')] = c.checked; if(save(KR, checked)) stamp(savedR); renderRules(); });
  document.getElementById('rules-copy').addEventListener('click', function(){ copyText('十四条铁律自检清单\n\n' + rules.map(function(r){ return (checked[r.no] ? '[x] ' : '[ ] ') + r.no + ' ' + r.title + '：' + r.text; }).join('\n')); });
  document.getElementById('rules-print').addEventListener('click', printPractice);
  document.getElementById('rules-clear').addEventListener('click', function(){ checked = {}; try{ localStorage.removeItem(KR); }catch(e){} renderRules(); savedR.textContent = '已清空'; });
  renderRules();
})();
