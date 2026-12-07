'use strict';

function twoTapResponse(omega) {
  const cross = 2 * Math.cos(omega);
  const power = 5 + 2 * cross;
  return { gain: Math.sqrt(power) / 3, front: (1 + cross) / power, reverse: (4 + cross) / power };
}

function connectComparisonPlot(canvas, slider, frequency, outputs) {
  const ctx = canvas.getContext('2d');
  const colors = { gain: '#ddeddb', front: '#d9f68d', reverse: '#ffb799' };
  const panels = [
    { label: 'GAIN', top: 19, bottom: 76, min: 0, max: 1, keys: ['gain'] },
    { label: 'GROUP DELAY · SAMPLES', top: 111, bottom: 185, min: -1, max: 2, keys: ['front', 'reverse'] },
  ];

  function draw() {
    const fraction = Number(slider.value) / 100;
    const omega = Math.PI * fraction;
    const value = twoTapResponse(omega);
    for (const key of Object.keys(outputs)) outputs[key].textContent = value[key].toFixed(3);
    frequency.textContent = fraction.toFixed(2) + 'π';
    slider.setAttribute('aria-valuetext', fraction.toFixed(2) + ' pi radians per sample');
    if (!ctx) return;

    const width = canvas.clientWidth;
    if (!width) return;
    const height = 214;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx.scale(density, density);
    ctx.font = '11px ui-monospace, monospace';
    ctx.textBaseline = 'middle';

    const left = 27;
    const right = width - 10;
    const xAt = freq => left + (right - left) * freq / Math.PI;
    function line(x1, y1, x2, y2) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    for (const panel of panels) {
      const yAt = num => panel.bottom - (panel.bottom - panel.top) * (num - panel.min) / (panel.max - panel.min);
      ctx.fillStyle = '#b8cdbd';
      ctx.textAlign = 'left';
      ctx.fillText(panel.label, left, panel.top - 12);
      ctx.textAlign = 'right';
      ctx.lineWidth = 1;
      for (let tick = panel.min; tick <= panel.max; tick++) {
        const y = yAt(tick);
        ctx.strokeStyle = '#3c5548';
        line(left, y, right, y);
        ctx.fillText(String(tick).replace('-', '−'), left - 7, y);
      }
      for (const freq of [0, Math.PI / 2, Math.PI]) {
        line(xAt(freq), panel.top, xAt(freq), panel.bottom);
      }

      const cursor = xAt(omega);
      ctx.strokeStyle = '#96a99d';
      ctx.setLineDash([3, 4]);
      line(cursor, panel.top, cursor, panel.bottom);
      ctx.setLineDash([]);
      for (const key of panel.keys) {
        ctx.strokeStyle = colors[key];
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const freq = i * Math.PI / 120;
          const x = xAt(freq);
          const y = yAt(twoTapResponse(freq)[key]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = colors[key];
        ctx.beginPath();
        ctx.arc(cursor, yAt(value[key]), 3.4, 0, 2 * Math.PI);
        ctx.fill();
      }
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#b8cdbd';
    for (const [freq, label] of [[0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']]) {
      ctx.fillText(label, xAt(freq), 202);
    }
  }

  const resize = new ResizeObserver(draw);
  resize.observe(canvas);
  slider.addEventListener('input', draw);
  draw();
  return () => resize.disconnect();
}
