//======================================
// AgroMonitor Lite
// Dashboard
//======================================

// Verificar sesión
const usuario = localStorage.getItem("usuario");

if (!usuario) {
    window.location.href = "index.html";
}

// Mostrar usuario
document.getElementById("usuarioActual").textContent =
"Bienvenido, " + usuario;

// Obtener datos
const sensores =
JSON.parse(localStorage.getItem("sensores")) || [];

const lecturas =
JSON.parse(localStorage.getItem("lecturas")) || [];

// Tarjetas
document.getElementById("totalSensores").textContent =
sensores.length;

document.getElementById("sensoresActivos").textContent =
sensores.filter(sensor => sensor.estado === "Activo").length;

document.getElementById("totalLecturas").textContent =
lecturas.length;

//=============================
// Mostrar últimas lecturas
//=============================

const tabla =
document.getElementById("tablaLecturas");

function cargarTabla(){

    tabla.innerHTML = "";

    if(lecturas.length === 0){

        tabla.innerHTML = `
            <tr>

                <td colspan="4" class="text-center">

                    No existen registros.

                </td>

            </tr>
        `;

        return;

    }

    const ultimas = lecturas.slice(-5).reverse();

    ultimas.forEach(lectura=>{

        tabla.innerHTML += `

            <tr>

                <td>${lectura.sensor}</td>

                <td>${lectura.valor}</td>

                <td>${lectura.fecha}</td>

                <td>${lectura.hora}</td>

            </tr>

        `;

    });

}

cargarTabla();

//=============================
// Cerrar sesión
//=============================

function cerrarSesion(){

    localStorage.removeItem("usuario");

    window.location.href = "index.html";

}