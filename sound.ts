let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  startTimeOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainValue = 0.12
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startTimeOffset;

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playSuccessSound(enabled: boolean) {
  if (!enabled) return;
  try {
    playTone(523.25, 0, 0.14, 'triangle', 0.14); // C5
    playTone(659.25, 0.1, 0.18, 'triangle', 0.14); // E5
    playTone(783.99, 0.2, 0.24, 'triangle', 0.12); // G5
  } catch {
    // Ignore audio context errors silently
  }
}

export function playErrorSound(enabled: boolean) {
  if (!enabled) return;
  try {
    playTone(329.63, 0, 0.16, 'sine', 0.12); // E4
    playTone(261.63, 0.14, 0.24, 'sine', 0.12); // C4
  } catch {
    // Ignore audio context errors silently
  }
}

export function playCelebrationSound(enabled: boolean) {
  if (!enabled) return;
  try {
    playTone(523.25, 0, 0.14, 'triangle', 0.14); // C5
    playTone(659.25, 0.1, 0.14, 'triangle', 0.14); // E5
    playTone(783.99, 0.2, 0.14, 'triangle', 0.14); // G5
    playTone(1046.5, 0.3, 0.36, 'triangle', 0.15); // C6
  } catch {
    // Ignore audio context errors silently
  }
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  try {
    playTone(620, 0, 0.05, 'sine', 0.06);
  } catch {
    // Ignore audio context errors silently
  }
}
