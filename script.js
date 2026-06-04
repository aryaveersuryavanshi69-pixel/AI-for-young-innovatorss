/* ===== REVEAL INTERACTION ===== */

const revealBtn = document.getElementById('revealBtn');
const cover     = document.getElementById('cover');
const carEmoji  = document.getElementById('carEmoji');
const confetti  = document.getElementById('confetti');

// Confetti colors & shapes
const COLORS = ['#e8202a', '#f5c842', '#f5f0e8', '#4ade80', '#60a5fa', '#f97316'];
const SHAPES = ['2px', '50%', '0'];  // square, circle, diamond-ish

function spawnConfetti() {
  const count = 40;
  confetti.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');

    const angle  = Math.random() * 360;
    const dist   = 80 + Math.random() * 120;
    const dx     = Math.cos((angle * Math.PI) / 180) * dist;
    const dy     = Math.sin((angle * Math.PI) / 180) * dist;
    const color  = COLORS[Math.floor(Math.random() * COLORS.length)];
    const shape  = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    const dur    = (0.6 + Math.random() * 0.8).toFixed(2) + 's';
    const del    = (Math.random() * 0.4).toFixed(2) + 's';

    piece.style.cssText = `
      --dx: ${dx}px;
      --dy: ${dy}px;
      --dur: ${dur};
      --del: ${del};
      background: ${color};
      border-radius: ${shape};
    `;
    confetti.appendChild(piece);
  }
}

// Car emoji rotation cycle for fun
const carEmojis = ['🚗', '🏎️', '🚀'];
let emojiIndex  = 0;

function cycleCarEmoji() {
  emojiIndex = (emojiIndex + 1) % carEmojis.length;
  carEmoji.style.transform = 'scale(0.7)';
  carEmoji.style.opacity   = '0';
  setTimeout(() => {
    carEmoji.textContent     = carEmojis[emojiIndex];
    carEmoji.style.transform = 'scale(1)';
    carEmoji.style.opacity   = '1';
  }, 200);
}

// Add transition style to car emoji for smooth swap
carEmoji.style.transition = 'transform 0.2s ease, opacity 0.2s ease';

// Trigger reveal on button click
revealBtn.addEventListener('click', () => {
  cover.classList.add('gone');
  document.body.style.overflow = 'hidden'; // keep reveal scrollable via .reveal

  // Fire confetti after the car drives in
  setTimeout(spawnConfetti, 1700);

  // Tap car emoji to cycle
  document.getElementById('carEmoji').addEventListener('click', () => {
    cycleCarEmoji();
    spawnConfetti();
  });
});

// Keyboard shortcut: press Enter or Space to trigger
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && !cover.classList.contains('gone')) {
    revealBtn.click();
  }
});

// Re-fire confetti when user clicks/taps the car stage
document.querySelector('.car-stage').addEventListener('click', () => {
  spawnConfetti();
});
