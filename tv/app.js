/* ICC Wembley TV display. Staff should only need settings.js, adhkar.js and ../prayerData.js */
{
const $ = id => document.getElementById(id);
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const PRAYERS = [['fajr','Fajr'],['dhuhr','Dhuhr'],['asr','Asr'],['maghrib','Maghrib'],['isha','Isha']];
const DATA = typeof prayerData === 'undefined' ? {} : prayerData;
const query = new URLSearchParams(location.search);
const PREVIEW = query.has('preview');
const COURTYARD = query.has('courtyard'); // posters only: no black screen, no adhkar, no full timetable
const DAY = 86400;

// ---------- Clock ----------
// Always London time. ?at=2027-01-01T12:59:50 pretends it is another time, for checking
const real = () => new Date(new Date().toLocaleString('en-US', {timeZone: 'Europe/London'}));
let shift = query.has('at') ? new Date(query.get('at')) - real() : 0;
const london = () => new Date(+real() + shift);
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const secs = d => d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();

// ---------- Timetable ----------
function entry(d) {
  const m = DATA[MONTHS[d.getMonth()].toLowerCase()];
  if (!m || !m.displayName.includes(d.getFullYear())) return null;
  return m.days.find(x => x.date === String(d.getDate())) || null;
}
// "1:00p / 1:20p", "7:00am" and "2:45p" all become minutes since midnight
const times = s => [...(s || '').matchAll(/(\d+):(\d+)\s*([ap])/gi)]
  .map(t => t[1] % 12 * 60 + +t[2] + (t[3].toLowerCase() === 'p' ? 720 : 0));
const begins = (e, k) => times(e[k])[0];
// If a jamaat time was left out, use the start time rather than leave the screen on
const jamaats = (e, k) => { const j = times(e[k + 'Jamaat']); return j.length ? j : times(e[k]); };
const clock = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')}`;
const isJumuah = (e, d) => d.getDay() === 5 && times(e.dhuhrJamaat).length > 1;

// Every jamaat of yesterday, today and tomorrow, in seconds from midnight today
function allJamaats(now) {
  return [-1, 0, 1].flatMap(n => {
    const d = plus(now, n), e = entry(d);
    return !e ? [] : PRAYERS.flatMap(([k]) => jamaats(e, k).map(m =>
      ({at: m * 60 + n * DAY, day: n, key: k === 'dhuhr' && isJumuah(e, d) ? 'jumuah' : k})));
  }).sort((a, b) => a.at - b.at);
}

// ---------- Which screen should be showing ----------
const black = k => PREVIEW ? 10 : (SETTINGS.blackMinutes[k] ?? 8) * 60;
const SPLIT = PREVIEW ? 15 : SETTINGS.splitMinutes * 60;
const FULL = PREVIEW ? ADHKAR.full.length * 8 : SETTINGS.fullMinutes * 60;

function phase(now) {
  if (COURTYARD) return {name: 'normal'};
  const sec = secs(now), last = allJamaats(now).filter(j => j.at <= sec).pop();
  if (!last) return {name: 'normal'};
  let t = sec - last.at;
  if (t < black(last.key)) return {name: 'black'};
  t -= black(last.key);
  if (t < SPLIT) return {name: 'split'};
  t -= SPLIT;
  if (t < FULL) return {name: 'full', page: Math.floor(t / FULL * ADHKAR.full.length)};
  return {name: 'normal'};
}

// The five prayers on the normal screen. Once a prayer's jamaat has finished it shows tomorrow's times.
// lit is the next prayer: after Isha that is tomorrow's Fajr
function board(now) {
  const today = entry(now), tom = plus(now, 1), tomorrow = entry(tom), sec = secs(now);
  if (!today) return null;
  const done = k => jamaats(today, k).every(m => m * 60 <= sec);
  const rows = PRAYERS.map(([k, name]) => {
    const later = done(k) && !!tomorrow, e = later ? tomorrow : today, jum = k === 'dhuhr' && isJumuah(e, later ? tom : now);
    return {k, later, name: jum ? "Jumu'ah" : name, start: begins(e, k), jamaat: jamaats(e, k)};
  });
  const next = PRAYERS.findIndex(([k]) => !done(k));
  return {rows, lit: next < 0 && tomorrow ? 0 : next};
}

// ---------- Normal screen ----------
function drawNormal(now) {
  const b = board(now), today = entry(now);
  $('date').textContent = now.toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric'}).replace(',', '');
  $('hijri').textContent = today ? today.hijri : '';
  $('missing').hidden = !!b;
  $('rows').hidden = $('heads').hidden = !b;
  if (!b) return;
  $('rows').innerHTML = b.rows.map((p, i) => `<li class="${i === b.lit ? 'on' : ''}">
      <p class="n">${p.name}<small>${p.later ? 'Tomorrow' : ''}</small></p>
      <p class="b"><span>Begins </span>${clock(p.start)}</p>
      <p class="t${p.jamaat.length > 1 ? ' two' : ''}">${p.jamaat.map(clock).join('<br>')}</p></li>`).join('');
}

function drawSeconds(now) {
  const h = now.getHours() * 60 + now.getMinutes(), sec = secs(now);
  $('clock').innerHTML = `${clock(h)}<small>${String(now.getSeconds()).padStart(2, '0')}<b>${h < 720 ? 'AM' : 'PM'}</b></small>`;

  const b = board(now);
  $('next').hidden = !b || b.lit < 0;
  if (b && b.lit >= 0) {
    const {name, start: begin, jamaat, later} = b.rows[b.lit], off = later ? DAY : 0;
    const start = begin * 60 + off, j = jamaat.map(m => m * 60 + off).find(t => t > sec);
    const waiting = start > sec && start < j, left = (waiting ? start : j) - sec, p = n => String(n).padStart(2, '0');
    $('next-l').textContent = `${name} ${waiting ? 'begins' : name === "Jumu'ah" ? 'khutbah' : 'jamaat'} in`;
    $('next-t').textContent = `${left >= 3600 ? Math.floor(left / 3600) + ':' + p(Math.floor(left / 60) % 60) : Math.floor(left / 60)}:${p(left % 60)}`;
  }

  // One line along the bottom: sunrise and Jumu'ah, then any jamaat changes, then notices from settings.js
  const soon = allJamaats(now).some(j => j.at > sec && j.at - sec <= SETTINGS.beforeJamaatMinutes * 60);
  const list = [...(b ? [facts(now, b)] : []), ...changes(now, b), ...SETTINGS.notices.filter(n => !n.day || n.day === now.toLocaleDateString('en-GB', {weekday:'long'})).map(n => n.text)];
  const text = soon ? SETTINGS.beforeJamaat : list[Math.floor(sec / SETTINGS.noticeSeconds) % list.length] || '';
  if ($('foot').textContent !== text) $('foot').textContent = text;
}

// "Sunrise 8:07  ·  Jumu'ah, Fri 8 Jan, 1:00 & 1:20"
function facts(now, b) {
  const today = entry(now), tomorrow = entry(plus(now, 1)), rise = times(today.sunrise)[0];
  const gone = tomorrow && secs(now) >= rise * 60;
  let text = gone ? `Sunrise tomorrow ${clock(times(tomorrow.sunrise)[0])}` : `Sunrise ${clock(rise)}`;
  for (let n = b.rows[1].later ? 2 : 1; n < 9; n++) { // the next Jumu'ah that is not already on the board
    const f = plus(now, n), x = entry(f);
    if (!x || !isJumuah(x, f)) continue;
    text += ` · Jumu'ah ${f.toLocaleDateString('en-GB', {day:'numeric', month:'short'})}, ${jamaats(x, 'dhuhr').map(clock).join(' & ')}`;
    break;
  }
  return text;
}

// "Tomorrow, Isha jamaat is at 7:30". Maghrib moves daily and Jumu'ah has its own times, so not those,
// nor prayers already showing tomorrow's time
function changes(now, b) {
  const a = entry(now), tom = plus(now, 1), t = entry(tom);
  if (!a || !t) return [];
  return PRAYERS.filter(([k], i) => !b.rows[i].later && k !== 'maghrib' && !(k === 'dhuhr' && (isJumuah(a, now) || isJumuah(t, tom))) && jamaats(a, k)[0] !== jamaats(t, k)[0])
    .map(([k, name]) => `Tomorrow, ${name} jamaat is at ${clock(jamaats(t, k)[0])}`);
}

// ---------- Posters ----------
// Load them all at the start, so they are saved on the TV. One that is missing or broken is never shown
const ready = new Set();
const posterUrl = p => '../' + encodeURI(p.file);
for (const p of SETTINGS.posters ?? []) {
  const img = new Image();
  img.onload = () => ready.add(p);
  img.src = posterUrl(p);
}
const LEAD = 10; // seconds of the normal screen before the jamaat in ?preview

function posterNow(now) {
  const iso = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  const day = now.toLocaleDateString('en-GB', {weekday:'long'}), sec = secs(now), all = allJamaats(now);
  const times = SETTINGS.timesMinutes * 60, turn = times + SETTINGS.posterSeconds;
  const list = (SETTINGS.posters ?? []).filter(p => ready.has(p) && (!p.day || p.day === day) && (!p.until || iso <= p.until));
  if (!list.length) return null;
  if (COURTYARD) return list[Math.floor(sec / (PREVIEW ? 5 : SETTINGS.posterSeconds)) % list.length];
  if (PREVIEW) {
    const next = all.find(j => j.at > sec), left = next ? next.at - sec - LEAD : 0;
    const slot = Math.ceil(left / 5); // 5 seconds of prayer times, then 5 of a poster, and so on
    return left > 0 && slot % 2 ? list[list.length - (slot + 1) / 2] ?? null : null;
  }
  // Prayer times only just before a jamaat, and for one full turn after the adhkar
  if (all.some(j => sec > j.at - SETTINGS.posterStopMinutes * 60 && sec < j.at + black(j.key) + SPLIT + FULL + times)) return null;
  return sec % turn < times ? null : list[Math.floor(sec / turn) % list.length];
}

function drawPoster(now) {
  const p = posterNow(now);
  if (p && $('poster-img').getAttribute('src') !== posterUrl(p)) {
    $('poster-img').src = posterUrl(p);
    $('poster-img').animate([{opacity: 0}, {opacity: 1}], 1200);
  }
  const b = p && board(now);
  const html = !b ? '' : b.rows.map((r, i) => `<li class="${i === b.lit ? 'on' : ''}"><p class="n">${r.name}<small>${r.later ? 'Tomorrow' : ''}</small></p>
    <p class="t${r.jamaat.length > 1 ? ' two' : ''}">${r.jamaat.map(clock).join('<br>')}</p><p class="b">Begins ${clock(r.start)}</p></li>`).join('');
  if (p && $('strip').dataset.html !== html) $('strip').innerHTML = $('strip').dataset.html = html;
  $('poster').hidden = !p;
}

// ---------- After the prayer ----------
function drawAdhkar(box, page) {
  box.className = `adhkar${page.columns ? ' cols' : ''}${page.rtl ? ' rtl' : ''}`;
  box.innerHTML = (page.heading ? `<h2 lang="ar" dir="rtl">${page.heading}</h2>` : '') + page.items.map(i => `<div class="dua${i.wide ? ' wide' : ''}">
    <p class="ar" lang="ar" dir="rtl">${i.ar}${i.count ? `<span class="x">×${i.count}</span>` : ''}</p>
    ${i.tr ? `<p class="tr" dir="ltr">${i.tr}</p>` : ''}${i.en ? `<p class="en" dir="ltr">${i.en}</p>` : ''}${i.ref ? `<p class="ref">${i.ref}</p>` : ''}</div>`).join('');
  for (let s = 1.6; s > .4; s -= .03) { // the largest size that fits
    box.style.setProperty('--s', s);
    if (box.scrollHeight <= box.clientHeight && box.scrollWidth <= box.clientWidth) break;
  }
}

function drawTable(now) {
  const e = entry(now), lit = PRAYERS.findIndex(([k]) => jamaats(e, k).some(m => m * 60 > secs(now)));
  const title = ([k, name]) => k === 'dhuhr' && isJumuah(e, now) ? "Jumu'ah" : name;
  if (innerHeight > innerWidth) { // upright TV: one prayer per row
    $('table').innerHTML = '<tr><th>Today</th><th>Begins</th><th>Jamaat</th></tr>' + PRAYERS.map((p, i) => {
      const j = jamaats(e, p[0]);
      return `<tr class="${i === lit ? 'on' : ''}"><th scope="row">${title(p)}</th><td>${clock(begins(e, p[0]))}</td><td class="${j.length > 1 ? 'two' : ''}">${j.map(clock).join(' & ')}</td></tr>`;
    }).join('');
    return;
  }
  const row = (cls, head, tag, cell) => `<tr class="${cls}"><th scope="row">${head}</th>${PRAYERS.map((p, i) => cell(p, i === lit ? 'on' : '')).join('')}</tr>`;
  $('table').innerHTML =
    row('', 'Today', 'th', (p, on) => `<th class="${on}">${title(p)}</th>`) +
    row('', 'Begins', 'td', ([k], on) => `<td class="${on}">${clock(begins(e, k))}</td>`) +
    row('j', 'Jamaat', 'td', ([k], on) => { const j = jamaats(e, k); return `<td class="${on}${j.length > 1 ? ' two' : ''}">${j.map(clock).join('<br>')}</td>`; });
}

// ---------- Run ----------
let shown, minute, second;
function tick() {
  const now = london();
  if (secs(now) === second) return;
  second = secs(now);
  const p = phase(now), id = p.name + (p.page ?? ''), key = `${now.toDateString()} ${now.getHours()}:${now.getMinutes()}`;
  if (id !== shown) {
    for (const s of ['normal', 'split', 'full']) $(s).hidden = s !== p.name;
    if (p.name === 'split') { drawTable(now); drawAdhkar($('split-top'), ADHKAR.split); }
    if (p.name === 'full') {
      drawAdhkar($('full-page'), ADHKAR.full[p.page]);
      $('pages').innerHTML = ADHKAR.full.map((x, i) => `<span class="${i === p.page ? 'now' : ''}">${x.name}</span>`).join('');
    }
  }
  if (p.name === 'normal') {
    if (id !== shown || key !== minute) drawNormal(now);
    drawSeconds(now);
    drawPoster(now);
  } else $('poster').hidden = true;
  shown = id; minute = key;
}

// ?preview runs through the whole sequence quickly, one prayer after another
function jump() {
  const now = london(), next = allJamaats(now).find(j => j.at > secs(now));
  if (!next) return;
  const lead = LEAD + ready.size * 10;
  shift += (next.at - secs(now) - lead) * 1000;
  setTimeout(jump, (lead + black() + SPLIT + FULL + 5) * 1000);
}
if (PREVIEW) { $('preview').hidden = false; if (!COURTYARD) addEventListener('load', jump); }

// ---------- Keeping itself up to date ----------
const FILES = ['./', 'style.css', 'settings.js', 'adhkar.js', 'app.js', '../prayerData.js'];
let loaded;
async function check() {
  try {
    const text = await Promise.all(FILES.map(async f => {
      const r = await fetch(f, {cache: 'no-cache'});
      if (!r.ok) throw 0;
      const t = await r.text();
      if (f.endsWith('.js')) new Function(t); // a typing mistake in a file must not reach the TVs
      return t;
    }));
    const all = text.join('\0');
    loaded ??= all;
    if (all !== loaded) refreshWhenQuiet();
  } catch {} // offline or a broken file: carry on with what we have
}
let waiting;
function refreshWhenQuiet() {
  clearInterval(waiting);
  waiting = setInterval(() => {
    const now = london(), sec = secs(now);
    if (phase(now).name === 'normal' && !allJamaats(now).some(j => j.at > sec && j.at - sec < 120)) location.reload();
  }, 5000);
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (!PREVIEW && !query.has('at')) {
  setTimeout(check, 5000);
  setInterval(check, 10 * 60000);
  setTimeout(() => navigator.serviceWorker?.controller && refreshWhenQuiet(), DAY * 1000); // and a fresh start once a day
}

// Stop Windows from dimming or sleeping while this is on screen
const awake = () => navigator.wakeLock?.request('screen').catch(() => {});
awake();
document.addEventListener('visibilitychange', () => document.hidden || awake());

document.fonts.ready.then(() => { shown = null; second = null; });
addEventListener('resize', () => { shown = null; second = null; });
// Load the Arabic font now so it is ready when the adhkar appear
document.fonts.load("600 10px 'Scheherazade New'", 'ا');
tick();
setInterval(tick, 200);
}
