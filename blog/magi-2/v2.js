// Reuse the blog's cached count while GitHub responds.
async function loadStars() {
  const badge = document.querySelector('[data-star-count]');
  if (!badge) return;
  const repo = 'DAGroup-PKU/ResearchBoost-Agent';
  const key = 'researchboost-stars:' + repo;
  const render = count => { badge.textContent = '★ ' + count.toLocaleString('en-US'); };
  try {
    const cached = JSON.parse(localStorage.getItem(key));
    if (Number.isSafeInteger(cached?.count)) render(cached.count);
  } catch {} // Storage is optional.
  try {
    const response = await fetch('https://api.github.com/repos/' + repo, {credentials: 'omit'});
    if (!response.ok) return;
    const {stargazers_count: count} = await response.json();
    if (!Number.isSafeInteger(count)) return;
    render(count);
    localStorage.setItem(key, JSON.stringify({count, at: Date.now()}));
  } catch {} // The repository link works without a live count.
}
loadStars();

// A narrow hover target keeps the article centred, even while the contents are open.
function mountContents() {
  const rail = document.getElementById('reader-nav');
  const handle = rail.querySelector('.toc-handle');
  const menu = rail.querySelector('nav');
  const entries = [...menu.querySelectorAll('a[href^="#"]')];
  const targets = entries.map(a => document.getElementById(a.hash.slice(1)));
  const tickBox = rail.querySelector('.ticks'); while(tickBox.children.length < entries.length) tickBox.append(document.createElement('i')); const marks = [...tickBox.children];
  const progress = rail.querySelector('.progress i');
  let previous = -1;
  let timer;
  const open = () => {
    clearTimeout(timer);
    rail.classList.add('is-open');
    handle.setAttribute('aria-expanded','true');
    menu.inert = false;
    menu.scrollTop=(entries[previous]?.offsetTop || 0)-menu.clientHeight/2;
  };
  const close = () => {
    clearTimeout(timer);
    rail.classList.remove('is-open');
    handle.setAttribute('aria-expanded','false');
    menu.inert = true;
  };
  const hover = matchMedia('(any-hover: hover) and (min-width: 701px)');
  rail.addEventListener('pointerenter', e => {
    if (hover.matches && e.pointerType === 'mouse' && e.clientY > 0) open();
  });
  rail.addEventListener('pointermove', e => {
    if (menu.inert && e.target === rail && hover.matches && e.pointerType === 'mouse') open();
  });
  rail.addEventListener('pointerleave', e => {
    if (hover.matches && e.pointerType === 'mouse') {
      timer = setTimeout(close,130);
    }
  });
  handle.onclick = e => {
    if (!menu.inert && (e.detail === 0 || !hover.matches)) close();
    else {
      open();
      if (!e.detail) entries[Math.max(previous,0)].focus({preventScroll:true});
    }
  };
  menu.querySelector('.close-toc').onclick = () => { close(); handle.focus({preventScroll:true}); };
  document.addEventListener('pointerdown', e => { if (!rail.contains(e.target)) close(); });
  rail.addEventListener('focusout', e => {
    if (!rail.contains(e.relatedTarget) && !rail.matches(':hover')) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.inert) {
      close();
      handle.focus({preventScroll:true});
    }
  });
  entries.forEach(a => a.addEventListener('click', close));
  let scheduled = false;
  function update() {
    scheduled = false;
    const fraction = Math.min(1, Math.max(0, scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight)));
    progress.style.transform = 'scaleX(' + fraction + ')';
    let idx = 0;
    targets.forEach((section,i) => {
      if (section && section.getBoundingClientRect().top <= Math.min(160,innerHeight*.22)) idx=i;
    });
    if (fraction > .998) idx = entries.length - 1;
    if (idx===previous) return;
    entries.forEach((a,i)=>{
      if(i===idx) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
      marks[i].classList.toggle('here', i===idx);
    });
    if (idx>=0 && !menu.inert) {
      const row=entries[idx];
      if (row.offsetTop<menu.scrollTop || row.offsetTop+row.offsetHeight>menu.scrollTop+menu.clientHeight) {
        menu.scrollTop=row.offsetTop-menu.clientHeight/2;
      }
    }
    previous=idx;
  }
  function schedule() {
    if (!scheduled) requestAnimationFrame(update);
    scheduled=true;
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  new ResizeObserver(schedule).observe(document.body);
  update();
}
mountContents();

