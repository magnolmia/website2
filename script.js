const canvas = document.getElementById('dots');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let dots = [], pointer = null;

function setup() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * devicePixelRatio;
  canvas.height = h * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  dots = [];
  for (let x = 10; x < w; x += 28)
    for (let y = 10; y < h; y += 28)
      dots.push({ x, y, hx: x, hy: y, vx: 0, vy: 0 });
}

function draw() {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  ctx.fillStyle = 'rgba(157, 49, 88, 0.22)';
  ctx.beginPath();
  for (const d of dots) {
    if (pointer && !still) {
      const dx = d.x - pointer.x, dy = d.y - pointer.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 100) { d.vx += dx / dist * 2; d.vy += dy / dist * 2; }
    }
    d.vx = (d.vx + (d.hx - d.x) * 0.04) * 0.85;
    d.vy = (d.vy + (d.hy - d.y) * 0.04) * 0.85;
    d.x += d.vx; d.y += d.vy;
    ctx.moveTo(d.x + 2, d.y);
    ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
  }
  ctx.fill();
  if (!still) requestAnimationFrame(draw);
}

// The canvas sits behind the page, so listen on the whole window
const follow = e => { pointer = { x: e.clientX, y: e.clientY }; };
const release = () => { pointer = null; };
addEventListener('pointermove', follow);
addEventListener('pointerdown', follow);
addEventListener('pointercancel', release);
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') release(); });
document.documentElement.addEventListener('pointerleave', release);
addEventListener('resize', () => { setup(); if (still) draw(); });
setup();
draw();

const output = document.getElementById('output');
const input = document.getElementById('command');
const replies = {
  help: 'Try: whoami, now, secret, clear',
  whoami: 'Mia, a curious mushroom and melanin researcher.',
  now: 'Exploring fungal melanin.',
  secret: 'You found it. Have a nice day.'
};
document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  const cmd = input.value.trim().toLowerCase();
  output.textContent = cmd === 'clear' ? '' :
    Object.hasOwn(replies, cmd) ? replies[cmd] : 'Unknown command. Try "help".';
  input.value = '';
};
