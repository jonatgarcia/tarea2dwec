export function loadJSON(path){
  return fetch(path).then(r=>{
    if(!r.ok) throw new Error('No se pudo cargar: '+path);
    return r.json();
  });
}
export function ensureUsersLoaded(path){
  if(!localStorage.getItem('usuarios_validos')){
    return loadJSON(path).then(data=>{
      localStorage.setItem('usuarios_validos', JSON.stringify(data));
      return true;
    }).catch(()=>false);
  }
  return Promise.resolve(true);
}