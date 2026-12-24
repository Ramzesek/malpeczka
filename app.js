'use strict';

/* ===== DO UZUPEŁNIENIA ===== */
const LINKI = {
  appStore: '',      // np. 'https://apps.apple.com/pl/app/...'
  googlePlay: ''     // np. 'https://play.google.com/store/apps/details?id=...'
};
const EMAIL = 'kontakt@malpeczka.com';

const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const esc = t => t.replace(/[&<>"']/g, z => `&#${z.charCodeAt(0)};`);
const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Material Symbols (Google), używane tylko na ekranach apki */
const IKONY = {
  dom: 'M220-180h150v-220q0-12.75 8.63-21.38Q387.25-430 400-430h160q12.75 0 21.38 8.62Q590-412.75 590-400v220h150v-390L480-765 220-570v390Zm-60 0v-390q0-14.25 6.38-27 6.37-12.75 17.62-21l260-195q15.68-12 35.84-12Q500-825 516-813l260 195q11.25 8.25 17.63 21 6.37 12.75 6.37 27v390q0 24.75-17.62 42.37Q764.75-120 740-120H560q-12.75 0-21.37-8.63Q530-137.25 530-150v-220H430v220q0 12.75-8.62 21.37Q412.75-120 400-120H220q-24.75 0-42.37-17.63Q160-155.25 160-180Zm320-293Z',
  okolica: 'M413-413 137-520q-10-4-14.5-12t-4.5-17q0-9 4.5-16t14.5-11l641-241q9-4 17.5-1.5T810-810q6 6 8.5 14.5T817-778L576-137q-4 10-11 14.5t-16 4.5q-9 0-17-4.5T520-137L413-413Zm132 179 192-503-502 192 224 86 86 225Zm-86-225Z',
  plus: 'M450-450H230q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h220v-220q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v220h220q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H510v220q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-220Z',
  osoba: 'M372-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM160-220v-34q0-38 19-65t49-41q67-30 128.5-45T480-420q62 0 123 15.5T731-360q31 14 50 41t19 65v34q0 25-17.5 42.5T740-160H220q-25 0-42.5-17.5T160-220Zm60 0h520v-34q0-16-9.5-30.5T707-306q-64-31-117-42.5T480-360q-57 0-111 11.5T252-306q-14 7-23 21.5t-9 30.5v34Zm324.5-346.5Q570-592 570-631t-25.5-64.5Q519-721 480-721t-64.5 25.5Q390-670 390-631t25.5 64.5Q441-541 480-541t64.5-25.5ZM480-631Zm0 411Z',
  czat: 'M240-240 131-131q-14 14-32.5 6.34Q80-132.31 80-152v-668q0-24 18-42t42-18h680q24 0 42 18t18 42v520q0 24-18 42t-42 18H240Zm-26-60h606v-520H140v600l74-80Zm-74 0v-520 520Zm130-99h253q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H270q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Zm0-130h420q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H270q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Zm0-130h420q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H270q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Z',
  serce: 'M458.19-144Q447-148 439-156l-53-49Q262-320 171-424.5T80-643q0-90.15 60.5-150.58Q201-854 290-854q51 0 101 24.5t89 80.5q44-56 91-80.5t99-24.5q89 0 149.5 60.42Q880-733.15 880-643q0 114-91 218.5T574-205l-53 49q-8.25 8.38-19.12 12.19Q491-140 480.19-140q-10.8 0-22-4ZM454-683q-27-49-71-80t-93-31q-66 0-108 42.5t-42 108.93q0 57.57 38.88 121.22 38.88 63.66 93 123.5Q326-338 384-286.5q58 51.5 96 86.5 38-34 96-86t112-112.5q54-60.5 93-124.19T820-643q0-66-42.5-108.5T670-794q-50 0-93.5 30.5T504-683q-5 8-11 11.5t-14 3.5q-8 0-14.5-3.5T454-683Zm26 186Z',
  serceP: 'M458-144q-11-4-19-12l-53-49Q262-320 171-424.5T80-643q0-90 60.5-150.5T290-854q51 0 101 24.5t89 80.5q44-56 91-80.5t99-24.5q89 0 149.5 60.5T880-643q0 114-91 218.5T574-205l-53 49q-8 8-19 12t-22 4q-11 0-22-4Z',
  wyslij: 'M814-452 162-178q-15 6-28.5-2.5T120-205v-550q0-16 13.5-24.5T162-782l652 274q18 8 18 28t-18 28ZM180-253l544-227-544-230v168l242 62-242 60v167Zm0 0v-457 457Z',
  wstecz: 'm274-450 227 227q9 9 9 21t-9 21q-9 9-21 9t-21-9L181-459q-5-5-7-10t-2-11q0-6 2-11t7-10l278-278q9-9 21-9t21 9q9 9 9 21t-9 21L274-510h496q13 0 21.5 8.5T800-480q0 13-8.5 21.5T770-450H274Z'
};
const ik = n => `<svg viewBox="0 -960 960 960" aria-hidden="true"><path d="${IKONY[n]}"/></svg>`;
const av = n => `assets/awatar-${n}.jpg`;

/* ===== przyciski sklepów ===== */
const APPLE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d2ff" d="M2.2.9v22.2L13.3 12z"/><path fill="#00f076" d="M2.2.9 13.3 12l3.6-3.6L4 1c-.7-.4-1.3-.4-1.8-.1z"/><path fill="#ff3a44" d="M2.2 23.1 13.3 12l3.6 3.6L4 23c-.7.4-1.3.4-1.8.1z"/><path fill="#ffd500" d="M16.9 8.4 13.3 12l3.6 3.6 4.4-2.5c.9-.5.9-1.7 0-2.2z"/></svg>';
$$('[data-sklepy]').forEach(el => {
  el.innerHTML = `<a class="sklep" data-s="appStore" href="${LINKI.appStore || '#pobierz'}" aria-label="Pobierz z App Store">${APPLE}App Store</a>
    <a class="sklep" data-s="googlePlay" href="${LINKI.googlePlay || '#pobierz'}" aria-label="Pobierz z Google Play">${PLAY}Google Play</a>
    <span class="sklep-info" role="status"></span>`;
  el.addEventListener('click', e => {
    const a = e.target.closest('.sklep');
    if (!a || LINKI[a.dataset.s]) return;
    e.preventDefault();
    $('.sklep-info', el).textContent = 'Jeszcze chwila. Link pojawi się tu w dniu premiery.';
  });
});
$('#mail').textContent = EMAIL;
$('#mail').href = 'mailto:' + EMAIL;

/* ===== menu ===== */
const gora = $('#gora'), menuBtn = $('#menu-btn');
function menu(otworz) {
  gora.classList.toggle('otwarta', otworz);
  menuBtn.setAttribute('aria-expanded', otworz);
  menuBtn.setAttribute('aria-label', otworz ? 'Zamknij menu' : 'Otwórz menu');
}
menuBtn.addEventListener('click', () => menu(!gora.classList.contains('otwarta')));
$('#menu').addEventListener('click', e => e.target.closest('a') && menu(false));
addEventListener('pointerdown', e => { if (gora.classList.contains('otwarta') && !gora.contains(e.target)) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && gora.classList.contains('otwarta')) { menu(false); menuBtn.focus(); } });
matchMedia('(min-width: 960px)').addEventListener('change', () => menu(false));

/* ===== hero: warstwy reagują na mysz i przewijanie ===== */
const hero = $('.hero');
let klatka = 0;
function przewin() {
  klatka = 0;
  gora.classList.toggle('pelna', scrollY > 40);
}
addEventListener('scroll', () => { klatka = klatka || requestAnimationFrame(przewin); }, { passive: true });
przewin();
/* parallax robi CSS; starsze przeglądarki dostają to samo z JS */
if (!spokojnie && !CSS.supports('animation-timeline: scroll()')) {
  const W = [['.hero-tlum', 26, 0], ['.hero-malpka', 9, .16], ['.hero-sylwetki', -16, .14]].map(([s, y, z]) => [$(s), y, z]);
  let k = 0;
  addEventListener('scroll', () => { k = k || requestAnimationFrame(() => {
    k = 0;
    const p = Math.min(1, scrollY / hero.offsetHeight);
    if (p < 1) W.forEach(([el, y, z]) => { el.style.translate = `0 ${y * p}%`; el.style.scale = 1 + z * p; });
  }); }, { passive: true });
}
/* światło w hero stoi, gdy go nie widać */
new IntersectionObserver(w => hero.classList.toggle('poza-ekranem', !w[0].isIntersecting)).observe(hero);
if (!spokojnie && matchMedia('(hover: hover)').matches) {
  let cx = 0, cy = 0, x = 0, y = 0, ruch = 0;
  const krok = () => {
    x += (cx - x) * .08; y += (cy - y) * .08;
    hero.style.setProperty('--px', x.toFixed(3));
    hero.style.setProperty('--py', y.toFixed(3));
    ruch = Math.abs(cx - x) + Math.abs(cy - y) > .004 ? requestAnimationFrame(krok) : 0;
  };
  hero.addEventListener('pointermove', e => {
    cx = e.clientX / innerWidth * 2 - 1; cy = e.clientY / innerHeight * 2 - 1;
    ruch = ruch || requestAnimationFrame(krok);
  });
}

/* ===== dane pokazowe w telefonach ===== */
const LUDZIE = {
  kuba: { imie: 'Kuba', av: 2, typ: 'kompan', km: '500 m', min: 18, czas: 60, like: 13, x: 27, y: 52,
    txt: 'Kręgle o 20:00, jest nas troje. Brakuje czwartej osoby do pary!',
    czat: ['Hej! Dalej szukacie kogoś na kręgle?', 'Tak! Zaczynamy o 20:00, tor już mamy.'], odp: ['Super, będę o 20:00', 'Mogę wziąć kogoś ze sobą?'], re: ['Ekstra. Czekamy przy wejściu!', 'Jasne, im więcej, tym weselej!'] },
  ola: { imie: 'Ola', av: 8, typ: 'dziele', km: '1 km', min: 41, czas: 60, like: 27, x: 71, y: 43,
    txt: 'Mam wolny bilet na dzisiejszy koncert. Kto leci ze mną?',
    czat: ['Bilet dalej wolny?', 'Wolny! Bramki otwierają o 19:00.'], odp: ['Biorę! Gdzie się łapiemy?', 'Daj mi 10 minut'], re: ['Przy głównym wejściu, mam żółtą bluzę', 'Spoko, trzymam dla Ciebie'] },
  bartek: { imie: 'Bartek', av: 5, typ: 'kompan', km: '2 km', min: 74, czas: 120, like: 8, x: 60, y: 68,
    txt: 'Planszówki w kawiarni na rynku. Mamy trzy gry i dwa wolne krzesła.',
    czat: ['Cześć! Znajdzie się krzesło?', 'Pewnie. W co lubisz grać?'], odp: ['We wszystko, byle nie Monopoly', 'Wolę szybkie gry'], re: ['Dobra odpowiedź. Wpadaj!', 'To mamy coś idealnego'] },
  maja: { imie: 'Maja', av: 3, typ: 'dziele', km: '500 m', min: 9, czas: 30, like: 19, x: 38, y: 76,
    txt: 'Upiekłam o dwie pizze za dużo. Rozdaję na pikniku w parku!',
    czat: ['Została jeszcze pizza?', 'Została. Margherita czy grzyby?'], odp: ['Margherita, już biegnę', 'Obie!'], re: ['Szukaj koca w kratę', 'Szanuję. Czekam!'] }
};
const TYP = { kompan: 'Kompan', dziele: 'Dzielę się' };
const FILTRY = [['', 'Wszystkie'], ['kompan', 'Kompan'], ['dziele', 'Dzielę się']];

const chipy = f => `<div class="chipy">${FILTRY.map(([v, n]) => `<button class="chip ${v === f ? 'on' : ''}" data-filtr="${v}" aria-pressed="${v === f}">${n}</button>`).join('')}</div>`;
const nav = a => `<div class="nav">${[['odkrywaj', 'dom', 'Odkrywaj'], ['mapa', 'okolica', 'W okolicy'], ['dodaj', 'plus', ''], ['profil', 'osoba', 'Profil'], ['czaty', 'czat', 'Czat']]
  .map(([id, i, n]) => id === 'dodaj' ? `<button class="plus" data-idz="dodaj" aria-label="Nowy post"><i>${ik('plus')}</i></button>`
    : `<button data-idz="${id}" class="${a === id ? 'on' : ''}">${ik(i)}<span class="m">${n}</span></button>`).join('')}</div>`;
const karta = (id, o, st) => `<div class="karta ${o.nowa ? 'nowa' : ''}">
  <div class="kto"><img class="av" src="${av(o.av)}" alt=""><div><b>${o.imie}</b><br><span class="tag ${o.typ}">${TYP[o.typ]}</span></div>
  <div class="prawo m sz">teraz<br>${o.km}</div></div>
  <div class="dymek"><p>${esc(o.txt)}</p><div class="pasek"><i style="width:${100 - o.min / o.czas * 100}%"></i></div><span class="m sz">pozostało ${o.min} min</span></div>
  <div class="akcje"><button class="mini" data-like="${id}" aria-pressed="${!!st.like[id]}" aria-label="Polub ogłoszenie, ${o.imie}"><span class="serce">${ik(st.like[id] ? 'serceP' : 'serce')}</span>${o.like + (st.like[id] ? 1 : 0)}</button>
  ${o.moje ? '<span class="mini">Twoje ogłoszenie</span>' : `<button class="mini" data-pisz="${id}">Wiadomość ${ik('wyslij')}</button>`}</div></div>`;

const EKRANY = {
  odkrywaj: s => `<div class="tresc-app"><div class="powitanie"><div><div class="d">Witaj, Milena</div><span class="sz">Gdańsk, +15 km</span></div><img src="assets/monkey-sparkles.webp" alt=""></div>
    ${chipy(s.filtr)}${[...(s.moje ? [['moje', s.moje]] : []), ...Object.entries(LUDZIE)].filter(([, o]) => !s.filtr || o.typ === s.filtr).map(([id, o]) => karta(id, o, s)).join('')}</div>${nav('odkrywaj')}`,
  mapa: s => `<div class="mapa-app"><div class="mapa-gora"><div class="d">W okolicy</div>${chipy(s.filtr)}</div>
    ${Object.entries(LUDZIE).filter(([, o]) => !s.filtr || o.typ === s.filtr).map(([id, o]) => `<button class="pin ${o.typ} ${s.pin === id ? 'on' : ''}" style="left:${o.x}%;top:${s.pin && o.y > 62 ? o.y - 8 : o.y}%" data-pin="${id}" aria-label="${o.imie}, ${o.km} stąd"><img src="${av(o.av)}" alt=""></button>`).join('')}
    ${s.pin ? (o => `<div class="osoba"><div class="kto"><img class="av" src="${av(o.av)}" alt=""><div><b>${o.imie}</b><br><span class="tag ${o.typ}">${TYP[o.typ]}</span></div><span class="m sz">${o.km}</span></div><p>${o.txt}</p><button class="btn" data-pisz="${s.pin}">Wiadomość</button></div>`)(LUDZIE[s.pin]) : ''}</div>${nav('mapa')}`,
  dodaj: s => `<div class="tresc-app"><div class="d">Dodaj ogłoszenie</div><br>
    <h3>Typ ogłoszenia</h3><div class="chipy">${FILTRY.slice(1).map(([v, n]) => `<button class="chip ${v === s.typ ? 'on' : ''}" data-typ="${v}" aria-pressed="${v === s.typ}">${n}</button>`).join('')}</div>
    <h3>Treść</h3><textarea class="pole" maxlength="240" aria-label="Treść ogłoszenia" placeholder="Np. kto ma ochotę wyskoczyć dziś na miasto?">${esc(s.tresc)}</textarea>
    <h3>Aktywne przez</h3><div class="chipy">${[15, 30, 60, 120].map(m => `<button class="chip ${m === s.min ? 'on' : ''}" data-min="${m}" aria-pressed="${m === s.min}">${m} min</button>`).join('')}</div>
    
    <div class="wiersz"><b>Widoczne w promieniu</b><span class="sz">5 km</span></div><div class="wiersz"><b>Lokalizacja</b><span class="sz">Gdańsk</span></div>
    <button class="btn" data-publikuj style="margin-top:1.2em">Opublikuj</button></div>${nav('')}`,
  czaty: s => `<div class="tresc-app"><div class="d">Czat</div><p class="sz" style="margin:.3em 0 1.2em">Wiadomości i nowe kontakty</p>
    ${Object.entries(LUDZIE).map(([id, o], i) => `<button class="czat" data-pisz="${id}"><img class="av" src="${av(o.av)}" alt=""><div><b>${o.imie}</b><br><span class="${s.czyt[id] ? 'sz' : ''}">${(s.rozm[id] || []).length ? esc(s.rozm[id].at(-1).t) : o.czat[1]}</span></div>${s.czyt[id] || i > 1 ? '' : '<span class="ile m">1</span>'}</button>`).join('')}</div>${nav('czaty')}`,
  rozmowa: s => (o => `<div class="rozmowa-gora"><button data-idz="czaty" aria-label="Wróć do rozmów">${ik('wstecz')}</button><img class="av" src="${av(o.av)}" alt=""><div><b>${o.imie}</b><br><span class="m sz">${o.km} stąd</span></div></div>
    <div class="rozmowa" aria-live="polite"><div class="msg ja">${o.czat[0]}</div><div class="msg">${o.czat[1]}</div>${(s.rozm[s.kto] || []).map(m => `<div class="msg ${m.ja ? 'ja' : ''}">${m.t}</div>`).join('')}${s.pisze === s.kto ? '<div class="msg pisze">pisze...</div>' : ''}</div>
    <div class="odp">${(s.rozm[s.kto] || []).length ? (s.pisze ? '' : '<button class="btn logo" data-spotkanie>Spotkaliśmy się!</button>') : o.odp.map((t, i) => `<button data-odp="${i}">${t}</button>`).join('')}</div>`)(LUDZIE[s.kto]),
  profil: s => `<div class="tresc-app"><div class="d">Profil</div><div class="staty"><img class="av" src="${av(7)}" alt="">${[[8, 'ogłoszeń'], [24, 'znajomych'], [s.spotkania, 'spotkań']].map(([n, l], i) => `<div class="${i === 2 && s.spotkania > 12 ? 'plus1' : ''}"><div class="d">${n}</div><span class="m">${l}</span></div>`).join('')}</div>
    <div class="d">Milena</div><span class="sz">26 lat, Gdańsk</span><br><span class="tag" style="margin-top:.8em">Kompan</span><p style="margin-top:.9em">Kręgle, koncerty i spacery bez celu. Zawsze mam czas na jeszcze jedną rundę planszówek.</p>
    <div class="linia"><b>Znajomi</b></div><div class="znajomi">${Object.values(LUDZIE).concat({ imie: 'Zuza', av: 4 }, { imie: 'Igor', av: 6 }).map(o => `<div><img class="av" src="${av(o.av)}" alt=""><span class="m">${o.imie}</span></div>`).join('')}</div></div>${nav('profil')}`
};
const stan = () => ({ ekran: 'dodaj', filtr: '', pin: '', like: {}, czyt: {}, rozm: {}, pisze: '', kto: 'kuba', typ: 'kompan', min: 60, tresc: '', moje: null, spotkania: 12 });

$$('[data-ekran]').forEach(el => { el.innerHTML = `<div class="app">${EKRANY[el.dataset.ekran]({ ...stan(), like: { kuba: 1 } })}</div>`; });

/* ===== klikalny telefon i kroki ===== */
const KROKI = [
  ['Dodaj', 'Napisz, na co masz ochotę.', 'dodaj'],
  ['Znajdź', 'Dotknij pinezki na mapie.', 'mapa'],
  ['Napisz', 'Dogadajcie się na czacie.', 'rozmowa'],
  ['Spotkaj', 'Licznik spotkań rośnie.', 'profil']
];
const demo = $('#demo'), kroki = $('#kroki'), S = stan();
const POMYSL = 'Kto ma ochotę na wieczorny spacer po Starym Mieście?';
let pisanie = 0;

kroki.innerHTML = KROKI.map(([t], i) => `<button role="tab" id="krok-${i}" aria-controls="demo-panel" data-krok="${i}">${t}</button>`).join('');

function rysuj() {
  const stary = $('.tresc-app', demo), gdzie = demo.dataset.e === S.ekran && stary ? stary.scrollTop : 0;
  demo.dataset.e = S.ekran;
  demo.innerHTML = `<div class="app">${EKRANY[S.ekran](S)}</div>`;
  const t = $('.tresc-app', demo); if (t) t.scrollTop = gdzie;
  const r = $('.rozmowa', demo); if (r) r.scrollTop = r.scrollHeight;
  if (S.moje) S.moje.nowa = false;
  const k = { dodaj: 0, odkrywaj: 0, mapa: 1, czaty: 2, rozmowa: 2, profil: 3 }[S.ekran];
  $$('button', kroki).forEach((b, i) => { b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; });
  if ($('#krok-opis').textContent !== KROKI[k][1]) $('#krok-opis').textContent = KROKI[k][1];
}
function idz(e) {
  clearInterval(pisanie);
  S.ekran = e; S.pin = '';
  if (e === 'rozmowa') S.czyt[S.kto] = 1;
  rysuj();
  if (e === 'dodaj' && !S.tresc) wpisz();
}
function wpisz() {
  if (spokojnie) { S.tresc = POMYSL; return rysuj(); }
  let i = 0;
  pisanie = setInterval(() => {
    const p = $('.pole', demo);
    if (!p || i >= POMYSL.length) return clearInterval(pisanie);
    S.tresc = p.value = POMYSL.slice(0, ++i);
  }, 45);
}
/* po przerysowaniu ekranu fokus klawiatury zostaje na tym samym elemencie */
function zFokusem(sel, f) { f(); const b = sel && $(sel, demo); if (b) b.focus({ preventScroll: true }); }

demo.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if ('idz' in d) return zFokusem(`[data-idz="${d.idz}"]`, () => idz(d.idz));
  if ('filtr' in d) { S.filtr = d.filtr; S.pin = ''; return zFokusem(`[data-filtr="${d.filtr}"]`, rysuj); }
  if ('like' in d) { S.like[d.like] = !S.like[d.like]; return zFokusem(`[data-like="${d.like}"]`, rysuj); }
  if ('pin' in d) { S.pin = S.pin === d.pin ? '' : d.pin; return zFokusem(`[data-pin="${d.pin}"]`, rysuj); }
  if ('typ' in d) { S.typ = d.typ; return zFokusem(`[data-typ="${d.typ}"]`, rysuj); }
  if ('min' in d) { S.min = +d.min; return zFokusem(`[data-min="${d.min}"]`, rysuj); }
  if ('pisz' in d) { S.kto = d.pisz; return zFokusem('[data-odp]', () => idz('rozmowa')); }
  if ('publikuj' in d) {
    S.moje = { imie: 'Milena', av: 7, typ: S.typ, km: 'tutaj', min: S.min, czas: S.min, like: 0, txt: S.tresc.trim() || POMYSL, nowa: true, moje: true };
    S.like.moje = false; S.filtr = '';
    return zFokusem('[data-idz="odkrywaj"]', () => idz('odkrywaj'));
  }
  if ('odp' in d) {
    const kto = S.kto, o = LUDZIE[kto], i = +d.odp;
    S.rozm[kto] = [{ ja: 1, t: o.odp[i] }]; S.pisze = kto; rysuj();
    return void setTimeout(() => { S.rozm[kto].push({ t: o.re[i] }); S.pisze = ''; if (S.ekran === 'rozmowa' || S.ekran === 'czaty') rysuj(); }, spokojnie ? 0 : 1300);
  }
  if ('spotkanie' in d) { S.spotkania++; delete S.rozm[S.kto]; return zFokusem('[data-idz="profil"]', () => idz('profil')); }
});
demo.addEventListener('input', e => { if (e.target.matches('.pole')) { clearInterval(pisanie); S.tresc = e.target.value; } });
demo.addEventListener('focusin', e => { if (e.target.matches('.pole')) clearInterval(pisanie); });

