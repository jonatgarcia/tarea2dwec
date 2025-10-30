const nivelSelect = document.getElementById('nivel');
const startBtn = document.getElementById('startGameBtn');
const userLabel = document.getElementById('userBadge');

document.addEventListener('DOMContentLoaded', ()=>{
  // buscar usuarioActivo en localStorage (login.js lo guarda ahí)
  let u = null;
  try {
    const raw = localStorage.getItem('usuarioActivo') || sessionStorage.getItem('usuarioActivo');
    if (raw) {
      u = typeof raw === 'string' ? JSON.parse(raw) : raw;
    }
  } catch (e) {
    // si parsing falla, usar el valor tal cual
    u = localStorage.getItem('usuarioActivo') || sessionStorage.getItem('usuarioActivo');
  }

  if (!u) {
    location.href = 'index.html';
    return;
  }

  // mostrar nombre de usuario si hay etiqueta
  if (userLabel) {
    userLabel.textContent = (u.usuario || u.nombre || u) + '';
  }
  // botón cerrar sesión
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      // limpiar datos de sesión
      try { sessionStorage.clear(); } catch (e) {}
      try { localStorage.removeItem('usuarioActivo'); localStorage.removeItem('nivel'); } catch (e) {}
      location.href = 'index.html';
    });
  }
});

if (startBtn) {
  startBtn.addEventListener('click', ()=>{
    const nivel = nivelSelect ? nivelSelect.value : 'principiante';
    // guardar nivel en localStorage según el flujo requerido
    localStorage.setItem('nivel', nivel);
    location.href = 'juego.html';
  });
}
