const demo = document.querySelector('[data-sampling]');
const slider = demo.querySelector('input');
const result = demo.querySelector('[role="status"]');
const canvas = demo.querySelector('canvas');
const context = canvas.getContext('2d');
const frequency = 3000;
const duration = 0.002;
const padding = 12;
const span = canvas.width - 2 * padding;
const x = time => padding + span * time / duration;
const y = value => canvas.height / 2 - value * (canvas.height / 2 - 24);
const wave = (hz, time) => Math.cos(2 * Math.PI * hz * time);

function drawWave(hz, color, dash) {
  context.beginPath();
  context.strokeStyle = color;
  context.lineWidth = 3;
  context.setLineDash(dash);
  context.moveTo(x(0), y(1));
  for (let pixel = 1; pixel <= span; pixel++) {
    const time = duration * pixel / span;
    context.lineTo(x(time), y(wave(hz, time)));
  }
  context.stroke();
  context.setLineDash([]);
}

function draw() {
  const rate = slider.valueAsNumber;
  const alias = Math.abs(frequency - Math.round(frequency / rate) * rate);
  const rateText = `${rate / 1000} kHz`;
  const nyquist = 2 * frequency;
  let observation = '高于 6 kHz，3 kHz 原始波形没有折叠。';
  if (rate < nyquist) observation = `折叠到 ${alias / 1000} kHz，两条余弦在所有采样点重合。`;
  if (rate === nyquist) observation = '恰在 2 倍频率的边界。同频正弦在此例中的采样点全为 0。';
  slider.setAttribute('aria-valuetext', rateText);
  result.textContent = `${rateText} · ${observation}`;
  canvas.setAttribute('aria-label', `在 0 到 2 毫秒内采样 3 kHz 余弦。${observation}`);
  if (!context) return;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.beginPath();
  context.strokeStyle = '#b9c8c0';
  context.lineWidth = 1.5;
  context.moveTo(x(0), y(0));
  context.lineTo(x(duration), y(0));
  for (let tick = 0; tick <= 4; tick++) {
    const position = x(duration * tick / 4);
    context.moveTo(position, y(1));
    context.lineTo(position, y(-1));
  }
  context.stroke();
  drawWave(frequency, '#315c41', []);
  if (rate < nyquist) drawWave(alias, '#783815', [9, 7]);

  context.fillStyle = '#202724';
  for (let sample = 0; sample <= duration * rate; sample++) {
    const time = sample / rate;
    context.beginPath();
    context.arc(x(time), y(wave(frequency, time)), 5, 0, 2 * Math.PI);
    context.fill();
  }
}

slider.addEventListener('input', draw);
draw();
