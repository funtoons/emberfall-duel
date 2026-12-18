// Sparks and floating damage numbers over the table.
export function burst(x, y, color, count = 14) {
  const layer = document.getElementById('fx-layer');
  for (let i = 0; i < count; i++) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    spark.style.left = `${x}px`; spark.style.top = `${y}px`;
    spark.style.background = color;
    const angle = (i / count) * Math.PI * 2;
    spark.style.setProperty('--dx', `${Math.cos(angle) * (40 + Math.random() * 50)}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * (40 + Math.random() * 50) - 24}px`);
    layer.appendChild(spark);
    setTimeout(() => spark.remove(), 850);
  }
}
export function floatText(x, y, text, color = '#ffd9d9') {
  const el = document.createElement('div');
  el.className = 'float-num';
  el.textContent = text;
  el.style.left = `${x}px`; el.style.top = `${y}px`; el.style.color = color;
  document.getElementById('fx-layer').appendChild(el);
  setTimeout(() => el.remove(), 1050);
}
export function centreOf(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
