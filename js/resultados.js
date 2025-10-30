const finalScore = document.getElementById('finalScore');
const timeUsed = document.getElementById('timeUsed');
const outcome = document.getElementById('outcome');
const toWelcome = document.getElementById('toWelcome');
const toLogin = document.getElementById('toLogin');

document.addEventListener('DOMContentLoaded', ()=>{
  const s = Number(sessionStorage.getItem('ultima_puntuacion') || 0);
  const t = Number(sessionStorage.getItem('ultima_duracion') || 0);
  finalScore.textContent = s;
  timeUsed.textContent = t;
  const nivel = sessionStorage.getItem('nivel') || 'principiante';
  let gridSize = (nivel==='principiante')?3:(nivel==='intermedio')?5:7;
  const target = Math.max(1, Math.floor((gridSize*gridSize)*0.15));
  outcome.textContent = s >= target ? 'Resultado: ¡Has ganado!' : 'Resultado: Has perdido.';
});

toWelcome.addEventListener('click', ()=>{ location.href='bienvenida.html'; });
toLogin.addEventListener('click', ()=>{ sessionStorage.clear(); location.href='index.html'; });