kroki.addEventListener('click', e => {
  const b = e.target.closest('button'); if (b) idz(KROKI[b.dataset.krok][2]);
});
kroki.addEventListener('keydown', e => {
  const r = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!r) return;
  e.preventDefault();
  const n = (+document.activeElement.dataset.krok + r + KROKI.length) % KROKI.length;
  idz(KROKI[n][2]); $('#krok-' + n).focus();
});
rysuj();
new IntersectionObserver((w, o) => { if (w[0].isIntersecting) { o.disconnect(); if (S.ekran === 'dodaj' && !S.tresc) wpisz(); } }, { threshold: .4 }).observe(demo);

/* ===== zasięg ===== */
const KM = [1, 3, 5, 10, 15, 20], R = [9, 17, 25, 33, 41, 49];
/* [od którego progu widać, kąt, awatar, typ] */
const PINY = [[0, 200, 3, 'dziele'], [1, 20, 2, 'kompan'], [1, 140, 5, 'kompan'], [2, 265, 8, 'dziele'], [2, 75, 4, 'kompan'], [3, 185, 6, 'kompan'], [3, 325, 1, 'dziele'], [4, 45, 3, 'kompan'], [4, 225, 7, 'kompan'], [4, 112, 8, 'dziele'], [5, 5, 5, 'dziele'], [5, 160, 2, 'kompan'], [5, 290, 4, 'dziele']];
const scena = $('#scena'), prom = $('#promien');
scena.insertAdjacentHTML('beforeend', PINY.map(([p, k, a, t]) => {
  const r = p ? (R[p] + R[p - 1]) / 2 : R[0] * .8, q = k * Math.PI / 180;
  return `<div class="scena-pin ${t}" data-p="${p}" style="left:${50 + r * Math.cos(q)}%;top:${50 + r * .68 * Math.sin(q)}%"><img src="${av(a)}" alt=""></div>`;
}).join('') );
function zasieg() {
  const i = +prom.value;
  scena.style.setProperty('--r', R[i]);
  prom.style.setProperty('--f', i / 5 * 100 + '%');
  prom.setAttribute('aria-valuetext', KM[i] + ' km');
  $('#promien-km').textContent = KM[i] + ' km';
  $$('[data-p]', scena).forEach(p => p.classList.toggle('w', +p.dataset.p <= i));
}
prom.addEventListener('input', zasieg);
zasieg();

