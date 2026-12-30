let ctx;
let master;
let nodes = [];
let timerIds = [];
let current = "off";

function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0.18;
    master.connect(ctx.destination);
  }
  return ctx;
}

function stopAll() {
  timerIds.forEach((id) => clearInterval(id));
  timerIds = [];
  nodes.forEach((node) => {
    try {
      node.stop?.();
      node.disconnect?.();
    } catch {
      /* already stopped */
    }
  });
  nodes = [];
}

function noiseBuffer(context, seconds = 2) {
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function playNoise(filterType, frequency, gainValue) {
  const context = audio();
  const src = context.createBufferSource();
  src.buffer = noiseBuffer(context, 3);
  src.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = frequency;
  const gain = context.createGain();
  gain.gain.value = gainValue;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start();
  nodes.push(src, filter, gain);
}

function tone(freq, time, duration, type = "sine", gainValue = 0.2) {
  const context = audio();
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(time);
  osc.stop(time + duration + 0.02);
}

function loop(fn, ms) {
  fn();
  timerIds.push(setInterval(fn, ms));
}

export async function setMusic(kind) {
  const context = audio();
  if (context.state === "suspended") await context.resume();
  stopAll();
  current = kind;
  if (kind === "off") return;

  if (kind === "rain") {
    playNoise("lowpass", 900, 0.7);
    playNoise("highpass", 1800, 0.12);
    return;
  }

  if (kind === "ocean") {
    playNoise("lowpass", 500, 0.55);
    const gain = master;
    let up = true;
    loop(() => {
      const now = context.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.linearRampToValueAtTime(up ? 0.22 : 0.1, now + 2.4);
      up = !up;
    }, 2500);
    return;
  }

  if (kind === "cafe") {
    playNoise("bandpass", 700, 0.18);
    loop(() => {
      const now = context.currentTime;
      tone(420 + Math.random() * 80, now, 0.08, "triangle", 0.05);
    }, 1800);
    return;
  }

  if (kind === "piano") {
    const notes = [261.63, 329.63, 392.0, 440.0, 523.25, 392.0, 329.63];
    let i = 0;
    loop(() => {
      const now = context.currentTime;
      tone(notes[i % notes.length], now, 0.7, "sine", 0.16);
      tone(notes[i % notes.length] / 2, now, 0.9, "triangle", 0.05);
      i += 1;
    }, 720);
    return;
  }

  if (kind === "lofi") {
    let step = 0;
    loop(() => {
      const now = context.currentTime;
      if (step % 2 === 0) tone(80, now, 0.12, "sine", 0.28);
      tone(step % 4 === 0 ? 196 : 246, now, 0.18, "triangle", 0.07);
      if (step % 2 === 1) tone(800, now, 0.04, "square", 0.03);
      step += 1;
    }, 280);
  }
}

export function currentMusic() {
  return current;
}

export function stopMusic() {
  stopAll();
  current = "off";
  if (master) master.gain.value = 0.18;
}
