// Tiny WebAudio blips, synthesised — no audio files to load.
let ctx = null;
let enabled = true;
export function setSound(on) { enabled = on; }
export function soundOn() { return enabled; }
function tone(freq, dur, type = 'triangle', gain = 0.08) {
  if (!enabled) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  } catch { /* audio is decoration */ }
}
export const sfx = {
  play: () => tone(520, 0.12),
  hit: () => tone(140, 0.16, 'sawtooth', 0.06),
  combo: () => { tone(660, 0.12); setTimeout(() => tone(880, 0.16), 90); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.24), i * 130)),
  loss: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.26, 'sine'), i * 150)),
};