/* ===== Małpeczki: jedna moneta na stosie to 5 Małpeczek ===== */
const KOLUMNY = 5, MAKS = 200;
let saldo = 120, obrot = 0, licznik = 0;
const stosy = $('#stosy'), moneta = $('#moneta');
stosy.innerHTML = Array.from({ length: KOLUMNY }, (_, k) => '<div>' + Array.from({ length: MAKS / 5 / KOLUMNY }, (_, i) => `<img src="assets/moneta-plaska.svg" alt="" data-n="${i * KOLUMNY + [2, 1, 3, 0, 4].indexOf(k)}" style="--i:${i}">`).join('') + '</div>').join('');
const krazki = $$('img', stosy);
function kasa(natychmiast) {
  krazki.forEach(m => {
    const jest = +m.dataset.n < saldo / 5;
    m.style.transitionDelay = natychmiast ? '0s' : (+m.dataset.n % 4) * .07 + 's';
    m.classList.toggle('poza', !jest);
  });
  $$('#kasa button').forEach(b => { b.disabled = saldo + +b.dataset.kwota < 0 || saldo + +b.dataset.kwota > MAKS; });
}
function licz(od) {
  cancelAnimationFrame(licznik);
  const s = performance.now();
  const k = n => {
    const p = spokojnie ? 1 : Math.min(1, (n - s) / 450);
    $('#saldo').textContent = Math.round(od + (saldo - od) * p);
    if (p < 1) licznik = requestAnimationFrame(k);
  };
  licznik = requestAnimationFrame(k);
}
const zakrec = o => { obrot += o; moneta.style.setProperty('--obrot', obrot + 'deg'); };
$('#kasa').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const od = +$('#saldo').textContent, kw = +b.dataset.kwota;
  saldo += kw; zakrec(kw > 0 ? 360 : -360); licz(od); kasa();
});
moneta.addEventListener('click', () => zakrec(720));
kasa(true);

