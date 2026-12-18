(() => {
  const scene = document.querySelector('.night-lake');
  const artwork = scene.querySelector('img');
  const sky = scene.querySelector('.night-lake-sky');
  const header = document.querySelector('body > header');
  const water = scene.querySelector('canvas');
  const surface = water.getContext('2d');
  const reflection = document.createElement('canvas');
  const source = reflection.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const lightColors = ['#72f4ff', '#b09aff', '#ffa0dc', '#ffb693', '#9cbcff'];
  const between = (a, b) => a + Math.random() * (b - a);
  let animation = 0;
  let lastFrame = 0;
  let waveTime = 0;
  let pixelScale = 1;

  // Ridge heights sampled across the supplied landscape, in image coordinates.
  const ridge = [0.367, 0.350, 0.375, 0.406, 0.382, 0.378, 0.415, 0.427,
    0.445, 0.475, 0.493, 0.491, 0.456, 0.434, 0.413, 0.381, 0.371,
    0.395, 0.409, 0.375, 0.389];

  function createSky(width, height, imageWidth, imageHeight, left, top) {
    const lights = document.createDocumentFragment();
    const count = Math.min(150, Math.max(40, Math.round(width * height / 11000)));
    for (let index = 0; index < count; index++) {
      const x = between(0, width);
      const imageX = Math.max(0, Math.min(1, (x - left) / imageWidth));
      const position = imageX * (ridge.length - 1);
      const i = Math.min(Math.floor(position), ridge.length - 2);
      const skyline = top + imageHeight * (ridge[i] + (ridge[i + 1] - ridge[i]) * (position - i));
      if (skyline <= 0) continue;
      const ember = index % 3 === 0;
      const y = ember ? Math.min(height, skyline) : between(0, Math.min(height, skyline));
      const light = document.createElement('i');
      light.className = ember ? 'lake-light ember' : 'lake-light';
      light.style.left = x + 'px';
      light.style.top = y + 'px';
      const set = (key, value) => light.style.setProperty('--' + key, value);
      set('diameter', (ember ? between(1.15, 2.6) : between(0.8, 1.8)) + 'px');
      set('light-color', ember ? lightColors[Math.floor(Math.random() * lightColors.length)] : '#d4ceff');
      set('dim', ember ? between(0.28, 0.54) : between(0.15, 0.3));
      set('bright', ember ? between(0.72, 0.98) : between(0.42, 0.72));
      set('twinkle', between(3, 8) + 's');
      set('twinkle-delay', -between(0, 15) + 's');
      if (ember) {
        const duration = (y + 6) / between(1.4, 3.2);
        set('rise', -(y + 6) + 'px');
        set('journey', duration + 's');
        set('start', -Math.random() * duration + 's');
        for (const key of ['drift-a', 'drift-b', 'drift-c']) set(key, between(-22, 22) + 'px');
      }
      lights.append(light);
    }
    sky.replaceChildren(lights);
  }

  function animateWater(now) {
    animation = requestAnimationFrame(animateWater);
    if (now - lastFrame < 50) return;
    waveTime += Math.min((now - lastFrame) / 1000, 0.10);
    lastFrame = now;
    const width = water.width;
    const height = water.height;
    const strip = Math.max(1, Math.round(2 * pixelScale));
    const pad = Math.ceil(5 * pixelScale);
    surface.clearRect(0, 0, width, height);
    // Shift thin horizontal samples of the reflections, building from still water
    // near the shore to slightly wider ripples toward the viewer.
    for (let row = 0; row < height; row += strip) {
      const depth = row / height;
      const y = row / pixelScale;
      const wave = Math.sin(y * 0.065 - waveTime * 0.63) + 0.45 * Math.sin(y * 0.13 + waveTime * 0.41);
      const xOffset = pixelScale * (0.4 + 2.1 * depth) * wave;
      const yOffset = pixelScale * depth * 0.8 * Math.sin(y * 0.11 - waveTime * 0.48);
      const rows = Math.min(strip, height - row);
      surface.drawImage(reflection, pad + xOffset, pad + row + yOffset, width, rows, 0, row, width, rows);
    }
  }

  function updateMotion() {
    cancelAnimationFrame(animation);
    scene.classList.toggle('paused', document.hidden);
    if (document.hidden || reducedMotion.matches || !surface || !water.height) return;
    lastFrame = performance.now();
    animation = requestAnimationFrame(animateWater);
  }

  function layout() {
    if (!artwork.naturalWidth) return;
    const width = scene.clientWidth;
    const height = scene.clientHeight;
    const scale = Math.max(width / artwork.naturalWidth, height / artwork.naturalHeight);
    const imageWidth = artwork.naturalWidth * scale;
    const imageHeight = artwork.naturalHeight * scale;
    const left = (width - imageWidth) / 2;
    const top = (height - imageHeight) / 2;
    createSky(width, height, imageWidth, imageHeight, left, top);
    // Below this line the photograph is entirely water, at every aspect ratio.
    const waterTop = Math.max(0, Math.min(height, Math.round(top + imageHeight * 0.688)));
    const waterHeight = height - waterTop;
    water.style.height = waterHeight + 'px';
    pixelScale = Math.min(devicePixelRatio || 1, 1.5);
    water.width = Math.round(width * pixelScale);
    water.height = Math.round(waterHeight * pixelScale);
    if (surface && source && water.height && !reducedMotion.matches) {
      const pad = Math.ceil(5 * pixelScale);
      reflection.width = water.width + 2 * pad;
      reflection.height = water.height + 2 * pad;
      source.drawImage(artwork, left * pixelScale + pad, (top - waterTop) * pixelScale + pad,
        imageWidth * pixelScale, imageHeight * pixelScale);
      // The underlying photograph fills any fractional sample outside the frame.
      surface.clearRect(0, 0, water.width, water.height);
    }
    updateMotion();
  }

  new ResizeObserver(layout).observe(scene);
  new ResizeObserver(() => {
    scene.style.top = header.getBoundingClientRect().height + 'px';
  }).observe(header);
  if (!artwork.complete) artwork.addEventListener('load', layout, { once: true });
  reducedMotion.addEventListener('change', layout);
  document.addEventListener('visibilitychange', updateMotion);
})();