function mountZoom() {
  const modal = document.getElementById('zoom');
  const body = modal.querySelector('.zoom-body');
  let home;
  for(const button of document.querySelectorAll('.expand-fig')){
    button.addEventListener('click',()=>{
      home=button.closest('details');
      const fig=home.querySelector('figure');
      modal.querySelector('strong').textContent=home.closest('.study').querySelector('h3').innerText;
      home.style.minHeight=home.offsetHeight+'px';
      body.append(fig);
      modal.showModal();
      body.scrollTop=0;
    });
  }
  modal.addEventListener('close',()=>{
    if (!home) return;
    home.append(body.querySelector('figure'));
    home.style.minHeight='';
    home=null;
  });
  modal.querySelector('button').onclick=()=>modal.close();
  modal.addEventListener('click',e=>{
    if(e.target===modal) modal.close();
  });
}
mountZoom();



// Keep BibTeX selectable when the browser blocks clipboard access.
function mountCitation() {
  const button = document.getElementById('rba-copy');
  const code = document.getElementById('rba-citation-text');
  const note = document.getElementById('rba-copy-note');
  let timer;
  button.addEventListener('click', async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(code.textContent);
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) selection.removeAllRanges();
    }
    const en = document.documentElement.lang === 'en';
    note.textContent = copied
      ? (en ? 'Copied' : '已复制')
      : (en ? 'Text selected. Copy manually.' : '已选中，请手动复制');
    clearTimeout(timer);
    timer = setTimeout(() => { note.textContent = ''; }, copied ? 1800 : 4600);
  });
}
mountCitation();

const $ = selector => document.querySelector(selector);
const lang = () => document.documentElement.lang === 'en' ? 'en' : 'zh';
const pair = $('#duet');
const videos = [$('#baseline'), $('#accelerated')];
const seek = $('#seek-pair');
const toggle = $('#toggle');
const errorNote = $('#media-error');
const soundButtons = [...pair.querySelectorAll('[data-sound]')];
const params = new URLSearchParams(location.search);
let playing = false;
let dragging = false;
let track = -1;
let tick;
let generation = 0;

