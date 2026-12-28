(() => {
  const section = document.querySelector('#collaborations');
  const cities = JSON.parse(section.querySelector('#city-data').textContent);
  const filters = section.querySelectorAll('[data-view]');
  const select = section.querySelector('select');
  const labels = section.querySelector('.cities');
  const image = section.querySelector('.world img');
  const canvas = section.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  // West and north bounds, then longitude and latitude spans of each Natural Earth crop.
  const globalMap = ['land.png', 'label', -172, 86, 352, 146];
  const regions = {
    all: globalMap,
    paper: globalMap,
    dgtex: ['land-us.png', 'us', -134, 50, 74, 26],
    rewire: ['land-atlantic.png', 'atlantic', -86, 61, 108, 31]
  };
  let view, points;

  function setView(next) {
    view = next;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    const [file, key, west, north, width, height] = regions[view];
    image.src = new URL(file, image.src);
    const visible = cities.filter(c => view === 'all' || c[view]);
    const preferred = visible.find(c => c.selected || (view === 'dgtex' && c.city === 'Philadelphia') ||
      (view === 'rewire' && c.city === 'Utrecht'));
    labels.replaceChildren();
    points = visible.map(place => {
      const [lon, lat] = place.coordinates;
      const x = (lon - west) / width * canvas.width;
      const y = (north - lat) / height * canvas.height;
      const label = place[key];
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = place.city;
      button.className = label ? 'named' : 'pin';
      button.style.setProperty('--pin-x', 100*x/canvas.width + '%');
      button.style.setProperty('--pin-y', 100*y/canvas.height + '%');
      if (label) {
        button.style.left = label[0] + '%';
        button.style.top = label[1] + '%';
      }
      button.title = place.city;
      button.addEventListener('click', () => choose(place.city));
      labels.append(button);
      return {x, y, button, place};
    });
    select.replaceChildren(...visible.sort((a,b) => a.city.localeCompare(b.city))
      .map(c => new Option(c.city,c.city)));
    choose(preferred.city);
  }

  function choose(city) {
    select.value = city;
    points.forEach(({button,place}) => button.setAttribute('aria-pressed', String(place.city === city)));
    section.querySelectorAll('[data-city]').forEach(panel => {
      panel.hidden = panel.dataset.city !== city;
      panel.querySelectorAll('[data-group]').forEach(row => {
        row.hidden = view !== 'all' && row.dataset.group !== view;
      });
    });
    draw();
  }

  function draw() {
    const rect = canvas.getBoundingClientRect();
    const scale = canvas.width / rect.width;
    const ink = getComputedStyle(labels).color;
    const active = points.find(p => p.place.city === select.value);
    const accent = getComputedStyle(active.button).color;
    const origin = points.find(p => p.place.city === 'New Haven');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of points) {
      if (p === origin || (p !== active && (!p.place.paper || view === 'dgtex' || view === 'rewire'))) continue;
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      const bend = Math.min(210, Math.abs(p.x-origin.x)*.32);
      ctx.quadraticCurveTo((p.x+origin.x)/2, Math.min(p.y,origin.y)-bend, p.x,p.y);
      ctx.strokeStyle = p === active ? accent : ink;
      ctx.globalAlpha = p === active ? .95 : .38;
      ctx.lineWidth = Math.min(scale,4) * (p === active ? 1.6 : 1);
      ctx.stroke();
    }
    // Paint the selected city last so nearby institutions cannot cover it.
    for (const p of [...points.filter(p => p !== active), active]) {
      const {x,y,button} = p;
      if (button.classList.contains('named') && getComputedStyle(button).fontSize !== '0px') {
        const label = button.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(x,y);
        ctx.lineTo((label.left+label.width/2-rect.left)*scale,(label.top+label.height/2-rect.top)*scale);
        ctx.strokeStyle = ink;
        ctx.globalAlpha = .55;
        ctx.lineWidth = scale;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x,y,Math.min(scale,4)*(p === active ? 5 : view === 'all' && !p.place.paper ? 2.3 : 3.5),0,Math.PI*2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = p === active ? accent : ink;
      ctx.fill();
    }
  }
  filters.forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  select.addEventListener('change', () => choose(select.value));
  setView('all');
  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement, {attributes:true, attributeFilter:['style']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  document.fonts.ready.then(draw);
})();
