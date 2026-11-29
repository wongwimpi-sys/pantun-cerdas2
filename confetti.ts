import confetti from 'canvas-confetti';

const PALETTE = ['#16C79A', '#FFD93D', '#FF8E72', '#7B8CFF', '#FF80AB'];

export function triggerStarConfetti() {
  try {
    confetti({
      particleCount: 70,
      spread: 75,
      origin: {y: 0.6},
      colors: PALETTE,
      shapes: ['star', 'circle'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: {x: 0.1, y: 0.65},
        colors: PALETTE,
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: {x: 0.9, y: 0.65},
        colors: PALETTE,
      });
    }, 180);
  } catch {
    // Graceful fallback if canvas-confetti is unavailable
  }
}