function clock(seconds) {
  return Math.floor(seconds/60) + ':' + String(Math.floor(seconds%60)).padStart(2,'0');
}
function progress(position) {
  seek.value = position;
  seek.style.setProperty('--played', (position / seek.max) * 100 + '%');
  $('#stamp').textContent = clock(position) + ' / ' + clock(+seek.max);
}
function updateToggle() {
  toggle.setAttribute('aria-pressed',playing);
  toggle.setAttribute('aria-label',playing ? '暂停 / Pause' : '播放 / Play');
}
function pausePair() {
  generation++;
  cancelAnimationFrame(tick);
  playing = false;
  videos.forEach(v => v.pause());
  updateToggle();
}
function seekPair(t) {
  for (const v of videos) v.currentTime = t;
  progress(t);
}
function sync() {
  if (!playing || dragging) return;
  const leader = videos[track === 1 ? 1 : 0];
  const other = videos[1 - videos.indexOf(leader)];
  if (videos.some(v => v.ended)) {
    seekPair(0);
    playPair();
    return;
  }
  if (!leader.seeking && !other.seeking && Math.abs(leader.currentTime - other.currentTime) > .055) {
    other.currentTime = leader.currentTime;
  }
  progress(leader.currentTime);
  tick = requestAnimationFrame(sync);
}
function mediaError() {
  pausePair();
  errorNote.textContent = lang() === 'zh' ? '视频加载失败，请重试或切换样片。' : 'Video unavailable. Retry or choose another clip.';
  errorNote.hidden = false;
}
function playPair() {
  if (dragging) return;
  if (videos.some(v => v.ended)) seekPair(0);
  errorNote.hidden = true;
  playing = true;
  updateToggle();
  cancelAnimationFrame(tick);
  const run = ++generation;
  Promise.all(videos.map(v => v.play())).then(() => {
    if (run === generation) sync();
  }).catch(error => {
    if (run !== generation) return;
    if (error.name === 'NotSupportedError') mediaError();
    else pausePair();
  });
}
function setSound(index) {
  track = index;
  videos.forEach((v,i) => {
    v.muted = i !== index;
    soundButtons[i].setAttribute('aria-pressed',i === index);
  });
}
soundButtons.forEach((button,i) => {
  button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M3 9H7L12 5V19L7 15H3Z"/><path class="off" d="M16 10L21 15M21 10L16 15"/><path class="on" d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/></svg>';
  button.onclick = () => setSound(track === i ? -1 : i);
});
toggle.onclick = () => {
  if (playing) goToFrame(Math.floor(videos[track === 1 ? 1 : 0].currentTime * current.fps));
  else playPair();
};
for (const v of videos) {
  v.onclick = () => toggle.click();
  v.onerror = mediaError;
  // Hold the other output on a stall and resume both on a common timestamp.
  v.onwaiting = () => {
    if (!playing || dragging || v.seeking || v.readyState>=3) return;
    generation++;
    cancelAnimationFrame(tick);
    videos.forEach(x => x.pause());
  };
  v.oncanplay = () => {
    if (playing && !dragging && videos.every(x=>x.paused && x.readyState>=3)) {
      playPair();
    }
  };
}
seek.oninput = () => {
  dragging = true;
  generation++;
  videos.forEach(v=>v.pause());
  seekPair(+seek.value);
};
function finishSeek() {
  if (!dragging) return;
  dragging = false;
  if (playing) playPair();
}
seek.onchange = seek.onpointercancel = seek.onblur = finishSeek;
const expand = $('#expand-pair');
function closeExpanded() {
  pair.classList.remove('expanded');
  if (document.fullscreenElement === pair) document.exitFullscreen();
}
expand.onclick = async () => {
  if (document.fullscreenElement === pair || pair.classList.contains('expanded')) return closeExpanded();
  try { await pair.requestFullscreen(); }
  catch { pair.classList.add('expanded'); }
};
document.addEventListener('keydown',e=>{
  if (e.key === 'Escape' && pair.classList.contains('expanded')) closeExpanded();
});
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) pausePair();
}).observe(pair);
document.addEventListener('visibilitychange',()=>{if (document.hidden) pausePair();});
document.addEventListener('play',e=>{
  if (!(e.target instanceof HTMLMediaElement)) return;
  const paired = videos.includes(e.target);
  if (!paired && playing) pausePair();
  for (const media of document.querySelectorAll('audio, video')) {
    if (media !== e.target && !(paired && videos.includes(media)) && !media.paused) media.pause();
  }
},true);

