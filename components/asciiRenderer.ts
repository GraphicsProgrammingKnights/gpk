const glyphs = ".:-=+*x#%@";
const colors = [
  "#ffffff",
  "#dcdffe",
  "#575780",
  "#ff5464",
  "#49eb81",
  "#579aff",
];

// Rasterize the small glyph palette once instead of laying out text every frame.
function atlas() {
  const sheet = document.createElement("canvas");
  sheet.width = glyphs.length * 16;
  sheet.height = colors.length * 24;
  const ctx = sheet.getContext("2d");
  if (!ctx) return;
  ctx.font = "bold 23px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  colors.forEach((color, row) => {
    ctx.fillStyle = color;
    [...glyphs].forEach((char, col) =>
      ctx.fillText(char, col * 16 + 8, row * 24 + 13),
    );
  });
  return sheet;
}

// The largest barycentric weight selects the nearest vertex in the
// triangle's own coordinates. Each color gets one third of the area.
function triangleColor(x: number, y: number) {
  const green = ((x - 59) * 112 - (y - 138) * 203) / (170 * 112 + 34 * 203);
  const blue = ((y - 138) * 170 + (x - 59) * 34) / (170 * 112 + 34 * 203);
  const red = 1 - green - blue;
  if (Math.min(red, green, blue) < 0) return 0;
  return red >= green && red >= blue ? 3 : green >= blue ? 4 : 5;
}

function sample(ctx: CanvasRenderingContext2D, columns: number) {
  // Trace the faces on a 320-unit copy of the artwork. Sampling their centers
  // avoids extruding the cursor, antialiasing fringes and baked-in shadows.
  const letters = new Path2D(
    [
      "M70 141 H125 V158 H87 V202 H107 V189 H97 V173 H125 V218 H70 Q65 218 65 212 V147 Q65 141 70 141 Z",
      "M132 141 H181 Q187 141 187 147 V187 Q187 193 181 193 H149 V218 H132 Z",
      "M149 159 H170 V177 H149 Z",
      "M194 141 H213 V169 L230 141 H251 L229 180 L243 218 H223 L213 190 V218 H194 Z",
    ].join(" "),
  );
  const rows = Math.round(columns / 1.5);
  const regions = new Uint8Array(columns * rows);
  const backing = new Uint8Array(regions.length);
  for (let i = 0; i < regions.length; i++) {
    const x = (((i % columns) + 0.5) * 320) / columns;
    const y = ((Math.floor(i / columns) + 0.5) * 320) / rows;
    regions[i] = Number(ctx.isPointInPath(letters, x, y, "evenodd"));
    backing[i] = triangleColor(x, y);
  }
  function cells(grid: Uint8Array) {
    const points = [];
    for (let i = 0; i < grid.length; i++) {
      if (!grid[i]) continue;
      const edge = [1, -1, columns, -columns].some(
        (d) => grid[i + d] !== grid[i],
      );
      points.push({
        x: ((i % columns) + 0.5) / columns - 0.5,
        y: (Math.floor(i / columns) + 0.5) / rows - 0.55,
        color: grid === regions ? 0 : grid[i],
        edge,
        glyph: edge ? 8 : 3 + ((i * 137) % 4),
      });
    }
    return points;
  }
  const faces = cells(regions);
  const sides = faces.filter((point) => point.edge);
  const layers = [cells(backing), sides, sides, sides, sides, faces];
  function coversLetter(x: number, y: number) {
    const col = Math.floor((x + 0.5) * columns);
    const row = Math.floor((y + 0.55) * rows);
    return regions[row * columns + col] === 1;
  }
  return { layers, coversLetter };
}

// Each cell rises once, then settles before the next beat reaches it.
const beatPeriod = 1.25;
const reach = 0.54;
const travelTime = 1.55;
const duration = 0.84;
function impulse(distance: number, elapsed: number, repeat: boolean) {
  if (distance >= reach) return 0;
  const localTime = elapsed - travelTime * (distance / reach);
  const age = repeat ? localTime % beatPeriod : localTime;
  if (age <= 0 || age >= duration) return 0;
  const t = age < 0.24 ? age / 0.24 : (duration - age) / (duration - 0.24);
  const envelope = t * t * (3 - 2 * t);
  return envelope * (1 - (distance / reach) ** 2);
}

