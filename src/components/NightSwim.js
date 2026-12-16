"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
const filmTimes = new Map(),
  memory = new Map();
export default function NightSwim() {
  const pathname = usePathname();
  useEffect(() => mountPage(pathname), [pathname]);
  return null;
}
function mountPage(pathname) {
  const $ = (s, r = document) => r.querySelector(s),
    all = (s, r = document) => [...r.querySelectorAll(s)],
    byId = id => document.getElementById(id);
  const app = $('main'),
    nav = byId('top'),
    dialog = $('dialog'),
    reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!app) return;
  const current = app.dataset.page;
  const controller = new AbortController(),
    signal = controller.signal;
  let updateStage = () => {},
    stopDive = () => {};
  let observer,
    focusPlate,
    lastFocus,
    marker,
    expanded,
    scrollFrame = 0,
    scene = [],
    places = [],
    selected = -1,
    forced,
    explicit = false;
  const clamp = x => Math.min(1, Math.max(0, x));
  const anim = (el, frames, d = 550) => {
    if (el && !reduced.matches && el.animate) el.animate(frames, {
      duration: d,
      easing: 'cubic-bezier(.18,.72,.26,1)'
    });
  };
  const clock = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');
  function time(plate) {
    const v = $('video', plate),
      t = v.currentTime || 0,
      d = v.duration || 1;
    const scrub = $('.seek', plate),
      f = clamp(t / d);
    scrub.value = 1000 * f;
    scrub.style.setProperty('--progress', f * 100 + '%');
    scrub.setAttribute('aria-valuetext', clock(t) + ' of ' + clock(d));
    $('output', plate).textContent = clock(t);
    const points = all('[data-sec]', plate);
    if (points.length) {
      let idx = 0;
      points.forEach((b, i) => {
        if (t >= +b.dataset.sec) idx = i;
      });
      if (plate.dataset.phase !== String(idx)) {
        plate.dataset.phase = idx;
        points.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
        const note = $('.cue', plate);
        note.textContent = points[idx].dataset.note;
        anim(note, [{
          opacity: .3,
          transform: 'translateY(4px)'
        }, {
          opacity: 1,
          transform: 'none'
        }], 230);
      }
    }
    const slave = all('video', plate)[1];
    if (slave && slave.readyState >= 1 && Math.abs(slave.currentTime - t) > .07) slave.currentTime = t;
  }
  function icon(plate) {
    const paused = $('video', plate).paused,
      b = $('.play', plate);
    b.textContent = paused ? '▶' : 'Ⅱ';
    b.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + ' recording');
    b.title = b.getAttribute('aria-label');
  }
  function stop(plate) {
    if (!plate) return;
    for (const v of all('video', plate)) v.pause();
  }
  function start(plate, manual = false) {
    if (!plate || !$('video', plate)) return;
    if (manual) {
      forced = plate;
      plate.dataset.hold = '';
      explicit = true;
    }
    if (document.hidden || !manual && (plate.dataset.hold || reduced.matches && !explicit)) return;
    if (focusPlate !== plate) {
      stop(focusPlate);
      focusPlate = plate;
    }
    const videos = all('video', plate);
    for (const v of videos) {
      if (v.paused) {
        v.muted = true;
        v.play().catch(e => {
          if (e.name === 'NotAllowedError') {
            plate.dataset.hold = 'yes';
            stop(plate);
            icon(plate);
          }
        });
      }
    }
  }
  function toggle(plate) {
    const v = $('video', plate);
    if (v.paused) start(plate, true);else {
      plate.dataset.hold = 'yes';
      stop(plate);
    }
  }
  function seek(plate, t) {
    for (const v of all('video', plate)) {
      if (v.readyState >= 1) v.currentTime = t;else v.addEventListener('loadedmetadata', () => v.currentTime = t, {
        once: true
      });
    }
    time(plate);
  }
  function splitAt(plate, x) {
    forced = plate;
    if (!plate.dataset.hold && !reduced.matches) start(plate, true);
    plate.style.setProperty('--split', x + '%');
    $('.wipe', plate).value = x;
    all('[data-split]', plate).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.split === +x)));
  }
  function initMedia() {
    scene = all('.plate', app).filter(el => $('video', el));
    for (const el of scene) {
      const v = $('video', el);
      for (const vid of all('video', el)) {
        const key = vid.getAttribute("src");
        vid.muted = true;
        if (key.endsWith('/model-systems/hero.mp4')) vid.playbackRate = .5;
        vid.onloadedmetadata = () => {
          if (filmTimes.has(key)) vid.currentTime = filmTimes.get(key);
          time(el);
        };
        if (vid.readyState >= 1) vid.onloadedmetadata();
      }
      v.ontimeupdate = v.onseeked = () => time(el);
      v.onplay = v.onpause = () => icon(el);
      $('.play', el).onclick = () => toggle(el);
      $('.expand', el).onclick = () => openViewer(el);
      if (!el.classList.contains('comparison')) v.onclick = () => toggle(el);
      $('.seek', el).oninput = e => {
        seek(el, v.duration * +e.target.value / 1000 || 0);
        forced = el;
      };
      all('[data-sec]', el).forEach(b => b.onclick = () => {
        seek(el, +b.dataset.sec + .02);
        start(el, true);
      });
      if ($('.wipe', el)) {
        $('.wipe', el).oninput = e => splitAt(el, e.target.value);
        all('[data-split]', el).forEach(b => b.onclick = () => splitAt(el, +b.dataset.split));
      }
    }
    all('.zoom', app).forEach(b => b.onclick = () => {
      if (dialog.open) b.classList.toggle('full');else openViewer(b.closest('.plate'));
    });
  }
  function openViewer(el) {
    if (dialog.open) {
      dialog.close();
      return;
    }
    expanded = el;
    lastFocus = document.activeElement;
    marker = document.createComment('figure');
    const v = $('video', el),
      playing = v && !v.paused;
    el.before(marker);
    dialog.append(el);
    dialog.showModal();
    document.documentElement.classList.add('lock');
    if (focusPlate !== el) stop(focusPlate);
    if (playing) start(el, true);
    schedule();
  }
  function restore() {
    if (!expanded) return;
    const el = expanded;
    $('.zoom', el)?.classList.remove('full');
    marker.replaceWith(el);
    expanded = null;
    document.documentElement.classList.remove('lock');
    lastFocus?.focus({
      preventScroll: true
    });
    schedule();
  }
  dialog.onclose = restore;
  byId('close').onclick = () => dialog.close();
  function init() {
    initMedia();
    const years = all('[data-year]', app);
    function year(val) {
      years.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.year === val)));
      all('.records .paper', app).forEach(el => {
        el.hidden = val !== 'All' && !$('.ey', el).textContent.includes(val);
      });
      memory.set('year', val);
      schedule();
    }
    if (years.length) {
      year(memory.get('year') || 'All');
      years.forEach(b => b.onclick = () => year(b.dataset.year));
    }
    places = all('[data-place]', app);
    selected = -1;
    all('[data-stop]', app).forEach((b, i) => b.onclick = () => places[i].scrollIntoView({
      block: 'start',
      behavior: reduced.matches ? 'instant' : 'smooth'
    }));
    const pins = all('[data-pin]', app).map(pin => ({
      pin,
      x: Number(pin.dataset.longitudePercent),
      y: Number(pin.dataset.latitudePercent)
    }));
    function locate() {
      for (const {
        pin,
        x,
        y
      } of pins) {
        pin.style.left = x * 1.68 - 9 + '%';
        pin.style.top = 'calc(' + y * .84 * $('.map', app).clientWidth / 100 + 'px - 10%)';
      }
    }
    locate();
    window.addEventListener('resize', locate, {
      signal
    });
    if (!reduced.matches && window.IntersectionObserver) {
      observer = new IntersectionObserver(entries => entries.forEach(({
        target,
        isIntersecting
      }) => {
        if (isIntersecting) {
          target.classList.add('in');
          observer.unobserve(target);
        }
      }), {
        rootMargin: '0px 0px 30px'
      });
      all('.band:not(:first-child)>.wrap,.clipping,.records .paper,.timeline article', app).forEach(el => {
        if (!$('iframe', el) && el.getBoundingClientRect().top > innerHeight * .9 && !$('.timeline', el)) {
          el.classList.add('reveal');
          observer.observe(el);
        }
      });
    }
  }
  function layout() {
    scrollFrame = 0;
    updateStage();
    const total = document.documentElement.scrollHeight - innerHeight;
    byId('progress').style.transform = 'scaleX(' + (total > 0 ? clamp(scrollY / total) : 0) + ')';
    if (places.length) {
      let i = 0;
      places.forEach((a, j) => {
        if (a.getBoundingClientRect().top < innerHeight * .45) i = j;
      });
      if (i !== selected) {
        selected = i;
        all('[data-pin],[data-stop]', app).forEach(b => {
          let yes = +(b.dataset.pin || b.dataset.stop) === i;
          b.classList.toggle('here', yes);
          if (b.dataset.stop) b.setAttribute('aria-pressed', String(yes));
        });
      }
    }
    if (document.hidden) {
      stop(focusPlate);
      return;
    }
    let pick = null,
      best = 0;
    if (expanded) {
      if ($('video', expanded)) pick = expanded;
    } else if (current === 'home' && document.body.dataset.path && $('.stage', app)?.getBoundingClientRect().bottom > nav.offsetHeight && $('.stage', app).getBoundingClientRect().top < innerHeight) {
      pick = $('.submerged .plate.brain', app);
    } else for (const plate of scene) {
      if (plate.closest('[inert]') && !(document.body.dataset.path && plate.closest('.submerged'))) continue;
      const v = $('video', plate),
        rect = v.getBoundingClientRect(),
        h = rect.height;
      if (!h || rect.bottom <= 0 || rect.top >= innerHeight) continue;
      const coverage = (Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top)) / Math.min(innerHeight, h);
      if (coverage < .17) continue;
      const score = (plate === forced ? 10 : plate.classList.contains('comparison') ? 1.12 : 1) * coverage - .18 * Math.abs((rect.top + h / 2) / innerHeight - .5);
      if (score > best) {
        best = score;
        pick = plate;
      }
    }
    if (forced && forced !== pick) {
      forced = null;
      explicit = false;
    }
    if (focusPlate !== pick) {
      stop(focusPlate);
      focusPlate = pick;
    }
    if (pick) start(pick);
  }
  function schedule() {
    if (!signal.aborted && !scrollFrame) scrollFrame = requestAnimationFrame(layout);
  }
  function closeMenu() {
    nav.classList.remove('open');
    byId('toggle').setAttribute('aria-expanded', 'false');
    byId('toggle').textContent = 'Menu +';
  }
  byId('toggle').onclick = () => {
    if (nav.classList.contains('open')) closeMenu();else {
      nav.classList.add('open');
      byId('toggle').setAttribute('aria-expanded', 'true');
      byId('toggle').textContent = 'Close ×';
    }
  };
  if (current === 'home') {
    const stage = $('.stage'),
      surface = $('.surface'),
      ocean = $('.submerged'),
      region = $('.dive');
    stopDive = larvalSchool($('#shoal'));
    const short = () => innerHeight <= 570;
    const pos = () => short() ? surface.offsetHeight : Math.max(1, region.offsetHeight - stage.offsetHeight);
    updateStage = () => {
      nav.classList.toggle('pastDive', region.getBoundingClientRect().bottom <= nav.offsetHeight + 1);
      if (short()) {
        if (surface.advance) surface.advance(0);
        surface.inert = false;
        ocean.inert = false;
        nav.classList.toggle('night', scrollY >= surface.offsetHeight);
        return;
      }
      if (document.body.dataset.path && surface.advance) {
        const travel = clamp(scrollY / pos());
        surface.advance(reduced.matches ? +(travel >= .5) : travel);
        return;
      }
    };
  }
  const top = () => window.scrollTo({
    top: 0,
    behavior: reduced.matches ? 'instant' : 'smooth'
  });
  byId('up').onclick = top;
  all('nav a').forEach(el => {
    if (el.pathname === '/' + pathname.split('/')[1]) el.setAttribute('aria-current', 'page');else el.removeAttribute('aria-current');
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return;
    closeMenu();
    if (a.pathname === pathname && !a.hash) {
      e.preventDefault();
      top();
    }
  }, {
    capture: true,
    signal
  });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  }, {
    signal
  });
  window.addEventListener('scroll', schedule, {
    passive: true,
    signal
  });
  window.addEventListener('resize', schedule, {
    signal
  });
  document.addEventListener('visibilitychange', schedule, {
    signal
  });
  reduced.addEventListener('change', () => {
    explicit = false;
    stop(focusPlate);
    schedule();
  }, {
    signal
  });
  init();
  schedule();
  document.fonts.ready.then(() => {
    if (!signal.aborted) schedule();
  });
  return () => {
    controller.abort();
    observer?.disconnect();
    stopDive();
    closeMenu();
    nav.classList.remove('pastDive', 'night');
    dialog.onclose = null;
    if (dialog.open) dialog.close();
    if (expanded) restore();
    cancelAnimationFrame(scrollFrame);
    for (const el of scene) {
      for (const v of all('video', el)) {
        if (v.currentTime) filmTimes.set(v.getAttribute('src'), v.currentTime);
        v.onplay = v.onpause = v.onloadedmetadata = v.ontimeupdate = v.onseeked = null;
        v.pause();
      }
    }
  };
  function larvalSchool(canvas) {
    const ctx = canvas.getContext('2d'),
      surface = canvas.closest('.surface'),
      pause = $('#still', surface),
      cue = $('.cueFish', surface),
      examine = $('.examine', surface),
      back = $('.returnFish', surface),
      center = $('.center', surface);
    const {
        sin,
        cos,
        hypot,
        atan2,
        PI,
        min,
        max,
        abs
      } = Math,
      turn = PI * 2,
      lerp = (a, b, t) => a + (b - a) * t;
    let width,
      height,
      dpr,
      mobile,
      school = [],
      pulses = [],
      frameId,
      stamp = 0,
      clock = 0,
      paused = reduced.matches,
      zoom = false,
      loupe = 0,
      hidden = false;
    let cursor = {
        x: -1000,
        y: -1000
      },
      lastScreen = 0;
    const atlas = false,
      diveMovie = $('.submerged video'),
      stage = surface.parentElement;
    const movie = diveMovie,
      still = new Image();
    still.onload = () => {
      dirty = true;
    };
    still.src = movie.poster;
    const toggles = all('[data-scale]', examine),
      seekBar = $('input', examine),
      flip = $('.playTrace', examine),
      elapsed = $('output', examine),
      pane = $('.viewPane', examine);
    let travel = 0,
      flight = 0,
      portal = 0,
      full = false,
      prePause = false,
      frameBox,
      cinematic = 0;
    const ramp = (a, b, x) => fade(clamp((x - a) / (b - a)));
    const depth = $('.submerged', stage),
      line = $('.waterline', surface),
      plate = diveMovie.closest('.plate'),
      wrap = diveMovie.parentElement;
    const scan = document.createElement('canvas'),
      pen = scan.getContext('2d');
    scan.width = 826;
    scan.height = 512;
    scan.setAttribute('role', 'img');
    scan.setAttribute('aria-label', 'Whole-brain calcium imaging, larval zebrafish');
    let goal = 0,
      dirty = true,
      ready = false,
      playing = false,
      heading,
      arc;
    const limit = () => innerHeight <= 570 ? surface.offsetHeight : max(1, stage.parentElement.offsetHeight - stage.offsetHeight);
    const smooth = x => x * x * x * (x * (x * 6 - 15) + 10);
    const ease = (a, b, x) => smooth(clamp((x - a) / (b - a)));
    const feather = document.createElement('canvas'),
      matte = document.createElement('canvas');
    feather.width = matte.width = 826;
    feather.height = matte.height = 512;
    const blend = feather.getContext('2d'),
      mask = matte.getContext('2d');
    mask.scale(413, 256);
    const falloff = mask.createRadialGradient(1, 1, .735, 1, 1, 1);
    falloff.addColorStop(0, '#000');
    falloff.addColorStop(.52, '#000a');
    falloff.addColorStop(1, '#0000');
    mask.fillStyle = falloff;
    mask.fillRect(0, 0, 2, 2);
    // One decoded stream drives both the in-head projection and the large
    // view. Keep the last decoded frame across a stall, loop or layout pass.
    const output = document.createElement('canvas'),
      outPen = output.getContext('2d', {
        alpha: false
      });
    output.width = 826;
    output.height = 512;
    output.className = 'brainFrames';
    output.setAttribute('aria-hidden', 'true');
    wrap.append(output);
    let frameTime = -1,
      hasImage = false,
      drawnPoster = false,
      retired = false;
    movie.muted = true;
    movie.playsInline = true;
    movie.loop = true;
    movie.preload = 'auto';
    function copyFrame(force = false) {
      if (retired) return;
      if (movie.readyState >= 2 && movie.videoWidth) {
        if (!force && hasImage && frameTime === movie.currentTime) return;
        outPen.drawImage(movie, 0, 0, 826, 512);
        frameTime = movie.currentTime;
        hasImage = true;
        dirty = true;
      } else if (!hasImage && !drawnPoster && still.naturalWidth) {
        outPen.drawImage(still, 0, 0, 826, 512);
        drawnPoster = true;
      } else return;
      output.style.visibility = 'visible';
    }
    function keepFilm() {
      if (retired || document.hidden || expanded || plate.dataset.hold || reduced.matches && !explicit) return;
      const rect = stage.getBoundingClientRect();
      if (rect.bottom > nav.offsetHeight && rect.top < innerHeight && movie.paused) start(plate);
    }
    function resumeMovie() {
      copyFrame(true);
      keepFilm();
    }
    function filmChanged() {
      copyFrame(true);
      reading();
    }
    function visibility() {
      if (!document.hidden) {
        resumeMovie();
        schedule();
      }
    }
    const filmBox = new ResizeObserver(() => {
      measureFrame();
      dirty = true;
    });
    filmBox.observe(wrap);
    for (const name of ['loadeddata', 'seeked', 'playing', 'timeupdate']) movie.addEventListener(name, filmChanged);
    movie.addEventListener('canplay', resumeMovie);
    still.addEventListener('load', filmChanged);
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pageshow', visibility);
    function releaseFilm() {
      retired = true;
      filmBox.disconnect();
      for (const name of ['loadeddata', 'seeked', 'playing', 'timeupdate']) movie.removeEventListener(name, filmChanged);
      movie.removeEventListener('canplay', resumeMovie);
      still.removeEventListener('load', filmChanged);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('pageshow', visibility);
    }
    function setControl() {
      flip.textContent = paused ? '▶' : 'Ⅱ';
      flip.setAttribute('aria-label', paused ? 'Play close-up' : 'Pause close-up');
    }
    function showScale(t) {
      full = t === 'brain';
      examine.classList.toggle('magnified', full);
      pane.hidden = !full;
      toggles.forEach(e => e.setAttribute('aria-pressed', String(t === e.dataset.scale)));
      reading();
    }
    function reading() {
      if (!zoom || !isFinite(movie.duration)) return;
      if (full && (hasImage || drawnPoster)) pen.drawImage(output, 0, 0, 826, 512);
      const f = clamp(movie.currentTime / movie.duration);
      seekBar.value = Math.round(1000 * f);
      seekBar.style.setProperty('--pos', f * 100 + '%');
      elapsed.textContent = movie.currentTime.toFixed(1) + ' / ' + movie.duration.toFixed(1) + ' s';
    }
    function refresh() {
      dirty = true;
      reading();
    }
    function connect() {
      pane.append(scan);
      toggles.forEach(e => e.onclick = () => showScale(e.dataset.scale));
      flip.onclick = () => {
        paused = !paused;
        setControl();
        player();
        btn();
      };
      seekBar.oninput = () => {
        if (!Number.isFinite(movie.duration)) return;
        paused = true;
        setControl();
        btn();
        player();
        movie.currentTime = +seekBar.value * movie.duration / 1000;
        reading();
      };
      movie.addEventListener('seeked', refresh);
      movie.addEventListener('loadeddata', refresh);
      wrap.style.transform = 'rotate(-16deg)';
      surface.style.clipPath = 'none';
      surface.advance = p => {
        goal = p;
        if (!ready || reduced.matches || innerHeight <= 570) {
          applyCamera(p);
          ready = true;
        }
      };
    }
    function applyCamera(p) {
      travel = p;
      flight = ease(.01, .53, p);
      portal = ramp(.31, .765, p);
      const edge = ease(.865, .965, p),
        dusk = ramp(.23, .66, p);
      const alpha = 1 - ramp(.005, .174, p);
      surface.style.opacity = String(1 - edge);
      surface.style.pointerEvents = p > .145 ? 'none' : '';
      surface.style.setProperty('--shift', -ramp(0, .27, p) * 4 + 'vh');
      surface.style.setProperty('--readability', String(alpha));
      surface.style.setProperty('--shoalOpacity', '1');
      surface.style.setProperty('--darkness', dusk);
      stage.style.setProperty('--glow', String(.18 * ramp(.13, .46, p) * (1 - ramp(.48, .82, p))));
      line.style.opacity = String(1 - ramp(0, .125, p));
      center.inert = zoom || p > .155;
      line.inert = p > .125;
      surface.inert = p > .958;
      depth.inert = p <= .958;
      stage.style.setProperty('--subcopy', String(ramp(.855, .99, p)));
      const k = 4 * dusk * (1 - dusk);
      const rgb = (r, g, b) => 'rgb(' + [r, g, b].map(n => Math.round(n)).join(',') + ')';
      const tint = rgb(5 - 5 * k, 7 + 41 * k, 8 + 55 * k);
      surface.style.setProperty('--water', tint);
      nav.style.setProperty('--studioDepth', dusk);
      nav.style.setProperty('--waterTop', rgb(226 - 221 * dusk - 54 * k, 242 - 235 * dusk - 8 * k, 239 - 231 * dusk + 3 * k));
      nav.classList.toggle('night', dusk > .435);
      if (p === 0) {
        heading = undefined;
      }
      dirty = true;
    }
    function measureFrame() {
      const q = diveMovie.getBoundingClientRect(),
        r = surface.getBoundingClientRect();
      const w = min(diveMovie.clientWidth, diveMovie.clientHeight * 826 / 512);
      frameBox = {
        x: q.x + q.width / 2 - r.left,
        y: q.y + q.height / 2 - r.top,
        w: w || width * .6
      };
    }
    function moveThrough(f) {
      if (!frameBox) measureFrame();
      const p = travel,
        last = -16 * PI / 180,
        fx = frameBox.x,
        fy = frameBox.y;
      let src = f.a + PI;
      if (heading === undefined) {
        heading = src;
        arc = heading + atan2(sin(last - heading), cos(last - heading));
      }
      src += turn * Math.round((heading - src) / turn);
      const startX = f.x + cos(src) * f.base * .1375,
        startY = f.y + sin(src) * f.base * .1375;
      const end = frameBox.w / .224;
      let cx, cy, len, angle;
      const s = ramp(.01, .87, p),
        u = ramp(.02, .853, p);
      cx = lerp(startX, fx, u);
      cy = lerp(startY, fy, u) - sin(u * PI) * height * (mobile ? -.035 : .078);
      len = f.base * (end / f.base) ** s;
      angle = lerp(src, arc, ease(0, .793, p));
      f.len = len;
      f.a = angle - PI;
      f.x = cx - len * .1375 * cos(angle);
      f.y = cy - len * .1375 * sin(angle);
    }
    function directOnClick() {
      $('.sink', surface).onclick = () => travelTo(1);
      $('.ascend', stage).onclick = () => travelTo(0);
    }
    function travelTo(end) {
      if (end && !reduced.matches && !plate.dataset.hold) keepFilm();
      halt();
      const from = scrollY,
        y = limit() * end;
      if (innerHeight <= 570 || reduced.matches) {
        window.scrollTo({
          top: y,
          behavior: 'instant'
        });
        return;
      }
      const begin = performance.now(),
        duration = 3900 * max(.31, min(1, abs(y - from) / limit()));
      playing = true;
      function tick(t) {
        const g = clamp((t - begin) / duration);
        window.scrollTo({
          top: lerp(from, y, g * .6 + .4 * fade(g)),
          behavior: 'instant'
        });
        if (g < 1) cinematic = requestAnimationFrame(tick);else playing = false;
      }
      cinematic = requestAnimationFrame(tick);
    }
    function halt() {
      cancelAnimationFrame(cinematic);
      playing = false;
    }
    function player() {
      if (document.hidden) {
        movie.pause();
        return;
      }
      if (hidden) {
        keepFilm();
        return;
      }
      plate.dataset.hold = paused ? 'yes' : '';
      if (paused) movie.pause();else if (movie.paused) start(plate, true);
    }
    function frame(t) {
      frameId = requestAnimationFrame(frame);
      const dt = min(.056, max(0, (t - stamp) / 1000));
      if (document.hidden) return;
      const moving = abs(goal - travel) > .000001;
      if (!moving && !dirty && t - stamp < 15) return;
      stamp = t;
      if (moving) {
        const gap = goal - travel;
        const delta = gap * (1 - Math.exp(-dt / (playing ? .043 : .079)));
        const next = travel + Math.sign(delta) * min(abs(delta), dt * 1.65);
        applyCamera(abs(next - goal) < .00025 ? goal : next);
      }
      const bounds = stage.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < innerHeight) {
        copyFrame();
        if (movie.paused && t - lastScreen > 430) {
          lastScreen = t;
          keepFilm();
        }
      }
      const hide = travel >= .965 || surface.getBoundingClientRect().bottom <= 0;
      if (hide !== hidden) {
        hidden = hide;
        if (!hide) {
          paused = !!plate.dataset.hold || reduced.matches && movie.paused;
          btn();
          player();
        }
      }
      if (hide) {
        dirty = false;
        return;
      }
      if (!dirty && paused && loupe === +zoom) return;
      dirty = false;
      draw(paused && loupe === +zoom ? 0 : dt);
    }
    function fade(o) {
      return o * o * (3 - 2 * o);
    }
    function oval(c, x, y, a, b, col, angle = 0) {
      c.beginPath();
      c.ellipse(x, y, a, b, angle, 0, turn);
      c.fillStyle = col;
      c.fill();
    }
    let contact = -20,
      touch = false,
      livePoint = false;
    const active = () => livePoint && clock - contact < (touch ? 3.9 : 5.8) && !zoom && travel < .08;
    const bound = (x, a, b) => max(a, min(x, b));
    const deltaAngle = (a, b) => atan2(sin(b - a), cos(b - a));
    function respond(e) {
      if (zoom || travel > .08 || e.pointerType === 'touch' && e.type === 'pointermove') return;
      point(e);
      touch = e.pointerType === 'touch';
      livePoint = true;
      contact = clock;
    }
    surface.addEventListener('pointermove', respond, {
      passive: true
    });
    surface.addEventListener('pointerdown', respond, {
      passive: true
    });
    const leave = () => {
      if (!touch) {
        livePoint = false;
        cursor.x = cursor.y = -1000;
      }
    };
    surface.addEventListener('pointerleave', leave);
    // Bout selection adapted from Karpenko et al., eLife 2020, fig. 1 and
    // appendix 1. Heading SDs (radians), F/T transitions and sign memory
    // apply to free exploration. Margins, spacing, startles and playback
    // speed are art direction for the site, not a reconstruction of a trial.
    function swimBouts(f, dt) {
      const i = f.i,
        L = f.base,
        big = i < 2;
      const step = dt * (1 - max(loupe, ramp(0, .154, travel)));
      if (!f.bout) {
        const vertical = big ? !mobile : !mobile && i % 4 > 1,
          side = i % 2;
        const axis = vertical ? side ? PI / 2 : -PI / 2 : side ? PI : 0;
        const theta = cos(f.a - axis) < 0 ? PI + deltaAngle(axis + PI, f.a) : deltaAngle(axis, f.a);
        const across = vertical ? width : height,
          rail = vertical ? side ? .887 : .113 : side ? mobile ? .78 : .818 : .113;
        const half = across * (big ? vertical ? .057 : .055 : mobile ? .068 : .078);
        const lo = vertical ? height * (big ? .12 : .079) : width * (big ? .118 : .074),
          hi = vertical ? height * .819 : width * (big ? .882 : .926);
        f.bout = {
          vertical,
          side,
          axis,
          theta,
          lo,
          hi,
          mid: across * rail,
          half,
          x: f.x - cos(f.a) * L * .198,
          y: f.y - sin(f.a) * L * .198,
          t: 0,
          age: 10,
          v: 0,
          sign: cos(theta) >= 0 ? 1 : -1,
          ready: .05 + i * .478 % 1 * .76,
          nextEscape: 0,
          seen: -1,
          near: false,
          seed: Math.imul(i + 7123, 3571) >>> 0,
          sideBias: i % 3 === 0 ? -1 : 1,
          turning: null,
          from: theta,
          to: theta,
          delta: 0,
          prep: .11,
          run: .3,
          travelled: 0,
          stride: 0,
          beats: 3,
          bend: 0
        };
      }
      const m = f.bout;
      const rand = () => {
        m.seed = Math.imul(1664525, m.seed) + 1013904223 >>> 0;
        return m.seed / 4294967296;
      };
      const normRand = () => Math.sqrt(-2 * Math.log(1 - rand())) * cos(turn * rand());
      m.age += step;
      m.t += step;
      const main = m.vertical ? m.y : m.x,
        side = m.vertical ? m.x : m.y;
      const dx = m.x - cursor.x,
        dy = m.y - cursor.y,
        d = hypot(dx, dy),
        radius = (big ? 186 : 129) * (mobile ? .63 : 1);
      const recent = active() && clock - contact < .155;
      const approach = recent && d < radius && !m.near;
      if (!active() || d > radius * 1.35) m.near = false;
      const wave = f.flash > m.seen && clock - f.flash < .09;
      const startled = (approach || wave) && m.t >= m.nextEscape && m.age > m.prep + m.run * .72;
      if (step > 0 && (startled || m.t >= m.ready)) {
        if (wave) m.seen = f.flash;
        if (approach) m.near = true;
        const span = m.hi - m.lo,
          orientation = m.vertical ? m.side ? 1 : -1 : m.side ? -1 : 1;
        const ahead = orientation * m.sign > 0 ? m.hi - main : main - m.lo;
        const reach = min(span * .245, L * (big ? .41 : .85));
        const away = wave ? f.source + PI : atan2(dy, dx);
        const awayAlong = cos(away - m.axis),
          awaySide = sin(away - m.axis);
        if (!m.reversing && (ahead < reach || startled && m.sign * awayAlong < -.34 && span - ahead > reach)) {
          m.sign *= -1;
          m.reversing = true;
        }
        const biasAxis = m.vertical ? -orientation : orientation;
        const center = m.sign === 1 ? 0 : PI;
        const offset = (side - m.mid) * biasAxis / m.half;
        let social = 0;
        for (const other of school) {
          const n = other.bout;
          if (!n || other === f) continue;
          const sx = m.x - n.x,
            sy = m.y - n.y;
          const close = 1 - clamp(hypot(sx, sy) / (.54 * (L + other.base)));
          social += Math.sign(m.vertical ? sx : sy) * biasAxis * close * .45;
        }
        if (rand() < .19) m.sideBias *= -1;
        m.turning = rand() < (m.turning === null ? .41 : m.turning ? 1 - .8 * .59 : .8 * .41);
        const free = m.turning ? m.sideBias * abs(normRand()) * .60 : normRand() * .10;
        const deviation = m.theta - center;
        const attract = bound(-.49 * offset + social * (1 - clamp(abs(offset))), -.54, .54);
        let desired = m.theta + free;
        if (m.reversing) desired = center + m.sign * (attract * .65 + .1 * normRand());else if (startled) desired = center + m.sign * bound(awaySide * .92 + attract * .6, -.85, .85);else {
          const correction = clamp((abs(offset) - .28) * 1.12 + max(0, abs(deviation) - .32));
          desired = lerp(desired, center + m.sign * attract, correction);
          desired = bound(desired, center - .68, center + .68);
        }
        // Leave space for the next stroke in a wall turn.
        if (!m.reversing && abs(offset) > .63 && sin(desired) * offset > 0) desired = center - m.sign * Math.sign(offset) * .22;
        const maxTurn = startled ? 1.46 + rand() * .36 : m.reversing ? .81 + rand() * .37 : 1.04;
        m.from = m.theta;
        m.delta = bound(desired - m.theta, -maxTurn, maxTurn);
        m.to = m.from + m.delta;
        const size = abs(m.delta),
          bend = clamp(size / 1.16);
        if (abs(m.to - center) < .61) m.reversing = false;
        const reachSide = (m.to === 0 ? 0 : sin(m.to)) * biasAxis,
          reachEnd = cos(m.to) * orientation;
        const room1 = (reachEnd > 0 ? m.hi - main : main - m.lo) / max(.01, abs(reachEnd));
        const room2 = (m.half * (m.reversing ? 1.14 : 1.04) - Math.sign(reachSide) * (side - m.mid)) / max(.01, abs(reachSide));
        const stride = L * (big ? .36 : .71) * (.64 + .67 * rand()) * (startled ? 1.64 : 1) * (1 - .48 * bend);
        m.stride = max(0, min(stride, span * .219, room1 * .88, room2 * (m.reversing ? .61 : .82)));
        m.scare = startled;
        m.age = 0;
        m.travelled = 0;
        // The bend precedes the propulsive counterstroke (Müller et al. 2008).
        // Stretch the short stroke for legibility on 30–60 Hz displays.
        m.prep = (startled ? .114 : .086 + .058 * bend) * (big ? 1.12 : 1);
        m.run = (startled ? .302 : .27 + .091 * rand()) * (big ? 1.08 : 1);
        m.beats = startled ? 3.5 : 2.5 + Math.floor(rand() * 2);
        m.bend = Math.sign(m.delta || m.sideBias) * (.085 + 1.23 * size + .19 * bend);
        m.ready = m.t + m.prep + m.run + (m.reversing ? .17 + .21 * rand() : .34 + .87 * rand());
        if (startled) m.nextEscape = m.t + 1.48;
      }
      const age = m.age,
        u = age / m.prep,
        v = (age - m.prep) / m.run;
      const wind = fade(clamp(u)),
        push = fade(clamp(v * 3.25));
      m.theta = m.from + m.delta * (.79 * wind + .21 * push);
      const a = m.axis + m.theta;
      // Cumulative displacement is continuous at the change from thrust to glide.
      const progress = v < 0 ? 0 : v < 1 ? .75 * v - .75 * sin(v * PI) / PI + .33 * v * v * (1 - v) : 1 - .25 * Math.exp(-4.68 * (v - 1));
      const distance = max(0, progress * m.stride - m.travelled);
      m.travelled = progress * m.stride;
      m.v = step ? distance / step : 0;
      const vec = a + m.delta * (1 - push) * .13;
      m.x += distance * cos(vec);
      m.y += distance * sin(vec);
      const activity = clamp(1 - ramp(.52, 1.14, v)) * ramp(-.21, .06, v);
      f.a = f.natural = a;
      f.len = L;
      f.x = m.x + L * .198 * cos(a);
      f.y = m.y + L * .198 * sin(a);
      f.burst = activity;
      f.turn = m.delta * wind * (1 - push);
      f.phase += step * (1.9 + activity * 18) + dt * loupe * 2;
      if (i === 0 && loupe > 0) {
        const tilt = mobile ? .98 : .31,
          size = min(mobile ? width * 1.16 : width * .785, mobile ? height * .67 : height * 1.36, 1210);
        f.x = lerp(f.x, width * .5 - size * cos(tilt) * .5, loupe);
        f.y = lerp(f.y, height * .50 - size * sin(tilt) * .5, loupe);
        f.a = a + deltaAngle(a, tilt - PI) * loupe;
        f.len = lerp(L, size, loupe);
      }
      if (i === 0 && travel > 0) moveThrough(f);
      f.opacity = i === 0 ? 1 : (.49 + f.z * .48) * (1 - ramp(0, .34, travel)) * (1 - loupe);
      // Integrate local tangent angles along fixed-length links. The tail lags
      // the head, unfolds, then carries a diminishing wave toward the fin.
      const axis = f.a + PI;
      let x = f.x + cos(axis) * f.len * .22,
        y = f.y + sin(axis) * f.len * .22;
      const scale = 1 - max(loupe, flight);
      for (let j = 0; j < 40; j++) {
        f.spine[j] = [x, y];
        const r = j / 39,
          delay = .23 * r;
        const flex = ramp(0, .93, u) * (1 - ramp(-.02 + delay, .37 + delay, v));
        const curl = -m.bend * flex * (1 - Math.exp(-4.3 * r)) * (.67 + .4 * r);
        const phase = v - delay;
        const ripple = ramp(-.04, .12, phase) * (1 - ramp(.51, 1.08, phase));
        const undulation = Math.sign(m.bend || 1) * ripple * sin(turn * m.beats * phase) * (.13 + .69 * r) * r * (m.scare ? 1.28 : 1);
        const ang = axis + scale * (curl + undulation) + .038 * sin(f.phase * .45 + 3.1 * r) * r;
        x += f.len * .02 * cos(ang);
        y += f.len * .02 * sin(ang);
      }
    }
    const head = new Path2D('M0 0 C0 -4.8 3.2 -8.7 8.3 -8.7 C14 -8.7 17.4 -6.9 23 -5.3 L23 5.3 C17.4 6.9 14 8.7 8.3 8.7 C3.2 8.7 0 4.8 0 0Z');
    const c = ctx;

    // Build a graduated optical mask once. The image itself stays sharp.
    const tissue = document.createElement('canvas'),
      tm = tissue.getContext('2d');
    tissue.width = 826;
    tissue.height = 512;
    tm.scale(826 / 22.4, 512 / 13.888);
    tm.translate(-2.55, 6.944);
    for (const [x, y, rx, ry, density] of [[6.5, 0, 4.14, 3.54, .87], [10, 0, 5.25, 4.48, .89], [14.5, 2.4, 5.04, 4.7, .95], [14.5, -2.4, 5.04, 4.7, .95], [17.6, 0, 5.5, 5.4, .84], [20, 0, 4.85, 3.17, .77]]) {
      tm.save();
      tm.translate(x, y);
      tm.scale(rx, ry);
      const g = tm.createRadialGradient(0, 0, .2, 0, 0, 1);
      for (const [p, a] of [[0, 1], [.38, .95], [.71, .56], [.91, .094], [1, 0]]) g.addColorStop(p, 'rgba(255,255,255,' + density * a + ')');
      tm.fillStyle = g;
      tm.fillRect(-1, -1, 2, 2);
      tm.restore();
    }
    // Soften the sensor boundary while preserving the original pixels.
    tm.resetTransform();
    tm.globalCompositeOperation = 'destination-in';
    for (const [dx, dy] of [[826, 0], [0, 512]]) {
      const g = tm.createLinearGradient(0, 0, dx, dy);
      g.addColorStop(0, '#0000');
      g.addColorStop(.095, '#000');
      g.addColorStop(.905, '#000');
      g.addColorStop(1, '#0000');
      tm.fillStyle = g;
      tm.fillRect(0, 0, 826, 512);
    }
    const section = document.createElement('canvas');
    section.width = 826;
    section.height = 512;
    const plane = section.getContext('2d');
    let lastTime = -99,
      lastExpand = -1,
      lastSource = null;
    function inGlass() {
      const src = output;
      if (!hasImage && !drawnPoster) return;
      const mix = ramp(.085, .875, portal);
      if (lastTime !== frameTime || lastExpand !== mix || src !== lastSource) {
        plane.globalCompositeOperation = 'copy';
        plane.globalAlpha = 1;
        plane.drawImage(src, 0, 0, 826, 512);
        if (mix < 1) {
          plane.globalCompositeOperation = 'screen';
          plane.globalAlpha = .155 * (1 - mix);
          plane.fillStyle = '#445983';
          plane.fillRect(0, 0, 826, 512);
          plane.globalAlpha = .34 * (1 - mix);
          plane.drawImage(src, 0, 0, 826, 512);
        }
        plane.globalCompositeOperation = 'destination-in';
        plane.globalAlpha = 1;
        if (!mix) plane.drawImage(tissue, 0, 0);else if (mix === 1) plane.drawImage(matte, 0, 0);else {
          blend.globalAlpha = 1 - mix;
          blend.globalCompositeOperation = 'copy';
          blend.drawImage(tissue, 0, 0);
          blend.globalAlpha = mix;
          blend.globalCompositeOperation = 'lighter';
          blend.drawImage(matte, 0, 0);
          plane.drawImage(feather, 0, 0);
        }
        lastTime = frameTime;
        lastExpand = mix;
        lastSource = src;
      }
      c.save();
      c.globalAlpha = lerp(.964, 1, mix);
      c.drawImage(section, 2.55, -6.944, 22.4, 13.888);
      if (mix < 1) {
        const light = c.createLinearGradient(10, -6, 13, 6);
        light.addColorStop(0, '#e1fcff00');
        light.addColorStop(.23, '#d7f0e318');
        light.addColorStop(.45, '#f8fffb02');
        light.addColorStop(.94, '#9cc8b511');
        light.addColorStop(1, '#fff0');
        c.globalAlpha = (1 - mix) * (1 - ramp(.2, .72, portal));
        c.fillStyle = light;
        c.fill(head);
      }
      c.restore();
    }
    function drawFish(f) {
      if (f.opacity < .01) return;
      const main = f.i === 0,
        large = f.i < 2;
      const s = f.len * .01,
        a = f.a + PI;
      c.save();
      c.globalAlpha = f.opacity * (1 - ramp(.075, .73, portal));
      if (main && portal >= .73) {
        c.translate(f.x, f.y);
        c.rotate(a);
        c.scale(s, s);
        c.globalAlpha = 1;
        inGlass();
        c.restore();
        return;
      }
      const pts = f.spine,
        norm = [];
      for (let j = 0; j <= 39; j++) {
        const v = pts[max(0, j - 1)],
          w = pts[min(j + 1, 39)],
          b = atan2(w[1] - v[1], w[0] - v[0]);
        norm.push([-s * sin(b), s * cos(b)]);
      }
      const pt = (j, k) => [pts[j][0] + norm[j][0] * k, pts[j][1] + norm[j][1] * k];
      const ink = "#f6f7ee",
        wash = "#a5e1d6",
        stock = "#102c35";
      const cosA = cos(a) * s,
        sinA = sin(a) * s;
      const local = (x, y) => [f.x + cosA * x - sinA * y, f.y + sinA * x + cosA * y];
      const sides = [-1, 1];
      c.lineJoin = 'round';
      c.lineCap = 'round';
      function paint(color) {
        c.fillStyle = color;
        c.fill();
      }
      // Keep the membrane smooth as the last few tail points change direction.
      function trace(points) {
        for (let j = 1; j < points.length - 1; j++) {
          const [x, y] = points[j],
            q = points[j + 1];
          c.quadraticCurveTo(x, y, (x + q[0]) * .5, (y + q[1]) * .5);
        }
        c.lineTo(...points[points.length - 1]);
      }
      const radius = j => .28 + 5.22 * (1 - j / 39) ** 1.04;
      const outline = side => Array.from({
        length: 40
      }, (_, j) => pt(j, side * radius(j)));
      // Two leaf-shaped pectoral fins with a small movement on each tail beat.
      for (const side of sides) {
        const wing = sin(f.phase * .45 + side) * 1.25;
        c.beginPath();
        c.moveTo(...local(17.3, side * 5.45));
        c.bezierCurveTo(...local(18.9, side * 8.6), ...local(25.5, side * (12.5 + wing)), ...local(30, side * (12.1 + wing)));
        c.bezierCurveTo(...local(32.4, side * (11.7 + wing)), ...local(30.2, side * (8.1 + wing)), ...local(21.3, side * 4.2));
        c.closePath();
        paint(wash);
      }
      // One perimeter from nose to tail with no seam across the neck.
      c.beginPath();
      c.moveTo(...local(.22, 0));
      c.bezierCurveTo(...local(.22, -5.7), ...local(3.92, -8.7), ...local(8.27, -8.7));
      c.bezierCurveTo(...local(13.45, -8.7), ...local(17.76, -6.27), ...pt(0, -radius(0)));
      trace(outline(-1));
      c.lineTo(...pt(39, radius(39)));
      trace(outline(1).reverse());
      c.bezierCurveTo(...local(17.76, 6.27), ...local(13.45, 8.7), ...local(8.27, 8.7));
      c.bezierCurveTo(...local(3.92, 8.7), ...local(.22, 5.7), ...local(.22, 0));
      c.closePath();
      paint(ink);
      if (large) {
        // A narrow negative-space taper keeps the flex of the tail legible.
        c.beginPath();
        c.moveTo(...pt(1, 0));
        for (const side of sides) {
          const ribbon = Array.from({
            length: 33
          }, (_, i) => pt(i + 1, side * .73 * sin(PI * (i / 32) ** .58)));
          trace(side < 0 ? ribbon : ribbon.reverse());
        }
        c.closePath();
        paint(stock);
      }
      c.translate(f.x, f.y);
      c.rotate(a);
      c.scale(s, s);
      for (const side of sides) {
        c.save();
        c.scale(1, side);
        c.translate(6.87, 5.95);
        c.rotate(.17);
        c.scale(1.255, 1.335);
        oval(c, 0, 0, 4.04, 2.84, '#c6e7dc');
        oval(c, 0, 0, 3.76, 2.58, '#09232b');
        c.restore();
      }
      if (main) {
        c.globalAlpha = 1;
        inGlass();
      }
      c.restore();
    }
    function swarm() {
      const count = mobile ? 8 : 15;
      school = Array.from({
        length: count
      }, (_, i) => {
        const big = i < 2,
          z = .6 + .38 * (.5 + .5 * cos(i * 27.429)),
          u = (i - 2) / (count - 2);
        const len = big ? (mobile ? min(width * .44, height * .303) : min(width * .274, height * .45, 365)) * (i ? .81 : 1) : min(mobile ? width * .244 : width * .107, height * .201, 152) * z;
        const top = i % 2 === 0;
        let x = (.06 + .88 * (i * .38196 % 1)) * width,
          y = height * ((top ? .105 : .798) + .046 * sin(i * 8)),
          a = top ? 0 : PI;
        if (big) {
          x = width * (mobile ? i ? .68 : .33 : i ? .893 : .115);
          y = height * (mobile ? i ? .77 : .121 : i ? .704 : .419);
          a = mobile ? i ? PI + .24 : .11 : i ? -1.6 : 1.28;
        } else if (!mobile && i % 4 > 1) {
          x = width * (top ? .08 : .918);
          y = height * (.13 + .68 * u);
          a = top ? 1.57 : -1.57;
        }
        const f = {
          x,
          y,
          a,
          i,
          z,
          base: len,
          len,
          spine: [],
          phase: i * 4.85,
          turn: 0,
          burst: .23,
          opacity: 1,
          theta: big ? i ? 1.99 : -1.07 : i * 1.67,
          flash: -5
        };
        return f;
      });
      dirty = true;
    }
    function ripple(x, y) {
      pulses.push({
        x,
        y,
        t: clock,
        seen: new Set()
      });
      if (pulses.length > 5) pulses.shift();
    }
    function rings() {
      pulses = pulses.filter(r => clock - r.t < 1.6);
      for (const r of pulses) {
        const radius = (clock - r.t) * max(width, height) * .72;
        for (const f of school) {
          if (r.seen.has(f.i)) continue;
          if (hypot(f.x - r.x, f.y - r.y) < radius) {
            r.seen.add(f.i);
            f.flash = clock;
            f.source = atan2(r.y - f.y, r.x - f.x);
          }
        }
        c.save();
        for (let j = 0; j < 3; j++) {
          if (radius <= j * 11) continue;
          c.beginPath();
          c.arc(r.x, r.y, radius - j * 11, 0, turn);
          c.lineWidth = j === 1 ? 2 : 1;
          c.globalAlpha = (j === 1 ? .7 : .23) * (1 - (clock - r.t) / 1.6);
          c.strokeStyle = j === 1 ? 'white' : document.documentElement.dataset.tone === 'dark' ? '#99eae4' : '#2b6975';
          c.stroke();
        }
        c.restore();
      }
    }
    function paintField() {
      const r = center.getBoundingClientRect(),
        p = surface.getBoundingClientRect();
      const cx = atlas && !mobile ? width * .27 : width / 2,
        cy = r.top - p.top + r.height / 2;
      const rx = mobile ? width * 1.12 : atlas ? width * .365 : max(width * .413, r.width * .52),
        ry = mobile ? r.height * .61 : r.height * .62;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(rx, ry);
      ctx.globalCompositeOperation = 'destination-out';
      if (active()) ctx.globalAlpha = .84;
      const grad = ctx.createRadialGradient(0, 0, .68, 0, 0, 1.08);
      grad.addColorStop(0, 'black');
      grad.addColorStop(.52, '#000d');
      grad.addColorStop(1, '#0000');
      ctx.fillStyle = grad;
      ctx.fillRect(-1.09, -1.09, 2.18, 2.18);
      ctx.restore();
    }
    // Compare whole spines, including tails, and let the more distant animal
    // drop out of focus as it passes behind a foreground larva.
    function separateLayers(dt) {
      for (let i = 2; i < school.length; i++) {
        const f = school[i],
          m = f.bout;
        if (!m) continue;
        let target = 1;
        for (let h = 0; h < i; h++) {
          const g = school[h],
            n = g.bout;
          if (!n || g.opacity < .24) continue;
          const dx = m.x - n.x,
            dy = m.y - n.y;
          if (dx * dx + dy * dy > (g.len + f.len) ** 2) continue;
          let gap = Infinity;
          for (let k = -1; k <= 39; k += 5) {
            const x = k < 0 ? m.x : f.spine[k][0],
              y = k < 0 ? m.y : f.spine[k][1];
            for (let j = -1; j <= 39; j += 5) {
              const sx = x - (j < 0 ? n.x : g.spine[j][0]),
                sy = y - (j < 0 ? n.y : g.spine[j][1]);
              gap = min(gap, sx * sx + sy * sy);
            }
          }
          const d = Math.sqrt(gap) / (f.len + g.len);
          target = min(target, h < 2 ? ramp(.083, .175, d) : .085 + .915 * ramp(.065, .176, d));
        }
        f.layer = f.layer === undefined ? target : lerp(f.layer, target, 1 - Math.exp(-dt * (target < f.layer ? 25 : 6)));
        f.opacity *= min(f.layer, target + .085);
      }
    }
    function draw(dt) {
      if (!width || school.length < 2) return;
      clock += dt;
      ctx.clearRect(0, 0, width, height);
      loupe = reduced.matches ? +zoom : lerp(loupe, +zoom, min(1, dt * 6.3));
      if (abs(loupe - Number(zoom)) < .003) loupe = +zoom;
      rings();
      for (const f of school) swimBouts(f, dt);
      separateLayers(dt);
      for (let i = school.length - 1; i >= 2; i--) drawFish(school[i]);
      if (!zoom && travel < .35) paintField();
      drawFish(school[1]);
      drawFish(school[0]);
      reading();
    }
    let priorHeight = 0,
      priorLimit = 0,
      previousY = 0;
    function trackDive() {
      if (innerHeight === priorHeight) previousY = scrollY;
    }
    addEventListener('scroll', trackDive, {
      passive: true
    });
    function fit() {
      const r = surface.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const newLimit = limit();
      if (priorHeight && priorHeight !== innerHeight && previousY > 0 && previousY <= priorLimit + 2 && !zoom) {
        const fraction = clamp(previousY / priorLimit);
        halt();
        scrollTo({
          top: fraction * newLimit,
          behavior: 'instant'
        });
        goal = innerHeight <= 570 ? 0 : fraction;
        if (innerHeight > 570) applyCamera(goal);
        schedule();
      }
      priorHeight = innerHeight;
      priorLimit = newLimit;
      previousY = scrollY;
      width = r.width;
      height = r.height;
      mobile = width <= 760;
      dpr = min(2, window.devicePixelRatio || 1, Math.sqrt(3276800 / (width * height)));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      school = [];
      pulses = [];
      heading = undefined;
      measureFrame();
      swarm();
      draw(0);
    }
    function btn() {
      pause.textContent = paused ? 'Play motion' : 'Pause motion';
      pause.setAttribute('aria-label', pause.textContent + ' · Animated illustration');
    }
    function inspect(state, focus) {
      halt();
      goal = 0;
      applyCamera(0);
      document.documentElement.classList.toggle("fishClose", state);
      window.scrollTo({
        top: 0,
        behavior: 'instant'
      });
      if (state) {
        livePoint = false;
        prePause = paused;
        showScale('larva');
        setControl();
        reading();
      } else {
        paused = prePause;
        player();
        btn();
      }
      zoom = state;
      surface.classList.toggle('macro', state);
      center.inert = state;
      cue.setAttribute('aria-pressed', String(state));
      examine.hidden = !state;
      if (focus) (state ? back : cue).focus({
        preventScroll: true
      });
      if (paused || reduced.matches) {
        loupe = +state;
        draw(0);
      }
    }
    function point(e) {
      const r = surface.getBoundingClientRect();
      cursor = {
        x: e.clientX - r.left,
        y: e.clientY - r.top
      };
    }
    function over() {
      const f = school[0];
      return f && f.spine.slice(0, 32).some(p => hypot(p[0] - cursor.x, p[1] - cursor.y) < max(18, f.len * .12)) || f && hypot(f.x - cursor.x, f.y - cursor.y) < max(30, f.len * .32);
    }
    canvas.onpointermove = e => {
      if (e.pointerType === 'touch') return;
      point(e);
      canvas.style.cursor = zoom ? 'zoom-out' : over() ? 'zoom-in' : 'default';
    };
    canvas.onclick = e => {
      point(e);
      if (zoom) inspect(false, false);else if (over()) inspect(true, true);else if (!paused) {
        respond(e);
        ripple(cursor.x, cursor.y);
      }
    };
    cue.onclick = () => inspect(true, true);
    pause.onclick = () => {
      paused = !paused;
      btn();
      player();
    };
    back.onclick = () => inspect(false, true);
    const key = e => {
      if (['PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'Home', 'End', ' '].includes(e.key)) halt();
      if (e.key === 'Escape') {
        if (zoom) inspect(false, true);
      }
    };
    const stopZoom = () => {
      if (zoom && scrollY > 0) window.scrollTo({
        top: 0,
        behavior: 'instant'
      });
    };
    stopZoom();
    const preference = () => {
      paused = reduced.matches;
      btn();
      player();
      if (paused) draw(0);
    };
    addEventListener('keydown', key);
    addEventListener('scroll', stopZoom, {
      passive: true
    });
    reduced.addEventListener('change', preference);
    connect();
    const connectFrame = requestAnimationFrame(directOnClick);
    window.addEventListener('wheel', halt, {
      passive: true
    });
    window.addEventListener('touchstart', halt, {
      passive: true
    });
    const ro = new ResizeObserver(fit);
    ro.observe(surface);
    fit();
    btn();
    player();
    frame(0);
    return () => {
      removeEventListener('scroll', trackDive);
      releaseFilm();
      scan.remove();
      output.remove();
      surface.removeEventListener('pointermove', respond);
      surface.removeEventListener('pointerdown', respond);
      surface.removeEventListener('pointerleave', leave);
      halt();
      cancelAnimationFrame(connectFrame);
      window.removeEventListener('wheel', halt);
      window.removeEventListener('touchstart', halt);
      document.documentElement.classList.remove('fishClose');
      ro.disconnect();
      cancelAnimationFrame(frameId);
      removeEventListener('keydown', key);
      removeEventListener('scroll', stopZoom);
      reduced.removeEventListener('change', preference);
      nav.style.removeProperty('--studioDepth');
      nav.style.removeProperty('--waterTop');
      movie.removeEventListener('seeked', refresh);
      movie.removeEventListener('loadeddata', refresh);
      still.onload = null;
    };
  }
}