const cases = await fetch('v2-cases.json').then(r => { if (!r.ok) throw new Error('Cannot load cases'); return r.json(); }); const mediaSrc = path => path;
const groups = {
  t2v: ['文生视频', 'Text to video'],
  i2v: ['图生视频', 'Image to video'],
  r2v: ['参考生成', 'Reference to video']
};
let current = cases.find(c => c.id === params.get('case')) || cases[0];
let loaded = '';
const selection = new Map();
const group = () => current.id.split('_')[0];
const list = () => cases.filter(c => c.id.startsWith(group() + '_'));
function goToFrame(frame) {
  pausePair();
  const index = Math.max(0, Math.min(current.frames - 1, frame));
  // Seek inside the frame, avoiding rounding at frame boundaries.
  seekPair((index + .25) / current.fps);
}
for (const button of pair.querySelectorAll('[data-step]')) {
  button.onclick = () => goToFrame(Math.floor(videos[0].currentTime * current.fps) + Number(button.dataset.step));
}
$('#jump-to-frame').onclick = () => {
  goToFrame(Math.round(current.at * current.fps));
  if (pair.getBoundingClientRect().top < 0) pair.scrollIntoView({block:'center'});
};
function poster(path) {
  return path.replace(/\.mp4$/,'.jpg');
}
function loadOutput(c, play) {
  document.querySelector('.clip-scores').hidden=true;
  $('#film-spec').textContent = c.duration + ' s  ·  ' + c.width + ' × ' + c.height + '  ·  ' + c.fps + ' fps  ·  Seed 42';
  $('#focus-note').textContent = c.focus[lang()];
  const point = $('#jump-to-frame');
  point.querySelector('span').textContent = clock(c.at) + '.' + String(Math.round((c.at % 1) * 10));
  point.title = lang() === 'en' ? 'Pause both clips here' : '两版同时暂停在这一帧';
  point.setAttribute('aria-label',point.title + ' ' + c.at + ' s');
  videos.forEach((v,i)=>v.setAttribute('aria-label',c[lang()] + (i ? ' · RBA-MAGI-2' : ' · Native MAGI-2')));
  if (loaded !== c.id) {
    pausePair();
    dragging = false;
    loaded = c.id;
    $('#prompt').open = false;
    $('#prompt p').scrollTop = 0;
    errorNote.hidden = true;
    seek.max = c.duration;
    progress(0);
    pair.style.setProperty('--shape',c.width + ' / ' + c.height);
    pair.classList.toggle('square',c.width === c.height);
    videos.forEach((v,i)=>{
      const src = i ? c.protect : c.dense;
      v.poster = mediaSrc(poster(src));
      v.src = mediaSrc(src);
    });
    setSound(-1);
  }
  if (play) playPair();
}

function button(parent, label, active, onClick) {
  const el = document.createElement('button');
  el.textContent = label;
  el.setAttribute('aria-pressed', active);
  el.onclick = onClick;
  parent.append(el);
  return el;
}
function show(c, play = true) {
  current = c;
  selection.set(group(), c);
  const en = lang() === 'en';
  const items = list();
  const address = new URL(location.href);
  if (c !== cases[0]) address.searchParams.set('case',c.id);
  else address.searchParams.delete('case');
  address.searchParams.delete('mode');
  if (address.searchParams.has('lang')) address.searchParams.set('lang',lang());
  if (play && loaded && address.hash) address.hash = 'showcase';
  
  const title = c[lang()];
  const tabs = $('#groups');
  tabs.replaceChildren();
  for (const [key, labels] of Object.entries(groups)) {
    const first = cases.find(x => x.id.startsWith(key + '_'));
    if (!first) continue;
    const tab = button(tabs,key.toUpperCase(),group() === key,() => show(selection.get(key) || first));
    const span = document.createElement('span');
    span.textContent = labels[+en];
    tab.append(span);
  }
  $('#counter').textContent = [items.indexOf(c)+1,items.length].map(n=>String(n).padStart(2,'0')).join(' / ');
  $('#film-name').textContent = title;
  loadOutput(c, play);
  $('#prompt p').textContent = c.prompt;
  const refs = $('#inputs');
  refs.querySelector("audio")?.pause();
  refs.hidden = !c.refs.length;
  refs.replaceChildren();
  if (c.refs.length) {
    const heading = document.createElement('h4');
    heading.textContent = group() === 'i2v' ? (en ? 'First frame' : '输入首帧') : (en ? 'References' : '参考素材');
    refs.append(heading);
    for (const src of c.refs) {
      if (/\.(mp4|mov)$/i.test(src)) { const v=document.createElement('video'); v.controls=true; v.playsInline=true; v.preload='metadata'; v.src=mediaSrc(src); refs.append(v); } else if (/\.(mp3|wav)$/i.test(src)) {
        const audio = document.createElement('audio');
        audio.controls = true;
        audio.src = mediaSrc(src);
        refs.append(audio);
      } else {
        const a = document.createElement('a');
        a.href = mediaSrc(src);
        a.target = '_blank';
        a.rel = 'noopener';
        const img = new Image();
        img.src = mediaSrc(src);
        img.alt = heading.textContent + ' · ' + title;
        a.append(img);
        refs.append(a);
      }
    }
  }
  const shots = $('#shots');
  shots.replaceChildren();
  for (const item of items) {
    const b = button(shots,'',c === item,()=>show(item));
    const thumbnail = document.createElement('span');
    thumbnail.className = 'thumbnail';
    const duration = document.createElement('span');
    duration.className = 'length';
    duration.textContent = item.seconds + ' s';
    const caption = document.createElement('b');
    caption.textContent = item[lang()];
    const img = new Image();
    img.alt = '';
    img.src = mediaSrc(poster(item.protect));
    thumbnail.append(img,duration);
    b.append(thumbnail,caption);
  }
}
function move(delta) {
  const items = list();
  show(items[(items.indexOf(current)+delta+items.length)%items.length]);
}
$('#prev').onclick = () => move(-1);
$('#next').onclick = () => move(1);

