(() => {
  const frame = document.querySelector('.ink-sequence');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!frame || reduce.matches || !window.IntersectionObserver) return;
  // Keep the static image if an older stylesheet lacks the canvas overlay rules.
  if (getComputedStyle(frame).position !== 'relative') return;
  const image = frame.querySelector('img');
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => clamp(x) ** 2 * (3 - 2 * clamp(x));

  // Pen guides in the original 1254px portrait. The ink itself comes from the PNG.
  function portrait(ctx) {
    const strokes = [
      [530, 72, 350,546, 358,681, 326,660, 287,685, 297,752, 364,740,
        390,850, 455,932, 557,977, 651,979, 785,903, 828,824, 847,705,
        884,714, 916,673, 887,627, 843,649, 850,558],
      [920, 108, 364,600, 314,515, 464,381, 279,480, 532,231, 295,348,
        384,219, 591,134, 333,438, 700,91, 464,384, 796,166, 550,366,
        851,133, 665,350, 949,212, 757,376, 895,355, 836,458, 915,454, 842,582],
      [145, 54, 404,552, 452,498, 548,543],
      [145, 54, 622,538, 728,456, 762,486],
      [96, 49, 462,632, 501,606, 529,610],
      [96, 49, 674,596, 709,578, 736,586],
      [150, 49, 605,618, 557,705, 633,695],
      [340, 61, 493,802, 620,765, 734,728, 699,815, 626,880, 553,904, 507,802],
      [200, 59, 268,1162, 425,1090, 507,975, 495,1053, 431,1134, 541,1070, 602,1178],
      [205, 64, 624,1202, 716,1034, 798,1134, 768,1026, 694,973, 701,1036, 830,1065, 953,1130],
      [95, 55, 957,375, 1007,297],
      [95, 55, 984,412, 1075,367]
    ];
    const anchors = [[353,640],[555,977],[853,649],[700,91],[405,551],[733,727],[425,1090]];
    ctx.scale(ctx.canvas.width / 1254, ctx.canvas.width / 1254);
    ctx.lineCap = ctx.lineJoin = 'round';
    return ms => {
      ctx.clearRect(0, 0, 1254, 1254);
      let elapsed = ms - 220;
      for (const [duration, width, x, y, ...points] of strokes) {
        if (elapsed <= 0) break;
        const end = clamp(elapsed / duration) * points.length / 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        let a = x, b = y;
        for (let i = 0; i < end; i++) {
          const u = points[2*i], v = points[2*i+1], f = clamp(end-i);
          ctx.lineTo(a + f*(u-a), b + f*(v-b));
          a = u;
          b = v;
        }
        ctx.lineWidth = width;
        ctx.stroke();
        elapsed -= duration;
      }
      ctx.globalCompositeOperation = 'source-in';
      ctx.drawImage(image, 0, 0, 1254, 1254);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#b54221';
      ctx.globalAlpha = 1 - smooth((ms-240)/850);
      for (const [x,y] of anchors) {
        ctx.beginPath();
        ctx.arc(x,y,10,0,Math.PI*2);
        ctx.fill();
      }
      ctx.globalAlpha = smooth((ms-3140)/260);
      ctx.drawImage(image, 0, 0, 1254, 1254);
      ctx.globalAlpha = 1;
    };
  }

  function manifold(ctx) {
    const {width:w, height:h} = ctx.canvas;
    ctx.drawImage(image, 0, 0, w, h);
    // Use actual ink locations as destinations so the particles settle on the folds.
    const pixels = ctx.getImageData(0, 0, w, h).data;
    const dots = [];
    for (let i = 0; i < w*h; i += 13) {
      const j = i*4;
      if (pixels[j+3] < 65 || pixels[j+1] > 194) continue;
      dots.push({x:i%w, y:Math.floor(i/w), dx:Math.sin(i)*w*.085,
        dy:Math.cos(i*7)*h*.52, delay:(i%w)/w*.32 + .13*Math.sin(i*3),
        color:pixels[j] > pixels[j+2] ? '#c74b27' : '#163e67'});
    }
    return ms => {
      ctx.clearRect(0,0,w,h);
      const t = ms/3400;
      ctx.globalAlpha = smooth((t-.35)/.65);
      ctx.drawImage(image,0,0,w,h);
      for (const [i,p] of dots.entries()) {
        const f = 1 - smooth((t-p.delay)/.5);
        const seed = i%33 === 0;
        ctx.globalAlpha = (seed ? .94 : .48*smooth((t-p.delay+.06)/.27))*(1-smooth((t-.68)/.32));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x + f*p.dx, p.y + f*p.dy, seed ? 2.6 : 1.25, 0, Math.PI*2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.intersectionRatio >= .35)) return;
    observer.disconnect();
    const canvas = document.createElement('canvas');
    const doodle = frame.classList.contains('profile-doodle');
    canvas.width = doodle ? 720 : 1620;
    canvas.height = doodle ? 720 : 396;
    const ctx = canvas.getContext('2d');
    if (!ctx || reduce.matches) return;
    const draw = doodle ? portrait(ctx) : manifold(ctx);
    const start = performance.now();
    function tick(now) {
      const elapsed = Math.max(0, now-start);
      if (elapsed >= 3400 || reduce.matches) return canvas.remove();
      draw(elapsed);
      requestAnimationFrame(tick);
    }
    tick(start);
    frame.append(canvas);
  }, {threshold: .35});
  image.decode().then(() => observer.observe(frame)).catch(() => observer.disconnect());
})();
