const uLabel = document.getElementById('uLabel');
const gridContainer = document.getElementById('gridContainer');
const scoreEl = document.getElementById('score');
const timeLeftEl = document.getElementById('timeLeft');
const pauseBtn = document.getElementById('pauseBtn');
const exitBtn = document.getElementById('exitBtn');
const logoutBtn = document.getElementById('logoutBtn');

let score=0, timeLeft=30, paused=false;
let spawnInterval=null, gameTimer=null;
let gridSize=3, spawnRate=900, targetsPerSpawn=1, totalTime=30, cellsCount=0;

function configByLevel(n){
  if(n==='principiante'){ gridSize=3; totalTime=40; spawnRate=900; targetsPerSpawn=1; }
  else if(n==='intermedio'){ gridSize=5; totalTime=30; spawnRate=700; targetsPerSpawn=2; }
  else { gridSize=7; totalTime=20; spawnRate=550; targetsPerSpawn=3; }
  cellsCount = gridSize*gridSize;
}

function buildGrid(){
  gridContainer.innerHTML='';
  gridContainer.style.gridTemplateColumns=`repeat(${gridSize},1fr)`;
  gridContainer.style.gridTemplateRows=`repeat(${gridSize},1fr)`;
  for(let i=0;i<cellsCount;i++){
    const c = document.createElement('div');
    c.className='cell';
    c.dataset.index = i;
    c.addEventListener('mouseover', ()=>{ if(!paused) c.classList.add('hover'); });
    c.addEventListener('mouseout', ()=> c.classList.remove('hover'));
    c.addEventListener('click', ()=> {
      if(paused) return;
      if(c.classList.contains('target')){
        score++; scoreEl.textContent = score;
        c.classList.remove('target'); c.textContent='';
      }
    });
    gridContainer.appendChild(c);
  }
}

function spawnTargets(){
  const cells = Array.from(gridContainer.children);
  const free = cells.filter(x=>!x.classList.contains('target'));
  for(let i=0;i<targetsPerSpawn && free.length>0;i++){
    const idx = Math.floor(Math.random()*free.length);
    const cell = free.splice(idx,1)[0];
    cell.classList.add('target'); cell.textContent='●';
    setTimeout(()=>{ cell.classList.remove('target'); cell.textContent=''; }, 2000);
  }
}

function startGame(){
  // leer usuario: preferir sessionStorage, fallback a localStorage.usuarioActivo
  let user = sessionStorage.getItem('usuario');
  if (!user) {
    try {
      const raw = localStorage.getItem('usuarioActivo');
      if (raw) {
        const parsed = JSON.parse(raw);
        user = parsed && (parsed.usuario || parsed.nombre) ? (parsed.usuario || parsed.nombre) : null;
      }
    } catch (e) {
      user = null;
    }
  }

  // leer nivel: preferir localStorage (según flujo), fallback a sessionStorage
  const nivel = localStorage.getItem('nivel') || sessionStorage.getItem('nivel') || 'principiante';

  if(!user) { location.href='index.html'; return; }
  if (uLabel) uLabel.textContent = user;
  configByLevel(nivel);
  score=0; scoreEl.textContent=score;
  timeLeft = totalTime; timeLeftEl.textContent=timeLeft;
  paused=false;
  buildGrid();
  if(spawnInterval) clearInterval(spawnInterval);
  if(gameTimer) clearInterval(gameTimer);
  spawnInterval = setInterval(()=>{ if(!paused) spawnTargets(); }, spawnRate);
  gameTimer = setInterval(()=>{ if(!paused){ timeLeft--; timeLeftEl.textContent=timeLeft; if(timeLeft<=0) endGame(); } }, 1000);
}

function endGame(){
  if(spawnInterval) clearInterval(spawnInterval);
  if(gameTimer) clearInterval(gameTimer);
  sessionStorage.setItem('ultima_puntuacion', String(score));
  sessionStorage.setItem('ultima_duracion', String(totalTime - Math.max(0,timeLeft)));
  location.href = 'resultados.html';
}

document.addEventListener('keydown', (e)=>{ if(e.key && e.key.toLowerCase()==='p'){ paused = !paused; if(pauseBtn) pauseBtn.textContent = paused ? 'Reanudar' : 'Pausar'; } });
if (pauseBtn) pauseBtn.addEventListener('click', ()=>{ paused = !paused; pauseBtn.textContent = paused ? 'Reanudar' : 'Pausar'; });
if (exitBtn) exitBtn.addEventListener('click', ()=>{ if(spawnInterval) clearInterval(spawnInterval); if(gameTimer) clearInterval(gameTimer); location.href='bienvenida.html'; });
if (logoutBtn) logoutBtn.addEventListener('click', ()=>{
  // limpiar sesión y volver a login
  if (spawnInterval) clearInterval(spawnInterval);
  if (gameTimer) clearInterval(gameTimer);
  try { sessionStorage.clear(); } catch (e) {}
  try { localStorage.removeItem('usuarioActivo'); localStorage.removeItem('nivel'); } catch (e) {}
  location.href = 'index.html';
});

document.addEventListener('DOMContentLoaded', startGame);