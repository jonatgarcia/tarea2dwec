document.addEventListener("DOMContentLoaded", () => {
  // obtener el formulario
  const formulario = document.getElementById("loginForm");
  // IDs en index.html: usuario, contrasena, mensaje, cargarUsuarios
  const inputUsuario = document.getElementById("usuario");
  const inputContrasena = document.getElementById("contrasena");
  const mensaje = document.getElementById("mensaje");
  const btnCargarUsuarios = document.getElementById("cargarUsuarios");

  // botón para añadir usuarios de prueba (puede no existir)
  if (btnCargarUsuarios) {
    btnCargarUsuarios.addEventListener("click", () => {
      const usuariosPrueba = [
        { id: 1, nombre: "Iker", apellido: "Arana", usuario: "iarana", contrasena: "1234Abcd" },
        { id: 2, nombre: "Ander", apellido: "Goikoetxea", usuario: "agoikoetxea", contrasena: "5678Efgh" },
        { id: 3, nombre: "Jokin", apellido: "Olano", usuario: "jolano", contrasena: "9012Ijkl" }
      ];

      localStorage.setItem("usuarios", JSON.stringify(usuariosPrueba));
      if (mensaje) {
        mensaje.textContent = "Usuarios de prueba añadidos correctamente.";
        mensaje.style.color = "green";
      }
    });
  }

  // 1. Cargar usuarios desde JSON si no están en localStorage
  if (!localStorage.getItem("usuarios")) {
    fetch("data/usuarios.json")
      .then((res) => res.json())
      .then((data) => {
        localStorage.setItem("usuarios", JSON.stringify(data));
      })
      .catch((err) => console.error("Error cargando usuarios:", err));
  }

  // evento de login
  if (!formulario) return;

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const usuario = inputUsuario ? inputUsuario.value.trim() : "";
    const contrasena = inputContrasena ? inputContrasena.value.trim() : "";

    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuariosGuardados.find(
      (u) => u.usuario === usuario && u.contrasena === contrasena
    );

    if (usuarioEncontrado) {
      if (mensaje) {
        mensaje.textContent = "Inicio de sesión exitoso. Redirigiendo...";
        mensaje.style.color = "green";
      }
      localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));
      // guardar nombre de usuario en sessionStorage para uso durante la sesión
      try {
        sessionStorage.setItem('usuario', usuarioEncontrado.usuario);
      } catch (e) {
        // si falla, no es crítico
        console.warn('No se pudo escribir en sessionStorage:', e.message);
      }
      setTimeout(() => { window.location.href = "bienvenida.html"; }, 1000);
    } else {
      if (mensaje) {
        mensaje.textContent = "Usuario o contraseña incorrectos.";
        mensaje.style.color = "red";
      }
    }
  });
});