const languageButtons = [...document.querySelectorAll('[data-lang-btn]')];
function updateLanguage() {
  document.title = $('.report-name').textContent + ' — ' + $('.cover h1 .L-' + lang()).textContent;
  for (const b of languageButtons) b.setAttribute('aria-pressed',b.dataset.langBtn === lang());
}
for (const b of languageButtons) {
  b.onclick = () => {
    const selected = b.dataset.langBtn;
    const html = document.documentElement;
    html.lang = selected === 'zh' ? 'zh-CN' : 'en';
    html.className = 'lang-' + selected;
    try { localStorage.setItem('rba-magi2-10s-lang',selected); } catch {}
    updateLanguage();
    show(current,false);
  };
}
updateLanguage();
show(current,!matchMedia('(prefers-reduced-motion: reduce)').matches);


// Keep article links on the current language and reuse the synchronized player.
for (const link of document.querySelectorAll('[data-clip]')) {
  link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const clip = cases.find(c => c.id === link.dataset.clip);
    if (!clip) return;
    e.preventDefault();
    show(clip, false);
    location.hash = 'showcase';
    $('#showcase').scrollIntoView();
  });
}

// The benchmark recordings are already packed side by side in one stream.
function mountClipBench() {
  const root = $('#clip-bench');
  const player = $('#scene-player');
  const scenes = root.querySelectorAll('[data-scene]');
  const variants = root.querySelectorAll('[data-variant]');
  const panels = root.querySelectorAll('[data-scene-panel]');
  function select(button, isScene) {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const position = isScene ? 0 : player.currentTime;
    const replay = !player.paused;
    for (const option of isScene ? scenes : variants) {
      option.setAttribute('aria-pressed', option === button);
    }
    const id = root.querySelector('[data-scene][aria-pressed=true]').dataset.scene;
    const {variant, cfg} = root.querySelector('[data-variant][aria-pressed=true]').dataset;
    for (const panel of panels) {
      panel.hidden = panel.dataset.scenePanel !== id;
      for (const row of panel.querySelectorAll('[data-row]')) {
        row.classList.toggle('current', row.dataset.row === cfg);
      }
    }
    player.src = mediaSrc('pairs/' + id + '_native_vs_' + variant + '.mp4');
    if (position) player.currentTime = position;
    if (replay) player.play().catch(() => {});
  }
  for (const option of scenes) option.onclick = () => select(option, true);
  for (const option of variants) option.onclick = () => select(option, false);
}
mountClipBench();
const articleMedia = new IntersectionObserver(entries => {
  for (const entry of entries) if (!entry.isIntersecting) entry.target.pause();
});
for (const video of document.querySelectorAll('.chapter video')) articleMedia.observe(video);

function mountPipelineTabs() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.f4-tab[data-f4-target]');
    if (!btn) return;
    const scope = btn.closest('figure');
    if (!scope) return;
    const target = btn.getAttribute('data-f4-target');
    for (const tab of scope.querySelectorAll('.f4-tab[data-f4-target]')) {
      tab.setAttribute('aria-selected', tab.getAttribute('data-f4-target') === target ? 'true' : 'false');
    }
    for (const pane of scope.querySelectorAll('.f4-pane[data-f4-pane]')) {
      pane.classList.toggle('is-active', pane.getAttribute('data-f4-pane') === target);
    }
  });
}
mountPipelineTabs();
