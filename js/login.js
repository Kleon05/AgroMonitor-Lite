// =====================================
// AgroMonitor Lite
// Inicio de sesión
// =====================================

const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    if (usuario === "" || password === "") {

        alert("Debe completar todos los campos.");

        return;

    }

    // Guardar sesión
    localStorage.setItem("usuario", usuario);

    // Ir al Dashboard
    window.location.href = "dashboard.html";

});