// ======================================
// AgroMonitor Lite
// Gestión de Lecturas
// ======================================

//------------------------------
// Verificar sesión
//------------------------------

const usuario = localStorage.getItem("usuario");

if (!usuario) {
    window.location.href = "index.html";
}

//------------------------------
// Variables
//------------------------------

let sensores = JSON.parse(localStorage.getItem("sensores")) || [];
let lecturas = JSON.parse(localStorage.getItem("lecturas")) || [];

const sensor = document.getElementById("sensor");
const valor = document.getElementById("valor");
const btnGuardar = document.getElementById("btnGuardarLectura");
const tabla = document.getElementById("tablaLecturas");
const mensaje = document.getElementById("mensaje");

//------------------------------
// Mensajes
//------------------------------

function mostrarMensaje(texto, tipo = "success") {

    mensaje.innerHTML = `

    <div class="alert alert-${tipo} alert-dismissible fade show">

        ${texto}

        <button
            class="btn-close"
            data-bs-dismiss="alert">
        </button>

    </div>

    `;

    setTimeout(() => {

        mensaje.innerHTML = "";

    },3000);

}

//------------------------------
// Cargar sensores
//------------------------------

function cargarSensores(){

    sensor.innerHTML = "";

    if(sensores.length===0){

        sensor.innerHTML=`
            <option>
                No hay sensores registrados
            </option>
        `;

        btnGuardar.disabled=true;

        return;

    }

    sensores.forEach(s=>{

        sensor.innerHTML += `

        <option value="${s.codigo}">

            ${s.codigo} - ${s.nombre}

        </option>

        `;

    });

}

//------------------------------
// Mostrar lecturas
//------------------------------

function mostrarLecturas(){

    tabla.innerHTML="";

    if(lecturas.length===0){

        tabla.innerHTML=`

        <tr>

            <td colspan="4" class="text-center">

                No existen lecturas.

            </td>

        </tr>

        `;

        return;

    }

    const historial = lecturas.slice().reverse();

    historial.forEach(l=>{

        tabla.innerHTML += `

        <tr>

            <td>${l.sensor}</td>

            <td>${l.valor}</td>

            <td>${l.fecha}</td>

            <td>${l.hora}</td>

        </tr>

        `;

    });

}

//------------------------------
// Guardar lectura
//------------------------------

btnGuardar.addEventListener("click",()=>{

    if(valor.value===""){

        mostrarMensaje(
            "Ingrese un valor.",
            "warning"
        );

        return;

    }

    const ahora = new Date();

    const lectura={

        sensor:sensor.value,

        valor:valor.value,

        fecha:ahora.toLocaleDateString(),

        hora:ahora.toLocaleTimeString()

    };

    lecturas.push(lectura);

    localStorage.setItem(

        "lecturas",

        JSON.stringify(lecturas)

    );

    valor.value="";

    mostrarLecturas();

    mostrarMensaje(
        "Lectura registrada correctamente."
    );

});

//------------------------------
// Cerrar sesión
//------------------------------

function cerrarSesion(){

    localStorage.removeItem("usuario");

    window.location.href="index.html";

}

//------------------------------
// Inicializar
//------------------------------

cargarSensores();

mostrarLecturas();