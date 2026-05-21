// ── Ejercicio 1: Ley de Enfriamiento ──
function calcularCalor(e) {
  e.preventDefault();
  const T0 = parseFloat(document.getElementById('T0').value);
  const Ts = parseFloat(document.getElementById('Ts').value);
  const k  = parseFloat(document.getElementById('k').value);
  const t  = parseFloat(document.getElementById('t').value);

  const T = Math.round(Ts + (T0 - Ts) * Math.exp(-k * t));

  document.getElementById('heatValue').textContent = T + ' °F';
  document.getElementById('heatSub').textContent =
    'T₀ = ' + T0 + '°F\nTs = ' + Ts + '°F\nk = ' + k + '  |  t = ' + t + 'h';
  document.getElementById('heatResult').classList.add('visible');
}

// ── Ejercicio 2: Combinaciones ──
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let resultado = 1;
  for (let i = 2; i <= n; i++) {
    resultado *= i;
  }
  return resultado;
}

function combinacion(n, r) {
  return factorial(n) / (factorial(r) * factorial(n - r));
}

function calcularCombinaciones(e) {
  e.preventDefault();
  const n1 = parseInt(document.getElementById('n1').value);
  const r1 = parseInt(document.getElementById('r1').value);
  const n2 = parseInt(document.getElementById('n2').value);
  const r2 = parseInt(document.getElementById('r2').value);
  const errEl = document.getElementById('comboError');

  if (r1 > n1 || r2 > n2) {
    errEl.style.display = 'block';
    return;
  }
  errEl.style.display = 'none';

  const c1    = combinacion(n1, r1);
  const c2    = combinacion(n2, r2);
  const total = c1 * c2;

  document.getElementById('comboValue').textContent = total.toLocaleString('es-BO');
  document.getElementById('comboSub').textContent =
    'C(' + n1 + ',' + r1 + ') = ' + c1.toLocaleString('es-BO') +
    '\nC(' + n2 + ',' + r2 + ') = ' + c2.toLocaleString('es-BO') +
    '\nTotal = ' + total.toLocaleString('es-BO');
  document.getElementById('comboResult').classList.add('visible');
}