export function animateLogo(
  canvas: HTMLCanvasElement,
  button: HTMLButtonElement,
) {
  const ctx = canvas.getContext("2d", { alpha: true });
  const sheet = atlas();
  if (!ctx || !sheet) return;
  let model: ReturnType<typeof sample>;
  let frame = 0,
    last = 0,
    time = 0,
    size = 0,
    cell = 0;
  let visible = false;
  let mx = 0,
    my = 0,
    targetX = 0,
    targetY = 0,
    strength = 0;
  let hover = false;
  let beatStart = 0;
  const clicks: { x: number; y: number; start: number }[] = [];
  let zoom = 1;
  function draw(dt = 0) {
    if (!ctx || !sheet || !model) return;
    const { layers, coversLetter } = model;
    ctx.clearRect(0, 0, size, size);
    while (clicks.length && time - clicks[0].start >= travelTime + duration)
      clicks.shift();
    // A short rise and longer release. Each press restarts the bounce from its current size.
    const sinceClick = clicks.length
      ? time - clicks[clicks.length - 1].start
      : 1;
    const scale = sinceClick < 0.12 ? 1.045 : 1;
    zoom += (scale - zoom) * (1 - Math.exp(-dt * (scale > zoom ? 22 : 9)));
    ctx.setTransform(
      zoom,
      0,
      0,
      zoom,
      size * 0.5 * (1 - zoom),
      size * 0.48 * (1 - zoom),
    );
    const yaw = 0.57 * Math.sin(time * 0.84);
    const pitch = 0.17 * Math.cos(time * 0.84);
    const cy = Math.cos(yaw),
      sy = Math.sin(yaw);
    const cp = Math.cos(pitch),
      sp = Math.sin(pitch);

    function stamp(
      x: number,
      y: number,
      color: number,
      glyph: number,
      scale: number,
    ) {
      ctx!.drawImage(
        sheet!,
        glyph * 16,
        color * 24,
        16,
        24,
        size * (0.5 + x * 1.3) - cell * 0.55 * scale,
        size * (0.48 + y * 1.3) - cell * 0.825 * scale,
        cell * 1.1 * scale,
        cell * 1.65 * scale,
      );
    }
    // Cast rays from the backing towards the camera in logo coordinates.
    // Dim only the cells obscured by a letter at the current angle.
    const focal = 0.63;
    const offset = 0.065;
    const fraction = offset / (offset + (cy * cp) / focal);
    for (const [index, points] of layers.entries()) {
      const z = index === 0 ? -offset : (index - 5) * 0.014;
      const wall = index > 0 && index < 5;
      for (const p of points) {
        if (p.color) {
          const frontX = p.x + fraction * ((-sy * cp) / focal - p.x);
          const frontY = p.y + fraction * (sp / focal - p.y);
          ctx.globalAlpha = coversLetter(frontX, frontY) ? 0.18 : 1;
        }
        const depth = z * cy - p.x * sy;
        const perspective = 1 / (1 - (depth * cp + p.y * sp) * focal);
        const x = (p.x * cy + z * sy) * perspective;
        const y = (p.y * cp - depth * sp) * perspective;
        // Delay neighboring cells by their projected distance from the pointer.
        const dx = x - mx,
          dy = y - my;
        const distance = strength > 0.001 ? Math.sqrt(dx * dx + dy * dy) : 1;
        let wave = strength * impulse(distance, time - beatStart, true);
        const push = (0.006 * wave) / (distance + 0.055);
        let shiftX = dx * push,
          shiftY = dy * push;
        // Clicks radiate from the original contact, independently of hover.
        for (const click of clicks) {
          const cx = x - click.x,
            cy = y - click.y;
          const radius = Math.sqrt(cx * cx + cy * cy);
          const kick = impulse(radius, time - click.start, false);
          const amount = (0.008 * kick) / (radius + 0.055);
          shiftX += cx * amount;
          shiftY += cy * amount;
          wave += kick;
        }
        const limit = Math.max(1, wave / 1.55);
        const light = Math.cos(9 * p.x + time * 1.6);
        const fill = p.color ? p.glyph : light > 0.55 ? 9 : 7;
        const glyph = wall ? 5 : fill;
        stamp(
          x + shiftX / limit,
          y + shiftY / limit,
          wall ? 2 : p.color || (light > 0 ? 0 : 1),
          glyph,
          1 + (0.2 * wave) / limit,
        );
      }
      if (index === 0) ctx.globalAlpha = 1;
    }
    ctx.resetTransform();
  }

  let nextFrame = 0;
  function tick(now: number) {
    // Carry fractional frame time forward so 60 Hz displays don't drop to 30.
    if (now >= nextFrame - 1) {
      const dt = Math.min(now - last, 80) / 1000;
      time += dt;
      last = now;
      nextFrame = Math.max(nextFrame + 1000 / 60, now);
      const follow = 1 - Math.exp(-dt * 18);
      mx += (targetX - mx) * follow;
      my += (targetY - my) * follow;
      strength +=
        ((hover ? 1 : 0) - strength) * (1 - Math.exp(-dt * (hover ? 18 : 5)));
      draw(dt);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || !ctx) return;
    const width = canvas.clientWidth;
    if (!width) return;
    const target = Math.min(1200, Math.round(width * devicePixelRatio));
    if (target !== size) {
      size = canvas.width = canvas.height = target;
      const columns = width < 400 ? 76 : width < 600 ? 100 : 130;
      model = sample(ctx, columns);
      cell = (size * 1.3) / columns;
    }
    draw();
    canvas.dataset.ready = "";
    nextFrame = last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const bounds = canvas.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) / 1.3;
    targetY = ((event.clientY - bounds.top) / bounds.height - 0.48) / 1.3;
    if (!hover && strength < 0.01) {
      beatStart = time;
      mx = targetX;
      my = targetY;
    }
    hover = true;
  }
  function click(event: MouseEvent) {
    const bounds = canvas.getBoundingClientRect();
    // Keyboard activations start at the center. Limit overlapping work, never debounce input.
    if (clicks.length >= 8) clicks.shift();
    clicks.push({
      x: event.detail
        ? ((event.clientX - bounds.left) / bounds.width - 0.5) / (1.3 * zoom)
        : 0,
      y: event.detail
        ? ((event.clientY - bounds.top) / bounds.height - 0.48) / (1.3 * zoom)
        : 0,
      start: time,
    });
  }
  const leave = () => {
    hover = false;
  };
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const resize = new ResizeObserver(sync);
  intersection.observe(canvas);
  resize.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  button.addEventListener("click", click);
  button.addEventListener("pointerenter", move);
  button.addEventListener("pointermove", move);
  button.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    intersection.disconnect();
    document.removeEventListener("visibilitychange", sync);
    button.removeEventListener("click", click);
    button.removeEventListener("pointerenter", move);
    button.removeEventListener("pointermove", move);
    button.removeEventListener("pointerleave", leave);
    ctx.clearRect(0, 0, size, size);
    delete canvas.dataset.ready;
  };
}
