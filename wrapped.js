/*
 * LakiLakid Wrapped – hooaja kokkuvõte storydena (bänner edetabeli kohal kuni WR_LOPP).
 * Andmed: D.wrapped (Apps Script Wrapped.gs). Lugu: LakiLaki.mp3 samas kaustas.
 * index.html-i lõppu (enne </body>) üks rida:  <script src="wrapped.js"></script>
 */
(function () {
  const WR_LOPP = '2027-01-04';            // sel päeval bänner kaob
  const LUGU = 'LakiLaki.mp3';
  const NIMI_KEY = 'lakid-wrapped-nimi';
  const KUUD = ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'];
  const KL = ['J', 'V', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const TAUSTAD = [
    'linear-gradient(160deg,#ff9900 0%,#b3261e 55%,#2a0a3a 100%)',
    'linear-gradient(160deg,#1c3f94 0%,#5b2a86 50%,#0d0d0d 100%)',
    'linear-gradient(160deg,#8dc63f 0%,#1f6f50 50%,#08201a 100%)',
    'linear-gradient(160deg,#f7941d 0%,#e8336e 55%,#3a0d2e 100%)',
    'linear-gradient(160deg,#00b4d8 0%,#1c3f94 55%,#0b0f2a 100%)',
    'linear-gradient(160deg,#ffd700 0%,#ff6a00 50%,#3a1500 100%)',
    'linear-gradient(160deg,#c77dff 0%,#5a189a 55%,#10002b 100%)'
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
  #wr{position:fixed;inset:0;z-index:100;display:none;color:#fff;user-select:none;-webkit-user-select:none;overflow:hidden;
    font:16px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
  #wr.on{display:block}
  #wr .wr-bg{position:absolute;inset:0;transition:background .6s}
  #wr .wr-bg:after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 15%,rgba(255,255,255,.18),transparent 45%),
    radial-gradient(circle at 85% 90%,rgba(0,0,0,.35),transparent 55%)}
  #wr .wr-top{position:absolute;left:0;right:0;top:0;padding:calc(10px + env(safe-area-inset-top)) 12px 0;z-index:3;display:flex;align-items:center;gap:10px}
  #wr .wr-prog{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,.25);overflow:hidden}
  #wr .wr-prog i{display:block;height:100%;background:#fff;border-radius:4px;transition:width .35s}
  #wr .wr-btn{width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.28);color:#fff;font-size:17px;cursor:pointer;flex:none}
  #wr .wr-k{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;
    padding:calc(64px + env(safe-area-inset-top)) 24px calc(40px + env(safe-area-inset-bottom));max-width:560px;margin:0 auto}
  #wr .wr-anim>*{opacity:0;transform:translateY(18px);animation:wrIn .55s cubic-bezier(.2,.8,.2,1) forwards}
  #wr .wr-anim>*:nth-child(2){animation-delay:.12s}#wr .wr-anim>*:nth-child(3){animation-delay:.24s}
  #wr .wr-anim>*:nth-child(4){animation-delay:.36s}#wr .wr-anim>*:nth-child(5){animation-delay:.48s}
  #wr .wr-anim>*:nth-child(6){animation-delay:.6s}#wr .wr-anim>*:nth-child(7){animation-delay:.72s}
  @keyframes wrIn{to{opacity:1;transform:none}}
  #wr .wr-ylem{font-size:13px;letter-spacing:2px;text-transform:uppercase;opacity:.85;font-weight:700}
  #wr h2{font:400 34px/1.05 'Graduate',serif;margin:10px 0 6px;text-shadow:0 3px 0 rgba(0,0,0,.25)}
  #wr .wr-suur{font:800 84px/1 -apple-system,BlinkMacSystemFont,sans-serif;letter-spacing:-3px;margin:6px 0}
  #wr .wr-kesk{font-size:19px;font-weight:700}
  #wr .wr-tekst{font-size:16px;opacity:.92;margin-top:8px}
  #wr .wr-vaike{font-size:12.5px;opacity:.75;margin-top:10px}
  #wr .wr-ruudud{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}
  #wr .wr-ruut{background:rgba(0,0,0,.25);border-radius:14px;padding:12px}
  #wr .wr-ruut b{display:block;font-size:28px;font-weight:800}
  #wr .wr-ruut small{opacity:.8;font-size:11px;text-transform:uppercase;letter-spacing:.6px}
  #wr .wr-ik{font-size:64px;line-height:1}
  #wr .wr-list{margin-top:16px;display:flex;flex-direction:column;gap:8px}
  #wr .wr-rida{display:flex;align-items:center;gap:12px;background:rgba(0,0,0,.28);border-radius:14px;padding:11px 14px;transition:all .4s}
  #wr .wr-rida .nr{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:rgba(255,255,255,.18);flex:none}
  #wr .wr-rida.k1 .nr{background:#ffd700;color:#111}#wr .wr-rida.k2 .nr{background:#c0c0c0;color:#111}#wr .wr-rida.k3 .nr{background:#cd7f32;color:#111}
  #wr .wr-rida .nm{flex:1;min-width:0}
  #wr .wr-rida .nm b{display:block;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #wr .wr-rida .nm small{opacity:.85;font-size:12.5px}
  #wr .wr-rida.peidus{background:rgba(0,0,0,.15)}
  #wr .wr-rida.peidus .nm b,#wr .wr-rida.peidus .nm small{filter:blur(7px);opacity:.6}
  #wr .wr-rida.uus{animation:wrPop .5s cubic-bezier(.2,1.4,.4,1)}
  #wr .wr-rida.k1.lahti{background:rgba(255,215,0,.28);box-shadow:0 0 0 2px #ffd700,0 0 30px rgba(255,215,0,.45)}
  #wr .wr-rida.mina{box-shadow:0 0 0 2px #fff}
  @keyframes wrPop{0%{transform:scale(.85)}100%{transform:scale(1)}}
  #wr .wr-nupp{display:block;width:100%;margin-top:14px;padding:15px;border-radius:999px;border:0;background:#fff;color:#111;
    font-size:17px;font-weight:800;cursor:pointer}
  #wr .wr-nupp.hall{background:rgba(0,0,0,.3);color:#fff}
  #wr select{width:100%;margin-top:16px;padding:14px;border-radius:14px;border:0;font-size:17px;background:rgba(255,255,255,.95);color:#111}
  #wr .wr-tulbad{display:flex;align-items:flex-end;gap:5px;height:130px;margin-top:20px}
  #wr .wr-tulbad div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}
  #wr .wr-tulbad i{display:block;width:100%;background:rgba(255,255,255,.35);border-radius:5px 5px 2px 2px;min-height:2px;
    transform-origin:bottom;animation:wrTulp .8s cubic-bezier(.2,.8,.2,1) both}
  #wr .wr-tulbad div.parim i{background:#fff}
  #wr .wr-tulbad small{font-size:10px;opacity:.8;margin-top:4px}
  @keyframes wrTulp{from{transform:scaleY(0)}to{transform:scaleY(1)}}
  #wr svg.wr-elo{width:100%;margin-top:16px;overflow:visible}
  #wr .wr-elo path.joon{stroke-dasharray:2000;stroke-dashoffset:2000;animation:wrJoon 1.8s ease forwards .3s}
  @keyframes wrJoon{to{stroke-dashoffset:0}}
  #wr .wr-kokku{background:rgba(0,0,0,.3);border-radius:22px;padding:20px;border:1px solid rgba(255,255,255,.2)}
  #wr .wr-kokku h3{margin:0;font:400 26px/1.1 'Graduate',serif}
  #wr .wr-kokku .lakid{font:400 13px/1 'Graduate',serif;opacity:.9;letter-spacing:1px}
  #wr .wr-vihje{position:absolute;bottom:calc(14px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;font-size:12px;opacity:.6;z-index:2}
  `;

  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const esc = s => String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const kp = v => v ? v.slice(8, 10) + '.' + v.slice(5, 7) : '';
  const pc = (w, g) => g ? Math.round(w / g * 100) + '%' : '–';
  const eur = x => Math.round(x) + ' €';
  const mrk = x => (x > 0 ? '+' : x < 0 ? '−' : '±') + Math.abs(Math.round(x));
  const tana = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  let W = null, kaardid = [], i = 0, heli = null, vaigista = false, nimi = null;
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

  // ---------------- STORYD ----------------
  const yld = document.createElement('div');
  yld.id = 'wr';
  yld.innerHTML = `<div class="wr-bg"></div>
    <div class="wr-top"><div class="wr-prog"><i></i></div><button class="wr-btn" data-wr="heli">🔊</button><button class="wr-btn" data-wr="sulge">✕</button></div>
    <div class="wr-k"></div><div class="wr-vihje">puuduta paremal = edasi · vasakul = tagasi</div>`;
  document.body.appendChild(yld);
  const $k = yld.querySelector('.wr-k'), $bg = yld.querySelector('.wr-bg'), $prog = yld.querySelector('.wr-prog i');

  function ava() {
    W = andmed() || W;
    if (!W) return;
    ehita();
    i = 0;
    yld.classList.add('on');
    document.body.style.overflow = 'hidden';
    naita(true);
  }
  function sulge() {
    yld.classList.remove('on');
    document.body.style.overflow = '';
    if (heli) heli.pause();
  }
  function mangi() {
    try {
      if (!heli) { heli = new Audio(LUGU); heli.loop = true; heli.volume = 0.85; }
      if (!vaigista) heli.play().catch(() => { });
    } catch (e) { }
  }

  /** Kaart: { bg, html(k), n (mitu sammu kaardi sees, nt auhinna avamine), s (praegune samm) } */
  const kaart = (html, o) => Object.assign({ html: html, n: 0, s: 0 }, o || {});

  function ehita() {
    kaardid = [];
    const A = W.aasta;
    kaardid.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ylem">LakiLakid</div>
      <h2 style="font-size:46px">WRAPPED</h2>
      <div class="wr-suur" style="font-size:110px">${esc(A)}</div>
      <div class="wr-tekst">Üks aasta, ${W.trenne} trenni ja liiga palju vaidlemist, kes oli vaba.</div>
      <button class="wr-nupp" data-wr="alusta">▶ Alusta (heliga)</button></div>`, { start: true }));

    kaardid.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ylem">${esc(A)} numbrites</div>
      <div class="wr-suur">${W.trenne}</div><div class="wr-kesk">trenni</div>
      <div class="wr-suur" style="margin-top:18px">${W.mange}</div><div class="wr-kesk">kirja pandud mängu</div>
      <div class="wr-tekst">${W.pv.p} pühapäeva, ${W.pv.t} teisipäeva${W.pv.n ? ` ja ${W.pv.n} neljapäeva` : ''}.</div></div>`));

    kaardid.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ylem">Kokku</div>
      <div class="wr-ruudud">
        <div class="wr-ruut"><b>${W.mangijaid}</b><small>mängijat</small></div>
        <div class="wr-ruut"><b>${W.riste}</b><small>risti</small></div>
        <div class="wr-ruut"><b>${eur(W.rent)}</b><small>saalirenti</small></div>
        <div class="wr-ruut"><b>${W.heleW}–${W.tumeW}</b><small>Hele – Tume</small></div>
      </div>
      ${W.rekord ? `<div class="wr-tekst" style="margin-top:18px">Rahvarohkeim trenn: <b>${W.rekord.k} inimest</b> (${kp(W.rekord.v)}).</div>` : ''}
      ${W.paus ? `<div class="wr-vaike">Suvepaus: ${kp(W.paus.enne)} → ${kp(W.paus.parast)}. Keegi ei unustanud, kuidas visata (peaaegu).</div>` : ''}</div>`));

    const nimed = Object.keys(W.isik).sort((a, b) => a.localeCompare(b, 'et'));
    kaardid.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ylem">Sinu hooaeg</div>
      <h2>Kes sa oled?</h2>
      <div class="wr-tekst">Vali oma nimi ja vaatame, milline sinu ${esc(A)} oli.</div>
      <select id="wrNimi"><option value="">– vali nimi –</option>${nimed.map(n => `<option${n === nimi ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
      <button class="wr-nupp" data-wr="nimi">Näita minu hooaega</button>
      <button class="wr-nupp hall" data-wr="vahele">Jäta vahele → auhinnad</button></div>`, { valik: true }));

    kaardid.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ik">🏆</div>
      <div class="wr-ylem" style="margin-top:14px">Ja nüüd…</div>
      <h2>Aasta auhinnad</h2>
      <div class="wr-tekst">Igas kategoorias TOP 5. Puuduta, et kohad ükshaaval avada – viiendast esimeseni.</div></div>`, { auhAlgus: true }));
    let absurdVahe = false;
    W.auhinnad.forEach(a => {
      if (a.y === 'a' && !absurdVahe) {
        absurdVahe = true;
        kaardid.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ik">🤡</div>
          <h2 style="margin-top:14px">Absurdsed auhinnad</h2>
          <div class="wr-tekst">Statistika ei valeta. Ta lihtsalt ütleb asju, mida keegi ei küsinud.</div></div>`));
      }
      kaardid.push(kaart(k => auhindHtml(a, k), { n: a.l.length }));
    });
    kaardid.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ik">🏀</div>
      <h2 style="margin-top:14px">Aitäh, ${esc(A)}!</h2>
      <div class="wr-tekst">Uus hooaeg algab jaanuaris – tabel nullist, kõik jälle võrdsed. Peaaegu.</div>
      <button class="wr-nupp" data-wr="uuesti">↺ Vaata uuesti</button>
      <button class="wr-nupp hall" data-wr="sulge">Sulge</button></div>`));
    kaardid.forEach((k, j) => { k.bg = TAUSTAD[j % TAUSTAD.length]; });
  }

  function auhindHtml(a, k) {
    const avatud = k.s;   // mitu kohta (lõpust alates) on avatud
    const L = a.l.length;
    return `<div class="wr-anim">
      <div style="display:flex;align-items:center;gap:14px"><div class="wr-ik" style="font-size:52px">${a.i}</div>
        <div><div class="wr-ylem">${a.y === 'a' ? 'Absurdne auhind' : 'Aasta auhind'}</div><h2 style="margin:4px 0 0;font-size:28px">${esc(a.t)}</h2></div></div>
      <div class="wr-tekst">${esc(a.k)}</div>
      <div class="wr-list">${a.l.map((x, j) => {
        const lahti = j >= L - avatud;
        const mina = nimi && lahti && x.n.split(' + ').indexOf(nimi) >= 0;
        const uus = lahti && j === L - avatud;
        return `<div class="wr-rida k${x.k}${lahti ? ' lahti' : ' peidus'}${uus ? ' uus' : ''}${mina ? ' mina' : ''}" style="opacity:1;transform:none;animation-delay:0s">
          <div class="nr">${x.k}</div><div class="nm"><b>${lahti ? esc(x.n) : '? ? ? ? ?'}</b><small>${lahti ? esc(x.s) : '…'}</small></div></div>`;
      }).join('')}</div></div>`;
  }

  // ---------------- ISIKLIK ----------------
  function isiklikud(n) {
    const x = W.isik[n];
    if (!x) return [];
    const k = [];
    const A = W.aasta;
    k.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ylem">${esc(n)}, sinu ${esc(A)}</div>
      <div class="wr-suur">${x.t}</div><div class="wr-kesk">trenni</div>
      <div class="wr-ruudud">
        <div class="wr-ruut"><b>${x.g}</b><small>mängu</small></div>
        <div class="wr-ruut"><b>${x.r}</b><small>risti</small></div>
        <div class="wr-ruut" style="grid-column:1/-1"><b>${eur(x.eur)}</b><small>saalirenti makstud – aitäh, sponsor!</small></div>
      </div></div>`));
    k.push(kaart(() => `<div class="wr-anim">
      <div class="wr-ylem">Edetabelis</div>
      <div class="wr-suur">#${x.k}</div><div class="wr-kesk">${W.mangijaid} mängija seas</div>
      <div class="wr-tekst" style="margin-top:16px">Käisid trennis rohkem kui <b>${x.yle}%</b> mängijatest.</div>
      <div class="wr-vaike">${x.yle >= 80 ? 'Saal peaks sulle võtme andma.' : x.yle >= 50 ? 'Korralik püsikunde.' : 'Järgmisel aastal tihemini? 😉'}</div></div>`));

    if (x.t >= 5) {
      if (x.kuud && Math.max.apply(null, x.kuud) > 0) {
        const max = Math.max.apply(null, x.kuud), pk = x.kuud.indexOf(max);
        k.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ylem">Sinu parim kuu</div>
          <h2 style="text-transform:capitalize">${KUUD[pk]}</h2>
          <div class="wr-kesk">${max} risti</div>
          <div class="wr-tulbad">${x.kuud.map((v, j) => `<div class="${j === pk ? 'parim' : ''}"><i style="height:${Math.max(2, v / max * 100)}%;animation-delay:${j * 0.05}s"></i><small>${KL[j]}</small></div>`).join('')}</div></div>`));
      }
      if (x.elo && x.elo.p.length >= 3) {
        k.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ylem">Elo teekond</div>
          <div class="wr-suur" style="font-size:64px">${x.elo.a} → ${x.elo.l}</div>
          <div class="wr-kesk">${x.elo.l - x.elo.a >= 0 ? '📈 ' : '📉 '}${mrk(x.elo.l - x.elo.a)} aastaga</div>
          ${eloSvg(x.elo)}
          <div class="wr-vaike">Tipp: <b>${x.elo.t.e}</b> (${kp(x.elo.t.v)})</div></div>`));
      }
      if (x.pp) {
        k.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ylem">Sinu päev</div>
          <h2>${kp(x.pp.v)}</h2>
          <div class="wr-kesk">${x.pp.w}/${x.pp.g} võitu${x.pp.w === x.pp.g ? ' – puhas leht 🧹' : ''}</div>
          ${x.mxW ? `<div class="wr-suur" style="margin-top:22px">W${x.mxW}</div><div class="wr-kesk">pikim võiduseeria</div>` : ''}</div>`));
      }
      if (x.kaas) {
        k.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ylem">Lemmikkaaslane</div>
          <h2>${esc(x.kaas.n)}</h2>
          <div class="wr-kesk">${x.kaas.g} mängu samas tiimis</div>
          <div class="wr-suur" style="font-size:64px">${x.kaas.w}–${x.kaas.g - x.kaas.w}</div>
          <div class="wr-tekst">${x.kaas.w > x.kaas.g - x.kaas.w ? 'Loos teadis, mida tegi.' : 'Loos pani teid kokku. Tulemused… vaidlevad vastu.'}</div></div>`));
      }
      if (x.duoP || x.duoH) {
        k.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ylem">Keemia</div>
          ${x.duoP ? `<div class="wr-ruut" style="margin-top:14px"><small>💚 Parim partner</small><b>${esc(x.duoP.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">${x.duoP.w}/${x.duoP.g} koos · +${x.duoP.m}% üle ootuse</div></div>` : ''}
          ${x.duoH ? `<div class="wr-ruut" style="margin-top:12px"><small>☠️ Toksiline suhe</small><b>${esc(x.duoH.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">${x.duoH.w}/${x.duoH.g} koos · ${Math.abs(x.duoH.m)}% alla ootuse</div></div>` : ''}
          <div class="wr-vaike">Ootus = mida Elo järgi oleks pidanud juhtuma.</div></div>`));
      }
      if (x.riv || x.lem) {
        k.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ylem">Vastased</div>
          ${x.riv ? `<div class="wr-ruut" style="margin-top:14px"><small>😤 Rivaal</small><b>${esc(x.riv.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">võitsid ainult ${x.riv.w}/${x.riv.g} (${pc(x.riv.w, x.riv.g)})</div></div>` : ''}
          ${x.lem ? `<div class="wr-ruut" style="margin-top:12px"><small>😈 Lemmikvastane</small><b>${esc(x.lem.n)}</b>
            <div class="wr-vaike" style="margin-top:4px">võitsid ${x.lem.w}/${x.lem.g} (${pc(x.lem.w, x.lem.g)})</div></div>` : ''}</div>`));
      }
      k.push(kaart(() => `<div class="wr-anim">
        <div class="wr-ylem">Sinu auhinnad</div>
        ${x.auh.length ? `<h2>${x.auh.length}× TOP 5</h2><div class="wr-list">${x.auh.slice(0, 6).map(a => `<div class="wr-rida k${a.k}">
          <div class="nr">${a.k}</div><div class="nm"><b>${a.i} ${esc(a.t)}</b>${a.p ? `<small>${esc(a.p)}</small>` : ''}</div></div>`).join('')}</div>
          ${x.auh.length > 6 ? `<div class="wr-vaike">…ja veel ${x.auh.length - 6}</div>` : ''}`
          : `<h2>Seekord mitte</h2><div class="wr-tekst">TOP 5-sse ei jõudnud – aga järgmine hooaeg algab nullist.</div>`}</div>`));
      if (x.is) {
        k.push(kaart(() => `<div class="wr-anim">
          <div class="wr-ylem">Sinu hooaja isiksus</div>
          <div class="wr-ik" style="font-size:110px;margin-top:10px">${x.is.i}</div>
          <h2>Sa olid ${esc(x.is.t)}</h2>
          <div class="wr-tekst">${esc(x.is.k)}</div>
          <div class="wr-vaike">${x.is.koht}. koht selles kategoorias</div></div>`));
      }
    }
    // Kokkuvõtte kaart (screenshot)
    k.push(kaart(() => `<div class="wr-anim"><div class="wr-kokku">
      <div class="lakid">LAKILAKID WRAPPED ${esc(A)}</div>
      <h3 style="margin-top:10px">${esc(n)}</h3>
      <div class="wr-ruudud" style="margin-top:14px">
        <div class="wr-ruut"><b>#${x.k}</b><small>edetabelis</small></div>
        <div class="wr-ruut"><b>${x.t}</b><small>trenni</small></div>
        <div class="wr-ruut"><b>${x.r}</b><small>risti</small></div>
        <div class="wr-ruut"><b>${pc(x.w, x.g)}</b><small>võidu %</small></div>
        ${x.elo ? `<div class="wr-ruut"><b>${x.elo.l}</b><small>Elo</small></div>` : ''}
        ${x.kaas ? `<div class="wr-ruut"><b style="font-size:19px">${esc(x.kaas.n)}</b><small>lemmikkaaslane</small></div>` : ''}
      </div>
      ${x.is ? `<div class="wr-tekst" style="margin-top:14px">${x.is.i} <b>${esc(x.is.t)}</b></div>` : ''}
      ${x.auh.length ? `<div class="wr-vaike">${x.auh.map(a => a.i).join(' ')}</div>` : ''}
    </div><div class="wr-vaike" style="text-align:center">📸 Tee screenshot ja saada gruppi</div></div>`));
    k.forEach(c => { c.mina = true; });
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
      <path class="joon" d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${x(tj)}" cy="${y(ys[tj])}" r="5" fill="#ffd700"/></svg>`;
  }

  // ---------------- NAVIGEERIMINE ----------------
  function naita(anim) {
    const k = kaardid[i];
    $bg.style.background = k.bg;
    $k.innerHTML = k.html(k);
    if (!anim) $k.querySelectorAll('.wr-anim>*').forEach(e => { e.style.animation = 'none'; e.style.opacity = 1; e.style.transform = 'none'; });
    $prog.style.width = Math.round((i + 1) / kaardid.length * 100) + '%';
    yld.querySelector('[data-wr="heli"]').textContent = vaigista ? '🔇' : '🔊';
    yld.querySelector('.wr-vihje').style.display = k.start || k.valik ? 'none' : '';
  }
  function edasi() {
    const k = kaardid[i];
    if (k.start) { mangi(); }
    if (k.valik) return;   // nimevalikul tuleb nuppu vajutada
    if (k.s < k.n) { k.s++; naita(false); return; }
    if (i < kaardid.length - 1) { i++; naita(true); }
  }
  function tagasi() {
    if (i > 0) { i--; naita(true); }
  }
  function valiNimi(n) {
    nimi = n;
    try { localStorage.setItem(NIMI_KEY, n); } catch (e) { }
    // vanad isiklikud kaardid välja, uued nimevaliku järele
    kaardid = kaardid.filter(c => !c.mina);
    const j = kaardid.findIndex(c => c.valik);
    const uued = isiklikud(n);
    kaardid.splice.apply(kaardid, [j + 1, 0].concat(uued));
    kaardid.forEach((k, m) => { k.bg = TAUSTAD[m % TAUSTAD.length]; });
    i = j + 1;
    naita(true);
  }

  yld.addEventListener('click', e => {
    const b = e.target.closest('[data-wr]');
    if (b) {
      const a = b.dataset.wr;
      if (a === 'sulge') return sulge();
      if (a === 'heli') { vaigista = !vaigista; if (heli) { if (vaigista) heli.pause(); else heli.play().catch(() => { }); } b.textContent = vaigista ? '🔇' : '🔊'; return; }
      if (a === 'alusta') { mangi(); i = 1; naita(true); return; }
      if (a === 'nimi') { const v = document.getElementById('wrNimi').value; if (!v) return; return valiNimi(v); }
      if (a === 'vahele') { kaardid = kaardid.filter(c => !c.mina); i = kaardid.findIndex(c => c.auhAlgus); naita(true); return; }
      if (a === 'uuesti') { ehita(); i = 1; naita(true); return; }
      return;
    }
    if (e.target.closest('select')) return;
    if (e.clientX < window.innerWidth * 0.3) tagasi(); else edasi();
  });
  document.addEventListener('keydown', e => {
    if (!yld.classList.contains('on')) return;
    if (e.key === 'ArrowRight' || e.key === ' ') edasi();
    else if (e.key === 'ArrowLeft') tagasi();
    else if (e.key === 'Escape') sulge();
  });
  window.lakiWrapped = ava;
})();