/* ===== ranking (dane przykładowe, podmień na odpowiedź z API) ===== */
const RANKING = [
  ['Ola', 'Gdańsk', 64, 8], ['Kuba', 'Warszawa', 59, 2], ['Zuza', 'Wrocław', 57, 4], ['Bartek', 'Kraków', 51, 5], ['Maja', 'Gdańsk', 48, 3],
  ['Igor', 'Warszawa', 45, 6], ['Lena', 'Kraków', 43, 1], ['Tymek', 'Wrocław', 40, 7], ['Hania', 'Warszawa', 38, 8], ['Olek', 'Gdańsk', 36, 2],
  ['Pola', 'Wrocław', 33, 3], ['Staś', 'Kraków', 31, 6], ['Nina', 'Gdańsk', 29, 4], ['Janek', 'Warszawa', 27, 5], ['Iga', 'Kraków', 24, 8],
  ['Adam', 'Wrocław', 22, 1], ['Kaja', 'Gdańsk', 19, 7], ['Filip', 'Warszawa', 18, 3], ['Ela', 'Wrocław', 16, 5], ['Szymon', 'Kraków', 14, 2]
];
const MIASTA = ['Polska', 'Gdańsk', 'Warszawa', 'Wrocław', 'Kraków'];
/* kolejność wież od lewej: 4, 2, 1, 3, 5. Elementy powstają raz, potem zmienia się tylko ich treść i wysokość. */
const wieze = $('#wieze');
wieze.innerHTML = [0, 1, 2, 3, 4].map(i => `<li class="wieza p${i + 1}" style="order:${[3, 2, 4, 1, 5][i]}"><img alt="" width="220" height="220"><div class="blok"><span class="sr">Miejsce ${i + 1}:</span><span class="imie"></span><b></b><span class="sr">spotkań</span></div></li>`).join('');
let zmiana = 0;
function ranking(miasto, odRazu) {
  $$('#miasta button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === miasto));
  const l = RANKING.filter(r => miasto === MIASTA[0] || r[1] === miasto).slice(0, 5);
  const wstaw = () => {
    $$('.wieza', wieze).forEach((w, i) => {
      const [n, , s, a] = l[i];
      $('img', w).src = av(a); $('.imie', w).textContent = n; $('b', w).textContent = s;
      w.style.setProperty('--h', [61, 53, 47, 41, 36][i]);
      w.style.transitionDelay = odRazu ? '0s' : i * .05 + 's';
    });
    wieze.classList.remove('zmiana');
  };
  clearTimeout(zmiana);
  if (odRazu || spokojnie) return wstaw();
  $$('.wieza', wieze).forEach(w => { w.style.transitionDelay = '0s'; });
  wieze.classList.add('zmiana');
  zmiana = setTimeout(wstaw, 320);
}
$('#miasta').innerHTML = MIASTA.map(m => `<button data-m="${m}">${m}</button>`).join('');
$('#miasta').addEventListener('click', e => { const m = e.target.dataset.m; if (m) ranking(m); });
ranking(MIASTA[0], true);

/* ===== trasa: jedna linia prowadzi przez całą stronę ===== */
const tresc = $('#tresc'), trasa = $('#trasa'), slad = $('.trasa-slad'), glowa = $('.glowa');
let punkty = [], dlugosc = 0, szer = 0, wysokosc = 1;
function rysujTrase() {
  const T = tresc.getBoundingClientRect(), W = T.width, H = T.height, duzy = innerWidth >= 960;
  const y = (id, p) => { const r = $('#' + id).getBoundingClientRect(); return r.top - T.top + r.height * p; };
  const cel = (s, py = .5) => { const r = $(s).getBoundingClientRect(); return [r.left - T.left + r.width / 2, r.top - T.top + r.height * py]; };
  const bok = W * (duzy ? .965 : .972), lewy = W * (duzy ? .475 : .028);
  const mapa = cel('#scena'), tel = cel('#demo-panel'), mon = cel('#moneta'), wieza = [cel('.wieza.p1')[0], y('ranking', duzy ? .36 : .46)], koniec = cel('.pobierz-malpka', .45);
  const P = [[W * .5, y('start', .93)], [bok, y('czym-jest', .13)], cel('.t-srodek', .5), [duzy ? lewy : bok, y('zasieg', .1)], mapa, [bok, y('zasieg', .9)], [bok, y('jak-to-dziala', .14)],
    tel, [bok, y('malpeczki', .08)], mon, [lewy, y('malpeczki', .8)], [bok, y('ranking', .06)], ...(duzy ? [] : [[bok, y('ranking', .29)]]), wieza, [duzy ? lewy : bok, y('pobierz', .02)], [duzy ? lewy : bok, y('pobierz', .3)], koniec].filter((p, i, a) => !i || p[1] > a[i - 1][1] + 20);
  const d = P.map(([x, yy], i) => { if (!i) return `M${x} ${yy}`; const [a, b] = P[i - 1], m = (b + yy) / 2; return `C${a} ${m} ${x} ${m} ${x} ${yy}`; }).join('');
  $$('svg', trasa).forEach(s => { s.setAttribute('width', W); s.setAttribute('height', H); s.style.width = W + 'px'; s.style.height = H + 'px'; });
  $$('path', trasa).forEach(p => p.setAttribute('d', d));
  const p = $('path', trasa); dlugosc = p.getTotalLength();
  punkty = Array.from({ length: 401 }, (_, i) => p.getPointAtLength(dlugosc * i / 400));
  wysokosc = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  terazY = celTrasy();
  cancelAnimationFrame(ruchTrasy);
  idzTrasa();
}
const sladSvg = $('svg', slad);
let terazY = 0, ruchTrasy = 0;
const celTrasy = () => scrollY + innerHeight * (.5 + .3 * Math.min(1, scrollY / wysokosc));
function ustawTrase() {
  /* linia zawsze biegnie w dół, więc wystarczy odsłonić ją do wysokości małpki */
  let a = 0, b = punkty.length - 1;
  while (b - a > 1) { const m = (a + b) >> 1; if (punkty[m].y < terazY) a = m; else b = m; }
  const p = punkty[a], q = punkty[b], t = Math.min(1, Math.max(0, (terazY - p.y) / (q.y - p.y || 1)));
  const x = p.x + (q.x - p.x) * t, y = p.y + (q.y - p.y) * t;
  /* okno jedzie w dół, a rysunek w środku tyle samo w górę: karta graficzna tylko przesuwa gotowe warstwy */
  slad.style.transform = `translate3d(0,${y - rysujTrase.h}px,0)`;
  sladSvg.style.transform = `translate3d(0,${rysujTrase.h - y}px,0)`;
  glowa.style.translate = `${x}px ${y}px`;
}
function idzTrasa() {
  ruchTrasy = 0;
  if (!punkty.length) return;
  const roznica = celTrasy() - terazY;
  terazY += spokojnie || Math.abs(roznica) < .5 || Math.abs(roznica) > innerHeight * 1.5 ? roznica : roznica * .22;
  ustawTrase();
  glowa.style.opacity = scrollY > 40 ? 1 : 0;
  if (terazY !== celTrasy()) ruchTrasy = requestAnimationFrame(idzTrasa);
}
addEventListener('scroll', () => { ruchTrasy = ruchTrasy || requestAnimationFrame(idzTrasa); }, { passive: true });
new ResizeObserver(() => { if (tresc.offsetWidth !== szer || tresc.offsetHeight !== rysujTrase.h) { szer = tresc.offsetWidth; rysujTrase.h = tresc.offsetHeight; rysujTrase(); } }).observe(tresc);
