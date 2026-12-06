const $ = (id) => document.getElementById(id);

$('openSurprise').addEventListener('click', () => {
  document.querySelector('#letter').scrollIntoView({behavior:'smooth'});
  burstHearts(12);
});

$('envelope').addEventListener('click', () => {
  const env = $('envelope');
  const isOpen = env.classList.toggle('open');
  env.setAttribute('aria-expanded', String(isOpen));
  $('letterReveal').hidden = !isOpen;
  $('envelopeHint').textContent = isOpen ? 'A little message, from my heart ♥' : 'Tap the envelope to open your letter';
  if (isOpen) burstHearts(8);
});

document.querySelectorAll('.candle').forEach((candle) => {
  candle.addEventListener('click', () => {
    candle.classList.remove('lit');
    const remaining = document.querySelectorAll('.candle.lit').length;
    $('wishMessage').textContent = remaining
      ? `Lovely! ${remaining} little ${remaining === 1 ? 'flame' : 'flames'} left. Keep going…`
      : 'All your candles are out. May your wish find its way to you. ♥';
    if (!remaining) burstHearts(20);
  });
});

$('wishButton').addEventListener('click', () => {
  document.querySelectorAll('.candle').forEach(c => c.classList.remove('lit'));
  $('wishMessage').textContent = 'Wish made! Here’s to a year full of beautiful surprises. ♥';
  burstHearts(24);
});

$('celebrateButton').addEventListener('click', () => {
  document.querySelectorAll('.candle').forEach(c => c.classList.add('lit'));
  $('wishMessage').textContent = 'The candles are glowing again. Make another wish!';
  document.querySelector('#home').scrollIntoView({behavior:'smooth'});
  burstHearts(30);
});

// A gentle, original three-note instrumental loop made with Web Audio.
// Browsers require a tap before sound can begin; no external music file is used.
let audioContext = null, musicTimer = null, musicOn = false, noteIndex = 0;
const melody = [261.63,329.63,392.00,329.63,293.66,349.23,392.00,349.23];
function playNote(freq, start, duration, volume) {
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();
  osc.type = 'sine'; osc.frequency.setValueAtTime(freq, start);
  filter.type = 'lowpass'; filter.frequency.value = 1200;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(filter); filter.connect(gain); gain.connect(audioContext.destination);
  osc.start(start); osc.stop(start + duration + 0.03);
}
function scheduleMusic() {
  if (!musicOn) return;
  const now = audioContext.currentTime;
  const f = melody[noteIndex % melody.length];
  playNote(f, now, 1.25, 0.055);
  if (noteIndex % 4 === 0) playNote(f / 2, now, 1.7, 0.025);
  noteIndex++;
}
$('musicToggle').addEventListener('click', async () => {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === 'suspended') await audioContext.resume();
  musicOn = !musicOn;
  $('musicToggle').setAttribute('aria-pressed', String(musicOn));
  $('musicLabel').textContent = musicOn ? 'Pause the music' : 'Play a little music';
  if (musicOn) { scheduleMusic(); musicTimer = setInterval(scheduleMusic, 850); }
  else { clearInterval(musicTimer); }
});

function burstHearts(count) {
  const holder = $('floatingHearts');
  for (let i=0;i<count;i++) {
    const heart = document.createElement('span');
    heart.className = 'float-heart';
    heart.textContent = Math.random() > .25 ? '♥' : '✦';
    heart.style.left = (Math.random()*100) + '%';
    heart.style.fontSize = (12 + Math.random()*18) + 'px';
    heart.style.animationDuration = (3.2 + Math.random()*2.5) + 's';
    heart.style.animationDelay = (Math.random()*.7) + 's';
    holder.appendChild(heart);
    setTimeout(() => heart.remove(), 6500);
  }
}
