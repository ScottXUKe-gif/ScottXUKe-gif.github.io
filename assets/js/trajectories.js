(() => {
  const intro = document.querySelector('.intro');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!intro || !window.IntersectionObserver) return;

  // Match the image's aspect ratio and share its object-fit crop at every breakpoint.
  const canvas = document.createElement('canvas');
  canvas.className = 'plate';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = 2172;
  canvas.height = 724;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(2, 2);

  const toggle = document.createElement('button');
  toggle.className = 'flow-toggle';
  toggle.type = 'button';
  toggle.innerHTML = '<i class="symbol" aria-hidden="true"></i>';

  // Sample the branching curves by arc length once, not on every animation frame.
  const trunk = 'M495 382 C517 317 540 318 582 297 ';
  const upper = trunk + 'C650 260 609 164 714 145 S839 159 904 89 S1024 60 1110 -15';
  const lower = trunk + 'C670 290 676 231 773 268 S856 333 966 288 S1031 279 1110 250';
  const paths = [
    [upper, 460, 1],
    [lower, 420, 1],
    [trunk + 'C680 250 547 91 666 96 S775 210 949 4', 120, .62],
    [trunk + 'C652 256 602 118 695 130 S843 160 985 43', 100, .58],
    [trunk + 'C655 270 690 167 796 199 S902 207 1025 136', 90, .5],
    [trunk + 'C653 276 674 152 806 190 S934 129 1067 125', 84, .32, true]
  ];
  const dots = [];
  for (const [d, count, spread, orange] of paths) {
    const curve = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    curve.setAttribute('d', d);
    const length = curve.getTotalLength();
    const points = Array.from({length: Math.ceil(length)+1}, (_, i) => curve.getPointAtLength(i));
    for (let i = 0; i < count; i++) {
      const offset = (Math.random() + Math.random() - 1) * spread;
      dots.push({
        points, length, orange, offset,
        start: Math.random() * length,
        speed: 43 + Math.random() * 48,
        radius: (orange ? .8 : .48) + Math.random() ** 3 * 1.15,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function draw(time) {
    ctx.clearRect(0, 0, 1086, 362);
    for (const dot of dots) {
      const s = (dot.start + dot.speed * time) % dot.length;
      const index = Math.floor(s);
      const a = dot.points[index], b = dot.points[index + 1];
      const fraction = (s - index) / Math.min(1, dot.length - index);
      const x = a.x + (b.x - a.x) * fraction;
      const fan = Math.max(0, (x - 835) / 240);
      const width = 14 + fan * 78 + 6 * Math.cos(s * .026 + dot.phase);
      const y = a.y + (b.y - a.y) * fraction + width * dot.offset;
      const fade = Math.min(1, s / 38, (dot.length - s) / 48);
      ctx.globalAlpha = fade * (.86 - .35 * Math.abs(dot.offset));
      ctx.fillStyle = dot.orange ? '#bc3512' : '#082d56';
      ctx.beginPath();
      ctx.arc(x, y, dot.radius, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  let visible = false, paused = false, elapsed = 0, last = 0, request;
  function tick(now) {
    if (now - last >= 1000 / 32) {
      elapsed += Math.min(now - last, 80) / 1000;
      last = now;
      draw(elapsed);
    }
    request = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(request);
    if (motion.matches) {
      canvas.remove();
      toggle.remove();
      return;
    }
    if (!canvas.isConnected) {
      intro.append(canvas, toggle);
      draw(elapsed);
    }
    toggle.classList.toggle('paused', paused);
    toggle.title = paused ? 'Play particle animation' : 'Pause particle animation';
    toggle.setAttribute('aria-label', toggle.title);
    if (visible && !paused && !document.hidden) {
      last = performance.now();
      request = requestAnimationFrame(tick);
    }
  }
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(intro);
})();
