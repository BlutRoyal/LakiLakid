/*
 * LakiLakid Wrapped – hooaja kokkuvõte storydena (bänner edetabeli kohal kuni WR_LOPP).
 * Andmed: D.wrapped (Apps Script Wrapped.gs). Lugu: LakiLaki.mp3 samas kaustas.
 * index.html-i lõppu (enne </body>) üks rida:  <script src="wrapped.js"></script>
 *
 * Juhtimine: puudutus paremal = edasi, vasakul = tagasi, hoia sõrme = paus. Kaardid liiguvad ise edasi.
 */
(function () {
  const WR_LOPP = '2027-01-04';            // sel päeval bänner kaob
  const LUGU = 'LakiLaki.mp3';
  const NIMI_KEY = 'lakid-wrapped-nimi';
  const KESTUS = 10000;                     // tavalise kaardi aeg (ms)
  const KUUD = ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'];
  const KL = ['J', 'V', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  // [taust, laik 1, laik 2, laik 3]
  const PALETID = [
    ['#1a0633', '#ff9900', '#e8336e', '#5b2a86'],
    ['#06102e', '#1c3f94', '#00b4d8', '#8dc63f'],
    ['#2a0a00', '#ffd700', '#ff6a00', '#e8336e'],
    ['#03170f', '#8dc63f', '#1f9e6e', '#00b4d8'],
    ['#22001f', '#ff4fd8', '#7b2ff7', '#ff9900'],
    ['#00121f', '#00e0c6', '#1c3f94', '#c77dff'],
    ['#260000', '#ff3b3b', '#ff9900', '#ffd700']
  ];

  const css = `
  .wr-banner{position:relative;overflow:hidden;margin:12px 0 4px;padding:16px 16px 15px;border-radius:16px;cursor:pointer;
    background:linear-gradient(120deg,#ff9900,#e8336e,#5b2a86,#1c3f94,#ff9900);background-size:300% 300%;animation:wrBg 8s ease infinite;
    box-shadow:0 6px 24px rgba(232,51,110,.35)}
  .wr-banner b{display:block;font:400 22px/1.1 'Graduate',serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35)}
  .wr-banner span{display:block;color:rgba(255,255,255,.9);font-size:13px;margin-top:4px}
  .wr-banner i{position:absolute;right:14px;top:50%;transform:translateY(-50%);font-style:normal;font-size:34px;animation:wrPulse 1.6s ease-in-out infinite}
  @keyframes wrBg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
  @keyframes wrPulse{0%,100%{transform:translateY(-50%) scale(1)}50%{transform:translateY(-50%) scale(1.15)}}

  #wr{--beat:0;position:fixed;inset:0;z-index:100;display:none;color:#fff;user-select:none;-webkit-user-select:none;overflow:hidden;
    touch-action:none;font:16px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#000}
  #wr.on{display:block}
  #wr .wr-bg{position:absolute;inset:0;overflow:hidden;transition:background-color 1s ease}
  #wr .wr-laik{position:absolute;width:75vmax;height:75vmax;border-radius:50%;filter:blur(60px);mix-blend-mode:screen;
    transition:background-color 1.2s ease;opacity:calc(.55 + var(--beat)*.35)}
  #wr .wr-laik.l1{left:-30vmax;top:-25vmax;animation:wrL1 14s ease-in-out infinite alternate}
  #wr .wr-laik.l2{right:-35vmax;top:20vh;animation:wrL2 17s ease-in-out infinite alternate}
  #wr .wr-laik.l3{left:-10vmax;bottom:-40vmax;animation:wrL3 12s ease-in-out infinite alternate}
  @keyframes wrL1{to{transform:translate(25vmax,30vmax) scale(1.2)}}
  @keyframes wrL2{to{transform:translate(-30vmax,-15vmax) scale(.85)}}
  @keyframes wrL3{to{transform:translate(20vmax,-25vmax) scale(1.15)}}
  #wr .wr-tera{position:absolute;inset:-50%;opacity:.07;pointer-events:none;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    animation:wrTera 1s steps(6) infinite}
  @keyframes wrTera{0%{transform:translate(0,0)}25%{transform:translate(-5%,3%)}50%{transform:translate(4%,-4%)}75%{transform:translate(-3%,-2%)}}

  #wr .wr-top{position:absolute;left:0;right:0;top:0;padding:calc(10px + env(safe-area-inset-top)) 10px 0;z-index:5}
  #wr .wr-seg{display:flex;gap:4px}
  #wr .wr-seg span{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.28);overflow:hidden}
  #wr .wr-seg span i{display:block;height:100%;width:0;background:#fff}
  #wr .wr-pais{display:flex;align-items:center;gap:8px;margin-top:9px}
  #wr .wr-pais img{width:26px;height:26px}
  #wr .wr-pais b{flex:1;font:400 13px/1 'Graduate',serif;letter-spacing:1px;opacity:.95}
  #wr .wr-aeg{font-size:12px;font-weight:800;opacity:.85;font-variant-numeric:tabular-nums;min-width:30px;text-align:right}
  #wr .wr-btn{width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.3);color:#fff;font-size:16px;cursor:pointer;flex:none}
  #wr .wr-paus{position:absolute;inset:0;z-index:4;display:none;place-items:center;font-size:54px;pointer-events:none;background:rgba(0,0,0,.45);backdrop-filter:blur(3px)}
  #wr.pausil .wr-paus{display:grid}

  #wr .wr-k{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;
    padding:calc(76px + env(safe-area-inset-top)) 22px calc(46px + env(safe-area-inset-bottom));transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
  #wr .wr-k>div{width:100%;max-width:460px}
  #wr .wr-k.sisse{opacity:0;transform:scale(1.06) translateY(14px);transition:none}
  #wr .a{opacity:0;transform:translateY(26px);filter:blur(6px);animation:wrIn .7s cubic-bezier(.2,.8,.2,1) forwards}
  @keyframes wrIn{to{opacity:1;transform:none;filter:none}}
  #wr .s{display:inline-block;opacity:0;transform:translateY(.6em) rotate(4deg);animation:wrSona .6s cubic-bezier(.2,1.3,.4,1) forwards}
  @keyframes wrSona{to{opacity:1;transform:none}}

  #wr .wr-ylem{font-size:12.5px;letter-spacing:3px;text-transform:uppercase;font-weight:800;opacity:.85}
  #wr h2{font:400 38px/1.05 'Graduate',serif;margin:12px 0 8px;text-shadow:0 4px 20px rgba(0,0,0,.35)}
  #wr .wr-suur{font:900 clamp(84px,30vw,148px)/.92 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.04em;
    margin:8px 0 4px;text-shadow:0 8px 40px rgba(0,0,0,.35);transform:scale(calc(1 + var(--beat)*.05));font-variant-numeric:tabular-nums}
  #wr .wr-suur.kesk{font-size:clamp(56px,19vw,96px)}
  #wr .wr-kesk{font-size:21px;font-weight:800}
  #wr .wr-tekst{font-size:17px;opacity:.92;margin-top:12px;line-height:1.4}
  #wr .wr-vaike{font-size:13px;opacity:.72;margin-top:12px}
  #wr .wr-ruudud{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px;text-align:center}
  #wr .wr-ruut{background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:14px 10px;backdrop-filter:blur(6px)}
  #wr .wr-ruut b{display:block;font-size:32px;font-weight:900;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  #wr .wr-ruut small{opacity:.8;font-size:11px;text-transform:uppercase;letter-spacing:.8px;font-weight:700}
  #wr .wr-ik{font-size:84px;line-height:1;display:inline-block;filter:drop-shadow(0 10px 25px rgba(0,0,0,.4))}
  #wr .wr-ik.hupe{animation:wrHupe 1.2s cubic-bezier(.3,1.6,.5,1) both}
  @keyframes wrHupe{0%{transform:scale(0) rotate(-180deg)}100%{transform:none}}

  #wr .wr-list{margin-top:18px;display:flex;flex-direction:column;gap:9px;text-align:left}
  #wr .wr-rida{color:#fff;display:flex;align-items:center;gap:12px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.1);border-radius:16px;
    padding:11px 14px;transition:background .4s,box-shadow .4s,transform .4s}
  #wr .wr-rida .nr{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:900;background:rgba(255,255,255,.18);flex:none}
  #wr .wr-rida.wk1 .nr{background:#ffd700;color:#111}#wr .wr-rida.wk2 .nr{background:#c0c0c0;color:#111}#wr .wr-rida.wk3 .nr{background:#cd7f32;color:#111}
  #wr .wr-rida .nm{flex:1;min-width:0}
  #wr .wr-rida .nm b{display:block;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:filter .5s,opacity .5s}
  #wr .wr-rida .nm small{opacity:.85;font-size:12.5px;transition:filter .5s,opacity .5s}
  #wr .wr-rida.peidus .nm b,#wr .wr-rida.peidus .nm small{filter:blur(8px);opacity:.5}
  #wr .wr-rida.uus{animation:wrPop .55s cubic-bezier(.2,1.5,.4,1)}
  @keyframes wrPop{0%{transform:scale(.82)}100%{transform:scale(1)}}
  #wr .wr-rida.trummel{animation:wrTrummel .12s linear infinite}
  @keyframes wrTrummel{0%{transform:translateX(-2px)}50%{transform:translateX(2px)}100%{transform:translateX(-2px)}}
  #wr .wr-rida.wk1.lahti{background:rgba(255,215,0,.3);box-shadow:0 0 0 2px #ffd700,0 0 40px rgba(255,215,0,.55);transform:scale(1.03)}
  #wr .wr-rida.wk1.lahti .nm b{font-size:21px}
  #wr .wr-rida.mina.lahti{box-shadow:0 0 0 2px #fff,0 0 24px rgba(255,255,255,.4)}

  #wr .wr-nupp{display:block;width:100%;margin-top:14px;padding:16px;border-radius:999px;border:0;background:#fff;color:#111;
    font-size:17px;font-weight:900;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.3)}
  #wr .wr-nupp:active{transform:scale(.97)}
  #wr .wr-nupp.hall{background:rgba(0,0,0,.32);color:#fff;box-shadow:none}
  #wr select{width:100%;margin-top:18px;padding:15px;border-radius:16px;border:0;font-size:17px;font-weight:700;background:rgba(255,255,255,.95);color:#111;text-align:center}
  #wr .wr-valik{display:flex;flex-direction:column;gap:10px;margin-top:20px}
  #wr .wr-valik button{padding:16px;border-radius:18px;border:2px solid rgba(255,255,255,.35);background:rgba(0,0,0,.25);color:#fff;
    font-size:20px;font-weight:900;cursor:pointer;transition:all .35s}
  #wr .wr-valik button.oige{background:#8dc63f;border-color:#8dc63f;color:#111;transform:scale(1.04)}
  #wr .wr-valik button.vale{background:rgba(224,102,102,.55);border-color:#e06666;opacity:.75}
  #wr .wr-valik button.hall{opacity:.35}
  #wr .wr-vastus{max-height:0;overflow:hidden;transition:max-height .6s ease}
  #wr .wr-vastus.on{max-height:300px}

  #wr .wr-tulbad{display:flex;align-items:flex-end;gap:5px;height:150px;margin-top:24px}
  #wr .wr-tulbad div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}
  #wr .wr-tulbad i{display:block;width:100%;background:rgba(255,255,255,.35);border-radius:6px 6px 2px 2px;min-height:3px;
    transform-origin:bottom;animation:wrTulp .9s cubic-bezier(.2,.9,.2,1) both}
  #wr .wr-tulbad div.parim i{background:#fff;box-shadow:0 0 22px rgba(255,255,255,.7)}
  #wr .wr-tulbad small{font-size:10.5px;opacity:.85;margin-top:5px;font-weight:700}
  @keyframes wrTulp{from{transform:scaleY(0)}to{transform:scaleY(1)}}
  #wr svg.wr-elo{width:100%;margin-top:18px;overflow:visible}
  #wr .wr-elo path.joon{stroke-dasharray:3000;stroke-dashoffset:3000;animation:wrJoon 7s cubic-bezier(.4,0,.6,1) forwards .6s}
  #wr .wr-elo circle{opacity:0;animation:wrIn .5s ease forwards 7.4s,wrTapp 1.2s ease-in-out infinite 7.9s;transform-origin:center;transform-box:fill-box}
  @keyframes wrJoon{to{stroke-dashoffset:0}}
  @keyframes wrTapp{50%{transform:scale(1.6)}}
  #wr .wr-kokku{background:rgba(0,0,0,.32);border-radius:26px;padding:22px 18px;border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(8px)}
  #wr .wr-kokku h3{margin:8px 0 0;font:400 30px/1.1 'Graduate',serif}
  #wr .wr-kokku .lakid{font:400 12px/1 'Graduate',serif;opacity:.9;letter-spacing:2px}
  #wr .wr-logo{width:120px;height:120px;animation:wrPorge 1s cubic-bezier(.5,0,.5,1) infinite alternate}
  @keyframes wrPorge{0%{transform:translateY(-26px) rotate(-10deg)}100%{transform:translateY(0) scale(1.06,.94) rotate(8deg)}}
  #wr .wr-vihje{position:absolute;bottom:calc(12px + env(safe-area-inset-bottom));left:16px;right:16px;text-align:center;font-size:12.5px;font-weight:600;opacity:.8;z-index:3;background:rgba(0,0,0,.28);border-radius:999px;padding:7px 12px}
  #wr.pausil *{animation-play-state:paused !important}
  #wr .wr-oota{position:absolute;bottom:calc(58px + env(safe-area-inset-bottom));left:0;right:0;z-index:3;display:none;justify-content:center;pointer-events:none}
  #wr .wr-oota span{background:#fff;color:#111;font-weight:900;font-size:15px;padding:11px 18px;border-radius:999px;box-shadow:0 8px 30px rgba(0,0,0,.35);
    animation:wrOota 1.4s ease-in-out infinite}
  @keyframes wrOota{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-6px) scale(1.04)}}
  #wr .wr-race{position:relative;height:225px;margin-top:16px;text-align:left}
  #wr .wr-rr{position:absolute;left:0;right:0;top:0;height:38px;display:flex;align-items:center;gap:8px;transition:transform .55s cubic-bezier(.3,.8,.3,1),opacity .4s;opacity:0}
  #wr .wr-rr .rn{width:84px;flex:none;text-align:right;font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #wr .wr-rr .bw{flex:1;display:flex;align-items:center;gap:8px;min-width:0}
  #wr .wr-rr i{display:block;height:30px;border-radius:8px;min-width:6px;transition:width .25s linear;box-shadow:0 4px 18px rgba(0,0,0,.25)}
  #wr .wr-rr b{font-weight:900;font-size:16px;font-variant-numeric:tabular-nums}
  #wr .wr-rkp{font:900 44px/1 -apple-system,BlinkMacSystemFont,sans-serif;letter-spacing:-1px;margin-top:10px;font-variant-numeric:tabular-nums}
  #wr .wr-kuud{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}
  #wr .wr-kuu{background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:8px 6px;min-width:0}
  #wr .wr-kuu small{display:block;font-size:10.5px;text-transform:uppercase;letter-spacing:.6px;opacity:.75;font-weight:800}
  #wr .wr-kuu b{display:block;font-size:14px;line-height:1.2;margin-top:3px;overflow:hidden;text-overflow:ellipsis}
  #wr .wr-kuu span{font-size:11px;opacity:.75}
  #wr canvas.wr-konf{position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}
  `;

  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const esc = s => String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const kp = v => v ? v.slice(8, 10) + '.' + v.slice(5, 7) : '';
  const pc = (w, g) => g ? Math.round(w / g * 100) + '%' : '–';
  const tana = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const vibra = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { } };
  const sega = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  /** Loendur: jookseb nullist väärtuseni (a = ees, e = taga). */
  const C = (v, e, a, kom) => `<span data-c="${v}" data-e="${esc(e || '')}" data-a="${esc(a || '')}" data-k="${kom || 0}">${esc(a || '')}0${esc(e || '')}</span>`;
  /** Sõnad lendavad ükshaaval sisse. */
  const S = (t, viide) => esc(t).split(' ').map((w, j) => `<span class="s" style="animation-delay:${(viide || 0) + j * 0.09}s">${w}</span>`).join(' ');
  /** Element ilmub viitega (sekundites). */
  const A = (html, viide, tag, klass) => `<${tag || 'div'} class="a ${klass || ''}" style="animation-delay:${viide || 0}s">${html}</${tag || 'div'}>`;

  let W = null, kaardid = [], i = 0, heli = null, vaigista = false, nimi = null;
  let ctx = null, anal = null, sagedus = null;
  let aeg = { algus: 0, kulunud: 0, paus: false }, rafId = 0;
  try { nimi = localStorage.getItem(NIMI_KEY); } catch (e) { }

  // ---------------- BÄNNER ----------------
  function andmed() { try { return (typeof D !== 'undefined' && D && D.wrapped) || null; } catch (e) { return null; } }
  function banner() {
    const vana = document.getElementById('wrBanner');
    if (tana() >= WR_LOPP || !W) { if (vana) vana.remove(); return; }
    if (vana) return;
    const sec = document.getElementById('v-edetabel');
    if (!sec) return;
    const b = document.createElement('div');
    b.id = 'wrBanner'; b.className = 'wr-banner';
    b.innerHTML = `<b>LakiLakid Wrapped ${esc(W.aasta)}</b><span>Sinu hooaeg + aasta auhinnad – vaata ära! 🎵</span><i>🎁</i>`;
    b.onclick = ava;
    sec.insertBefore(b, sec.firstChild);
  }
  function kontrolli() { const u = andmed(); if (u && u !== W) { W = u; banner(); } }
  setInterval(kontrolli, 1000);
  kontrolli();

  // ---------------- ÜLDINE RAAM ----------------
  const yld = document.createElement('div');
  yld.id = 'wr';
  yld.innerHTML = `<div class="wr-bg"><div class="wr-laik l1"></div><div class="wr-laik l2"></div><div class="wr-laik l3"></div><div class="wr-tera"></div></div>
    <div class="wr-top"><div class="wr-seg"></div>
      <div class="wr-pais"><img src="logo-pall.png" alt=""><b>WRAPPED</b><span class="wr-aeg"></span><button class="wr-btn" data-wr="paus">⏸</button><button class="wr-btn" data-wr="heli">🔊</button><button class="wr-btn" data-wr="sulge">✕</button></div></div>
    <div class="wr-k"></div><div class="wr-paus"><div style="text-align:center">⏸<div style="font-size:15px;font-weight:800;margin-top:6px">Paus – vajuta ▶ üleval, et jätkata</div></div></div>
    <div class="wr-vihje">Puuduta paremal = edasi · vasakul = tagasi · ⏸ üleval = paus</div>
    <div class="wr-oota"><span></span></div><canvas class="wr-konf"></canvas>`;
  document.body.appendChild(yld);
  const $k = yld.querySelector('.wr-k'), $bg = yld.querySelector('.wr-bg'), $seg = yld.querySelector('.wr-seg');
  const $laigud = yld.querySelectorAll('.wr-laik'), $konf = yld.querySelector('.wr-konf'), $aeg = yld.querySelector('.wr-aeg'), $oota = yld.querySelector('.wr-oota'), $ootaT = yld.querySelector('.wr-oota span');

  function ava() {
    W = andmed() || W;
    if (!W) return;
    ehita();
    i = 0;
    yld.classList.add('on');
    document.body.style.overflow = 'hidden';
    naita();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tiks);
  }
  function sulge() {
    yld.classList.remove('on');
    document.body.style.overflow = '';
    cancelAnimationFrame(rafId);
    if (heli) heli.pause();
  }
  function mangi() {
    try {
      if (!heli) {
        heli = new Audio(LUGU); heli.loop = true; heli.volume = 0.85;
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          ctx = new AC();
          const src = ctx.createMediaElementSource(heli);
          anal = ctx.createAnalyser(); anal.fftSize = 256;
          src.connect(anal); anal.connect(ctx.destination);
          sagedus = new Uint8Array(anal.frequencyBinCount);
        } catch (e) { ctx = null; anal = null; }
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      if (!vaigista) heli.play().catch(() => { });
    } catch (e) { }
  }

  // ---------------- KAARDID ----------------
  /** Kaart: html(k) → string; o: { pt (peatükk), kestus, n (auhinna kohti), start, valik, arva, lopp, mina, onShow(el, k) } */
  const kaart = (html, o) => Object.assign({ html: html, pt: 'intro', kestus: KESTUS, n: 0, s: 0 }, o || {});

  function ehita() {
    kaardid = [];
    const Y = W.aasta;
    kaardid.push(kaart(() => `<div>
      ${A('<img class="wr-logo" src="logo-pall.png" alt="">', 0)}
      ${A('LakiLakid', .2, 'div', 'wr-ylem')}
      <h2 style="font-size:50px;margin-top:6px">${S('WRAPPED', .35)}</h2>
      ${A(esc(Y), .7, 'div', 'wr-suur')}
      ${A(`${W.trenne} trenni. ${W.mange} mängu. Üks aasta.`, 1.1, 'div', 'wr-tekst')}
      ${A('<button class="wr-nupp" data-wr="alusta">▶ Alusta (heli peale)</button>', 1.4)}</div>`, { start: true, kestus: 0 }));

    kaardid.push(kaart(() => `<div>
      ${A(`${esc(Y)}. aastal tegime`, 0, 'div', 'wr-ylem')}
      <div class="wr-suur">${C(W.trenne)}</div>
      ${A('trenni', .4, 'div', 'wr-kesk')}
      ${A(`${W.pv.p} pühapäeva · ${W.pv.t} teisipäeva${W.pv.n ? ` · ${W.pv.n} neljapäeva` : ''}`, 1.3, 'div', 'wr-vaike')}</div>`));

    kaardid.push(kaart(() => `<div>
      ${A('Ja mängisime', 0, 'div', 'wr-ylem')}
      <div class="wr-suur">${C(W.mange)}</div>
      ${A('mängu', .4, 'div', 'wr-kesk')}
      ${A(`Hele <b>${W.heleW}</b> – <b>${W.tumeW}</b> Tume`, 1.2, 'div', 'wr-tekst')}
      ${A(W.heleW === W.tumeW ? 'Täiesti viik. Uskumatu.' : W.heleW > W.tumeW ? 'Valge särk on õnnesärk. Vist.' : 'Tume pool võitis. Muidugi.', 1.6, 'div', 'wr-vaike')}</div>`));

    kaardid.push(kaart(() => `<div>
      ${A('Kokku', 0, 'div', 'wr-ylem')}
      <div class="wr-ruudud">
        ${A(`<b>${C(W.mangijaid)}</b><small>mängijat</small>`, .15, 'div', 'wr-ruut')}
        ${A(`<b>${C(W.riste)}</b><small>risti</small>`, .3, 'div', 'wr-ruut')}
        ${A(`<b>${C(W.rent, ' €')}</b><small>saalirenti</small>`, .45, 'div', 'wr-ruut')}
        ${A(`<b>${W.rekord ? C(W.rekord.k) : '–'}</b><small>rekord trennis${W.rekord ? ' · ' + kp(W.rekord.v) : ''}</small>`, .6, 'div', 'wr-ruut')}
      </div>
      ${W.paus ? A(`Suvepaus kestis ${kp(W.paus.enne)} → ${kp(W.paus.parast)}. Keegi ei unustanud, kuidas visata. Peaaegu.`, 1.2, 'div', 'wr-vaike') : ''}</div>`));

    const nimed = Object.keys(W.isik).sort((a, b) => a.localeCompare(b, 'et'));
    kaardid.push(kaart(() => `<div>
      ${A('Sinu hooaeg', 0, 'div', 'wr-ylem')}
      <h2>${S('Kes sa oled?', .15)}</h2>
      ${A(`Vali oma nimi ja vaatame, milline sinu ${esc(Y)} oli.`, .5, 'div', 'wr-tekst')}
      ${A(`<select id="wrNimi"><option value="">– vali nimi –</option>${nimed.map(n => `<option${n === nimi ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>`, .7)}
      ${A('<button class="wr-nupp" data-wr="nimi">Näita minu hooaega</button>', .85)}
      ${A('<button class="wr-nupp hall" data-wr="vahele">Jäta vahele → auhinnad</button>', 1)}</div>`, { pt: 'sinu', valik: true, kestus: 0 }));

    kaardid.push(kaart(() => `<div>
      <div class="wr-ik hupe">🏆</div>
      ${A('Ja nüüd…', .5, 'div', 'wr-ylem')}
      <h2>${S('Aasta auhinnad', .7)}</h2>
      ${A('Igas kategoorias TOP 5. Kohad avanevad viiendast esimeseni.', 1.2, 'div', 'wr-tekst')}</div>`, { pt: 'auh', auhAlgus: true, kestus: 7000 }));
    let absurdVahe = false;
    W.auhinnad.forEach(a => {
      if (a.y === 'a' && !absurdVahe) {
        absurdVahe = true;
        kaardid.push(kaart(() => `<div>
          <div class="wr-ik hupe">🎲</div>
          <h2>${S('Muud auhinnad', .5)}</h2>
          ${A('Statistika ei valeta. Ta lihtsalt ütleb asju, mida keegi ei küsinud.', 1.1, 'div', 'wr-tekst')}</div>`, { pt: 'abs', kestus: 7000 }));
      }
      if (a.t === 'Aasta MVP' && W.mvpRace && Object.keys(W.mvpRace.p).length) kaardid.push(raceKaart());
      kaardid.push(kaart(k => auhindHtml(a, k), { pt: a.y === 'a' ? 'abs' : 'auh', n: a.l.length, kestus: 9000 }));
      if (a.t === 'Aasta MVP' && W.kuuMvp && W.kuuMvp.length) kaardid.push(kuuMvpKaart());
    });
    kaardid.push(kaart(() => `<div>
      ${A('<img class="wr-logo" src="logo-pall.png" alt="">', 0)}
      <h2>${S(`Aitäh, ${Y}!`, .3)}</h2>
      ${A('Uus hooaeg algab jaanuaris – tabel nullist, kõik jälle võrdsed. Peaaegu.', .9, 'div', 'wr-tekst')}
      ${A('<button class="wr-nupp" data-wr="uuesti">↺ Vaata uuesti</button>', 1.3)}
      ${A('<button class="wr-nupp hall" data-wr="sulge">Sulge</button>', 1.45)}</div>`, { pt: 'lopp', lopp: true, kestus: 0 }));
    varvid();
  }
  const RVARVID = ['#ffd700', '#ff9900', '#e8336e', '#8dc63f', '#00b4d8', '#c77dff', '#ffffff', '#ff6a00', '#00e0c6', '#ff4fd8', '#f6b26b', '#93c47d', '#6fa8ff'];
  let raceKoht = {};
  function raceKaart() {
    const R = W.mvpRace, nimed = Object.keys(R.p), D = R.d.length;
    const RIDA = 44;
    return kaart(() => `<div>
      ${A('Aasta MVP võidujooks', 0, 'div', 'wr-ylem')}
      <h2 style="font-size:30px">${S('Kes juhtis ja millal?', .15)}</h2>
      ${A(`<div class="wr-rkp" data-rkp>${kp(R.d[0])}</div>`, .4)}
      ${A(`<div class="wr-race">${nimed.map((n, j) => `<div class="wr-rr" data-n="${esc(n)}"><span class="rn">${esc(n)}</span>
        <span class="bw"><i style="width:0;background:${RVARVID[j % RVARVID.length]}"></i><b>0</b></span></div>`).join('')}</div>`, .5)}
      ${A('Ristid kokku aasta algusest – TOP 5 igal hetkel', .7, 'div', 'wr-vaike')}</div>`,
      { pt: 'auh', kestus: 20000, onShow: () => { raceKoht = {}; }, onTick: (el, q) => {
        const p = Math.min(1, Math.max(0, (q - 0.08) / 0.75));
        const f = p * (D - 1), i0 = Math.floor(f), i1 = Math.min(D - 1, i0 + 1), fr = f - i0;
        const v = {};
        nimed.forEach(n => { v[n] = R.p[n][i0] + (R.p[n][i1] - R.p[n][i0]) * fr; });
        // Kleepuv järjestus: koht vahetub alles siis, kui vahe on üle poole risti (viigis ribad ei vilgu)
        const eel = raceKoht;
        const jrk = nimed.slice().sort((a, b) => {
          const d = v[b] - v[a];
          if (Math.abs(d) > 0.5 || eel[a] === undefined || eel[b] === undefined) return d || a.localeCompare(b, 'et');
          return eel[a] - eel[b];
        });
        raceKoht = {}; jrk.forEach((n, j) => { raceKoht[n] = j; });
        const max = Math.max(1, v[jrk[0]]);
        const kpEl = el.querySelector('[data-rkp]'); if (kpEl) kpEl.textContent = kp(R.d[Math.round(f)]);
        el.querySelectorAll('.wr-rr').forEach(r => {
          const n = r.dataset.n, koht = jrk.indexOf(n);
          r.style.transform = `translateY(${Math.min(koht, 5) * RIDA}px)`;
          r.style.opacity = koht < 5 ? 1 : 0;
          r.querySelector('i').style.width = (v[n] / max * 78) + '%';
          r.querySelector('b').textContent = Math.round(v[n]);
        });
      } });
  }
  function kuuMvpKaart() {
    const M = W.kuuMvp, tiitlid = {};
    M.forEach(m => m.n.forEach(n => { tiitlid[n] = (tiitlid[n] || 0) + 1; }));
    const enim = Object.keys(tiitlid).sort((a, b) => tiitlid[b] - tiitlid[a] || a.localeCompare(b, 'et'));
    const top = enim.length ? enim.filter(n => tiitlid[n] === tiitlid[enim[0]]) : [];
    return kaart(() => `<div>
      ${A('Kuu MVP-d', 0, 'div', 'wr-ylem')}
      <h2 style="font-size:30px">${S('Iga kuu oma kuningas', .15)}</h2>
      <div class="wr-kuud">${M.map((m, j) => A(`<small>${KUUD[Number(m.k.slice(5, 7)) - 1]}</small><b>${m.n.map(esc).join(', ') || '–'}</b><span>${m.r} risti</span>`,
        .5 + j * .22, 'div', 'wr-kuu')).join('')}</div>
      ${top.length ? A(`Enim tiitleid: <b>${top.map(esc).join(', ')}</b> (${tiitlid[top[0]]}×)`, .8 + M.length * .22, 'div', 'wr-tekst') : ''}</div>`,
      { pt: 'auh', kestus: 9000 + M.length * 220 });
  }
  function varvid() { kaardid.forEach((k, m) => { k.pal = PALETID[m % PALETID.length]; }); }

  function auhindHtml(a, k) {
    const L = a.l.length;
    return `<div>
      <div class="wr-ik hupe" style="font-size:72px">${a.i}</div>
      ${A(a.y === 'a' ? 'Muu auhind' : 'Aasta auhind', .35, 'div', 'wr-ylem')}
      <h2 style="font-size:32px">${S(a.t, .45)}</h2>
      ${A(esc(a.k), .7, 'div', 'wr-vaike')}
      ${A(`<div class="wr-list">${a.l.map((x, j) => {
        const lahti = j >= L - k.s;
        const mina = nimi && x.n.split(' + ').indexOf(nimi) >= 0;
        return `<div class="wr-rida wk${x.k}${lahti ? ' lahti' : ' peidus'}${mina ? ' mina' : ''}" data-j="${j}">
          <div class="nr">${x.k}</div><div class="nm"><b>${esc(x.n)}</b><small>${esc(x.s)}</small></div></div>`;
      }).join('')}</div>`, .9)}</div>`;
  }
  /** Avab järgmise koha (alt üles). Viimasena 1. koht trummipõrina ja konfettidega. */
  function avaKoht(k) {
    const L = k.n;
    if (k.s >= L) return;
    k.s++;
    const j = L - k.s;
    const rida = $k.querySelector(`.wr-rida[data-j="${j}"]`);
    if (rida) {
      rida.classList.remove('peidus', 'trummel'); rida.classList.add('lahti', 'uus');
      if (j === 0) { konfetid(); vibra([40, 60, 80]); } else vibra(15);
      if (rida.classList.contains('mina') && j !== 0) konfetid(true);
    }
    const jargmine = $k.querySelector(`.wr-rida[data-j="${j - 1}"]`);
    if (k.s === L - 1 && jargmine) { jargmine.classList.add('trummel'); k.jargmine = performance.now() + 2600; }
    else k.jargmine = performance.now() + 1500;
    if (k.s >= L) { aeg.algus = performance.now(); aeg.kulunud = 0; }
  }

  // ---------------- ISIKLIK ----------------
  function isiklikud(n) {
    const x = W.isik[n];
    if (!x) return [];
    const k = [];
    const Y = W.aasta;
    const tais = x.t >= 5;
    const mk = (html, o) => kaart(html, Object.assign({ pt: 'sinu', mina: true }, o || {}));

    k.push(mk(() => `<div>
      ${A(esc(n), 0, 'div', 'wr-ylem')}
      <h2 style="font-size:44px">${S(`Sinu ${Y}`, .2)}</h2>
      ${A('on siin. Teeme selle läbi.', .8, 'div', 'wr-tekst')}</div>`, { kestus: 7000 }));


    k.push(mk(() => `<div>
      ${A('Sa käisid', 0, 'div', 'wr-ylem')}
      <div class="wr-suur">${C(x.t)}</div>
      ${A('trennis', .3, 'div', 'wr-kesk')}
      <div class="wr-ruudud">
        ${A(`<b>${C(x.g)}</b><small>mängu</small>`, .9, 'div', 'wr-ruut')}
        ${A(`<b>${C(x.r)}</b><small>risti</small>`, 1.05, 'div', 'wr-ruut')}
      </div>
      ${A(`…ja maksid saalirenti <b>${C(Math.round(x.eur), ' €')}</b>. Aitäh, sponsor! 💸`, 1.5, 'div', 'wr-tekst')}</div>`));

    k.push(mk(() => `<div>
      ${A('Edetabelis', 0, 'div', 'wr-ylem')}
      <div class="wr-suur">${C(x.k, '', '#')}</div>
      ${A(`${W.mangijaid} mängija seas`, .4, 'div', 'wr-kesk')}
      ${A(`Käisid trennis rohkem kui <b>${C(x.yle, '%')}</b> mängijatest.`, 1.1, 'div', 'wr-tekst')}
      ${A(x.yle >= 80 ? 'Saal peaks sulle võtme andma. 🔑' : x.yle >= 50 ? 'Korralik püsikunde.' : 'Järgmisel aastal tihemini? 😉', 1.6, 'div', 'wr-vaike')}</div>`));

    if (tais) {
      if (x.kuud && Math.max.apply(null, x.kuud) > 0) {
        const max = Math.max.apply(null, x.kuud), pk = x.kuud.indexOf(max);
        k.push(mk(() => `<div>
          ${A('Sinu parim kuu oli', 0, 'div', 'wr-ylem')}
          <h2 style="text-transform:capitalize;font-size:46px">${S(KUUD[pk], .2)}</h2>
          ${A(`<b>${C(max)}</b> risti`, .5, 'div', 'wr-kesk')}
          <div class="wr-tulbad">${x.kuud.map((v, j) => `<div class="${j === pk ? 'parim' : ''}"><i style="height:${Math.max(2, v / max * 100)}%;animation-delay:${.8 + j * 0.07}s"></i><small>${KL[j]}</small></div>`).join('')}</div></div>`));
      }
      if (x.elo && x.elo.p.length >= 3) {
        const d = x.elo.l - x.elo.a;
        k.push(mk(() => `<div>
          ${A('Elo teekond', 0, 'div', 'wr-ylem')}
          <div class="wr-suur kesk">${C(x.elo.l)}</div>
          ${A(`${d >= 0 ? '📈 +' : '📉 −'}${Math.abs(d)} aastaga (algus ${x.elo.a})`, .4, 'div', 'wr-kesk')}
          ${A(eloSvg(x.elo), .6)}
          ${A(`Tipp: <b>${x.elo.t.e}</b> (${kp(x.elo.t.v)})`, 7.6, 'div', 'wr-vaike')}</div>`, { kestus: 14000 }));
      }
      if (x.pp) {
        k.push(mk(() => `<div>
          ${A('Sinu päev', 0, 'div', 'wr-ylem')}
          <h2 style="font-size:52px">${S(kp(x.pp.v), .15)}</h2>
          ${A(`${x.pp.w}/${x.pp.g} võitu${x.pp.w === x.pp.g ? ' – puhas leht 🧹' : ''}`, .5, 'div', 'wr-kesk')}
          ${x.mxW ? `<div class="wr-suur" style="margin-top:26px">W${C(x.mxW)}</div>${A('pikim võiduseeria', 1.2, 'div', 'wr-kesk')}` : ''}</div>`));
      }
      if (x.kaas) {
        k.push(mk(() => `<div>
          ${A('Lemmikkaaslane', 0, 'div', 'wr-ylem')}
          <h2 style="font-size:46px">${S(x.kaas.n, .15)}</h2>
          ${A(`<b>${C(x.kaas.g)}</b> mängu samas tiimis`, .5, 'div', 'wr-kesk')}
          <div class="wr-suur kesk" style="margin-top:18px">${C(x.kaas.w)}–${C(x.kaas.g - x.kaas.w)}</div>
          ${A(x.kaas.w > x.kaas.g - x.kaas.w ? 'Loos teadis, mida tegi.' : 'Loos pani teid kokku. Tulemused… vaidlevad vastu.', 1.5, 'div', 'wr-tekst')}</div>`));
      }
      if (x.duoP || x.duoH) {
        k.push(mk(() => `<div>
          ${A('Keemia', 0, 'div', 'wr-ylem')}
          ${x.duoP ? A(`<small>💚 Parim partner</small><b style="font-size:30px">${esc(x.duoP.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">${x.duoP.w}/${x.duoP.g} koos · <b>+${x.duoP.m}%</b> üle ootuse</div>`, .3, 'div', 'wr-ruut') : ''}
          <div style="height:12px"></div>
          ${x.duoH ? A(`<small>☠️ Toksiline suhe</small><b style="font-size:30px">${esc(x.duoH.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">${x.duoH.w}/${x.duoH.g} koos · <b>${Math.abs(x.duoH.m)}%</b> alla ootuse</div>`, 1.1, 'div', 'wr-ruut') : ''}
          ${A('Ootus = mida Elo järgi oleks pidanud juhtuma.', 1.7, 'div', 'wr-vaike')}</div>`));
      }
      if (x.riv || x.lem) {
        k.push(mk(() => `<div>
          ${A('Vastased', 0, 'div', 'wr-ylem')}
          ${x.riv ? A(`<small>😤 Sinu rivaal</small><b style="font-size:30px">${esc(x.riv.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">võitsid ainult ${x.riv.w}/${x.riv.g} (${pc(x.riv.w, x.riv.g)})</div>`, .3, 'div', 'wr-ruut') : ''}
          <div style="height:12px"></div>
          ${x.lem ? A(`<small>😈 Lemmikvastane</small><b style="font-size:30px">${esc(x.lem.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">võitsid ${x.lem.w}/${x.lem.g} (${pc(x.lem.w, x.lem.g)})</div>`, 1.1, 'div', 'wr-ruut') : ''}</div>`));
      }
      k.push(mk(() => `<div>
        ${A('Sinu auhinnad', 0, 'div', 'wr-ylem')}
        ${x.auh.length ? `<div class="wr-suur kesk">${C(x.auh.length, '×')}</div>${A('TOP 5 kohta', .3, 'div', 'wr-kesk')}
          <div class="wr-list">${x.auh.slice(0, 5).map((a, j) => A(`<div class="nr">${a.k}</div><div class="nm"><b>${a.i} ${esc(a.t)}</b>${a.p ? `<small>${esc(a.p)}</small>` : ''}</div>`,
            .8 + j * .25, 'div', `wr-rida wk${a.k} lahti`)).join('')}</div>
          ${x.auh.length > 5 ? A(`…ja veel ${x.auh.length - 5}`, 2.2, 'div', 'wr-vaike') : ''}`
          : `<h2>${S('Seekord mitte', .2)}</h2>${A('TOP 5-sse ei jõudnud – aga järgmine hooaeg algab nullist.', .7, 'div', 'wr-tekst')}`}</div>`,
        { kestus: 11000, onShow: () => { if (x.auh.some(a => a.k === 1)) setTimeout(() => konfetid(), 1100); } }));
      if (x.is) {
        k.push(mk(() => `<div>
          ${A('Sinu hooaja isiksus on…', 0, 'div', 'wr-ylem')}
          <div class="wr-ik" data-isik style="font-size:130px;margin:22px 0 6px;opacity:0">${x.is.i}</div>
          <h2 data-isik2 style="opacity:0">Sa olid ${esc(x.is.t)}</h2>
          <div class="wr-tekst" data-isik2 style="opacity:0">${esc(x.is.k)}</div>
          <div class="wr-vaike" data-isik2 style="opacity:0">${x.is.koht}. koht selles kategoorias</div></div>`,
          { kestus: 11000, onShow: el => setTimeout(() => {
            if (kaardid[i] && kaardid[i].isik !== true) return;
            const ik = el.querySelector('[data-isik]'); if (!ik) return;
            ik.style.opacity = 1; ik.classList.add('hupe');
            el.querySelectorAll('[data-isik2]').forEach((e, j) => { e.style.opacity = ''; e.classList.add('a'); e.style.animationDelay = (.5 + j * .2) + 's'; });
            konfetid(); vibra([30, 50, 30]);
          }, 1600), isik: true }));
      }
    }
    // Kokkuvõtte kaart (screenshot)
    k.push(mk(() => `<div>${A(`<div class="wr-kokku">
      <div class="lakid">LAKILAKID WRAPPED ${esc(Y)}</div>
      <h3>${esc(n)}</h3>
      <div class="wr-ruudud" style="margin-top:14px">
        <div class="wr-ruut"><b>#${x.k}</b><small>edetabelis</small></div>
        <div class="wr-ruut"><b>${x.t}</b><small>trenni</small></div>
        <div class="wr-ruut"><b>${x.r}</b><small>risti</small></div>
        <div class="wr-ruut"><b>${pc(x.w, x.g)}</b><small>võidu %</small></div>
        ${x.elo ? `<div class="wr-ruut"><b>${x.elo.l}</b><small>Elo</small></div>` : ''}
        ${x.kaas ? `<div class="wr-ruut"><b style="font-size:20px">${esc(x.kaas.n)}</b><small>lemmikkaaslane</small></div>` : ''}
      </div>
      ${x.is ? `<div class="wr-tekst" style="margin-top:14px">${x.is.i} <b>${esc(x.is.t)}</b></div>` : ''}
      ${x.auh.length ? `<div class="wr-vaike">${x.auh.map(a => a.i).join(' ')}</div>` : ''}
    </div>`, 0)}${A('📸 Tee screenshot ja saada gruppi', .8, 'div', 'wr-vaike')}</div>`, { kestus: 0, kokku: true }));
    return k;
  }

  function eloSvg(e) {
    const p = e.p, Wd = 320, H = 120;
    const ys = p.map(q => q[1]);
    const min = Math.min.apply(null, ys.concat([1000])) - 10, max = Math.max.apply(null, ys.concat([1000])) + 10;
    const x = j => j / (p.length - 1) * Wd, y = v => (max - v) / (max - min) * H;
    const d = p.map((q, j) => `${j ? 'L' : 'M'}${x(j).toFixed(1)},${y(q[1]).toFixed(1)}`).join('');
    const tj = ys.indexOf(Math.max.apply(null, ys));
    return `<svg class="wr-elo" viewBox="0 0 ${Wd} ${H}">
      <line x1="0" x2="${Wd}" y1="${y(1000)}" y2="${y(1000)}" stroke="rgba(255,255,255,.35)" stroke-dasharray="4 5"/>
      <path class="joon" d="${d}" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${x(tj)}" cy="${y(ys[tj])}" r="6" fill="#ffd700"/></svg>`;
  }

  // ---------------- ANIMATSIOONID ----------------
  function loendurid(el) {
    el.querySelectorAll('[data-c]').forEach(e => {
      const sihtV = Number(e.dataset.c), lopp = e.dataset.e || '', algus = e.dataset.a || '', kom = Number(e.dataset.k) || 0;
      const t0 = performance.now(), kestus = Math.min(1800, 700 + Math.abs(sihtV) * 6);
      const samm = t => {
        const q = Math.min(1, Math.max(0, (t - t0) / kestus)), v = sihtV * (1 - Math.pow(1 - q, 4));
        e.textContent = algus + v.toFixed(kom) + lopp;
        if (q < 1 && yld.classList.contains('on')) requestAnimationFrame(samm);
        else e.textContent = algus + sihtV.toFixed(kom) + lopp;
      };
      requestAnimationFrame(samm);
    });
  }

  function konfetid(kuld) {
    const c = $konf, g = c.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    const varvid = kuld ? ['#ffffff', '#ffd700', '#fff3a0'] : ['#ffd700', '#ff9900', '#e8336e', '#8dc63f', '#00b4d8', '#ffffff', '#c77dff'];
    const osad = Array.from({ length: 140 }, () => ({
      x: c.width / 2 + (Math.random() - .5) * c.width * .3, y: c.height * .45,
      vx: (Math.random() - .5) * 18 * dpr, vy: (-Math.random() * 16 - 6) * dpr,
      r: (4 + Math.random() * 6) * dpr, a: Math.random() * 6, va: (Math.random() - .5) * .4,
      v: varvid[Math.floor(Math.random() * varvid.length)]
    }));
    const t0 = performance.now();
    const joonista = t => {
      const q = (t - t0) / 2600;
      g.clearRect(0, 0, c.width, c.height);
      if (q >= 1) return;
      osad.forEach(o => {
        o.vy += .45 * dpr; o.vx *= .985; o.x += o.vx; o.y += o.vy; o.a += o.va;
        g.save(); g.translate(o.x, o.y); g.rotate(o.a); g.globalAlpha = 1 - q;
        g.fillStyle = o.v; g.fillRect(-o.r / 2, -o.r / 4, o.r, o.r / 2); g.restore();
      });
      requestAnimationFrame(joonista);
    };
    requestAnimationFrame(joonista);
  }

  // ---------------- NÄITAMINE JA AEG ----------------
  let $taitub = null;
  function segmendid() {
    const k = kaardid[i];
    const pt = kaardid.filter(x => x.pt === k.pt);
    const j = pt.indexOf(k);
    $seg.innerHTML = pt.map((x, m) => `<span><i style="width:${m < j ? 100 : 0}%"></i></span>`).join('');
    return $seg.querySelectorAll('span i')[j];
  }
  function naita() {
    const k = kaardid[i];
    const pal = k.pal || PALETID[0];
    $bg.style.backgroundColor = pal[0];
    $laigud.forEach((l, m) => { l.style.backgroundColor = pal[m + 1]; });
    if (k.n) { k.s = 0; k.jargmine = performance.now() + 2600; }
    if (k.arva) k.vastatud = false;
    yld.scrollTop = 0; yld.scrollLeft = 0;
    try { if (document.activeElement && yld.contains(document.activeElement)) document.activeElement.blur(); } catch (e) { }
    $k.classList.add('sisse');
    $k.innerHTML = k.html(k);
    void $k.offsetWidth;
    $k.classList.remove('sisse');
    loendurid($k);
    if (k.onShow) k.onShow($k, k);
    $taitub = segmendid();
    aeg = { algus: performance.now(), kulunud: 0, paus: false };
    yld.classList.remove('pausil');
    yld.querySelector('[data-wr="paus"]').textContent = '⏸';
    if (heli && heli.paused && !vaigista && !k.start) heli.play().catch(() => { });
    yld.querySelector('[data-wr="heli"]').textContent = vaigista ? '🔇' : '🔊';
    yld.querySelector('.wr-vihje').style.display = k.start || k.valik || k.arva || k.lopp || k.kokku ? 'none' : '';
  }
  function kaardiKestus(k) {
    if (k.arva) return k.vastatud ? 4500 : 0;
    if (k.n && k.s < k.n) return 0;        // auhind veel avamata
    return k.kestus;
  }
  function tiks(t) {
    if (!yld.classList.contains('on')) return;
    const k = kaardid[i];
    // Rütm: madalad sagedused → --beat (taust ja suured numbrid pulseerivad)
    if (anal && heli && !heli.paused) {
      anal.getByteFrequencyData(sagedus);
      let s = 0; for (let j = 1; j < 8; j++) s += sagedus[j];
      yld.style.setProperty('--beat', Math.max(0, (s / 7 - 140) / 115).toFixed(3));
    }
    if (!aeg.paus) {
      if (k.n && k.s < k.n && t >= k.jargmine) avaKoht(k);
      const kestus = kaardiKestus(k);
      if (!kestus) $aeg.textContent = '';
      const ootab = !kestus && !k.start && !k.valik && !k.lopp && !(k.n && k.s < k.n);
      $oota.style.display = ootab ? 'flex' : 'none';
      if (ootab) $ootaT.textContent = k.kokku ? '👆 Puuduta – edasi aasta auhindade juurde' : '👆 Puuduta, et jätkata';
      if (kestus) {
        const q = Math.min(1, (aeg.kulunud + t - aeg.algus) / kestus);
        if (k.onTick) k.onTick($k, q);
        if ($taitub) $taitub.style.width = (q * 100) + '%';
        $aeg.textContent = Math.max(0, Math.ceil((1 - q) * kestus / 1000)) + ' s';
        if (q >= 1 && i < kaardid.length - 1) { i++; naita(); }
      }
    }
    rafId = requestAnimationFrame(tiks);
  }
  function paus(jah) {
    if (jah === aeg.paus) return;
    const t = performance.now();
    const nupp = yld.querySelector('[data-wr="paus"]');
    if (nupp) nupp.textContent = jah ? '▶' : '⏸';
    if (jah) { aeg.kulunud += t - aeg.algus; aeg.paus = true; yld.classList.add('pausil'); if (heli) heli.pause(); }
    else {
      aeg.algus = t; aeg.paus = false; yld.classList.remove('pausil'); if (heli && !vaigista) heli.play().catch(() => { });
      const k = kaardid[i]; if (k.n && k.s < k.n) k.jargmine = t + 500;
    }
  }
  function edasi() {
    const k = kaardid[i];
    if (k.start) { mangi(); i = 1; naita(); return; }
    if (k.valik || k.lopp) return;
    if (k.arva && !k.vastatud) return;
    if (k.n && k.s < k.n) { avaKoht(k); return; }
    if (i < kaardid.length - 1) { i++; naita(); }
  }
  function tagasi() {
    if (i > 0) { i--; naita(); }
  }
  function valiNimi(n) {
    nimi = n;
    try { localStorage.setItem(NIMI_KEY, n); } catch (e) { }
    kaardid = kaardid.filter(c => !c.mina);
    const j = kaardid.findIndex(c => c.valik);
    kaardid.splice.apply(kaardid, [j + 1, 0].concat(isiklikud(n)));
    varvid();
    i = j + 1;
    naita();
  }
  function arva(b) {
    const k = kaardid[i];
    if (k.vastatud) return;
    k.vastatud = true;
    const oige = b.dataset.v === b.dataset.o;
    $k.querySelectorAll('[data-wr="arva"]').forEach(x => {
      if (x.dataset.v === x.dataset.o) x.classList.add('oige');
      else if (x === b) x.classList.add('vale');
      else x.classList.add('hall');
    });
    const v = $k.querySelector('[data-vastus]');
    if (v) {
      v.innerHTML = oige ? '<b>Õige! 🎯</b> Sa tunned ennast.' : `<b>Mööda!</b> Õige vastus: <b>${esc(b.dataset.o)}</b>`;
      v.parentNode.classList.add('on');
    }
    if (oige) { konfetid(); vibra([20, 40, 20]); } else vibra(120);
    aeg.algus = performance.now(); aeg.kulunud = 0;
  }

  // ---------------- PUUDUTUSED ----------------
  let vajutus = null;
  const interaktiivne = e => e.target.closest('[data-wr], select, button, option');
  yld.addEventListener('pointerdown', e => {
    if (interaktiivne(e)) return;
    vajutus = { x: e.clientX };
  });
  const lahti = e => {
    if (!vajutus) return;
    const v = vajutus; vajutus = null;
    if (e.type === 'pointercancel') return;
    if (v.x < innerWidth * 0.3) tagasi(); else edasi();
  };
  yld.addEventListener('pointerup', lahti);
  yld.addEventListener('pointercancel', lahti);
  yld.addEventListener('contextmenu', e => e.preventDefault());
  yld.addEventListener('scroll', () => { yld.scrollTop = 0; yld.scrollLeft = 0; });

  yld.addEventListener('click', e => {
    const b = e.target.closest('[data-wr]');
    if (!b) return;
    const a = b.dataset.wr;
    if (a === 'sulge') return sulge();
    if (a === 'paus') return paus(!aeg.paus);
    if (a === 'heli') { vaigista = !vaigista; if (heli) { if (vaigista || aeg.paus) heli.pause(); else heli.play().catch(() => { }); } b.textContent = vaigista ? '🔇' : '🔊'; return; }
    if (a === 'alusta') { mangi(); i = 1; naita(); return; }
    if (a === 'nimi') { const v = document.getElementById('wrNimi').value; if (!v) return; return valiNimi(v); }
    if (a === 'vahele') { kaardid = kaardid.filter(c => !c.mina); varvid(); i = kaardid.findIndex(c => c.auhAlgus); naita(); return; }
    if (a === 'uuesti') { ehita(); i = 1; naita(); return; }
    if (a === 'arva') return arva(b);
  });
  document.addEventListener('keydown', e => {
    if (!yld.classList.contains('on')) return;
    if (e.key === 'ArrowRight' || e.key === ' ') edasi();
    else if (e.key === 'ArrowLeft') tagasi();
    else if (e.key === 'Escape') sulge();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && yld.classList.contains('on')) paus(true); });
  window.lakiWrapped = ava;
})();
