// ======================================
// AgroMonitor Lite
// Gestión de Sensores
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

let indiceEdicion = -1;

const codigo = document.getElementById("codigo");
const nombre = document.getElementById("nombre");
const tipo = document.getElementById("tipo");
const ubicacion = document.getElementById("ubicacion");
const estado = document.getElementById("estado");

const btnGuardar = document.getElementById("btnGuardar");
const buscar = document.getElementById("buscar");
const tabla = document.getElementById("tablaSensores");

const mensaje = document.getElementById("mensaje");

//------------------------------
// Mensajes
//------------------------------

function mostrarMensaje(texto, tipoMensaje = "success") {

    mensaje.innerHTML = `

    <div class="alert alert-${tipoMensaje} alert-dismissible fade show">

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
// Mostrar sensores
//------------------------------

function mostrarSensores(lista = sensores){

    tabla.innerHTML = "";

    if(lista.length === 0){

        tabla.innerHTML = `

        <tr>

            <td colspan="6" class="text-center">

                No hay sensores registrados.

            </td>

        </tr>

        `;

        return;

    }

    lista.forEach(sensor=>{

        const index = sensores.findIndex(
            s => s.codigo === sensor.codigo
        );

        tabla.innerHTML += `

        <tr>

            <td>${sensor.codigo}</td>

            <td>${sensor.nombre}</td>

            <td>${sensor.tipo}</td>

            <td>${sensor.ubicacion}</td>

            <td>

                ${
                    sensor.estado==="Activo"

                    ?

                    '<span class="badge bg-success">Activo</span>'

                    :

                    sensor.estado==="Mantenimiento"

                    ?

                    '<span class="badge bg-warning text-dark">Mantenimiento</span>'

                    :

                    '<span class="badge bg-danger">Inactivo</span>'

                }

            </td>

            <td>

                <button
                    class="btn btn-warning btn-sm"
                    onclick="editarSensor(${index})">

                    <i class="bi bi-pencil"></i>

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="eliminarSensor(${index})">

                    <i class="bi bi-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

//------------------------------
// Guardar / Actualizar
//------------------------------

btnGuardar.addEventListener("click",()=>{

    if(

        codigo.value.trim()==="" ||

        nombre.value.trim()==="" ||

        ubicacion.value.trim()===""

    ){

        mostrarMensaje(
            "Complete todos los campos.",
            "warning"
        );

        return;

    }

    // ACTUALIZAR

    if(indiceEdicion !== -1){

        sensores[indiceEdicion].nombre = nombre.value.trim();
        sensores[indiceEdicion].tipo = tipo.value;
        sensores[indiceEdicion].ubicacion = ubicacion.value.trim();
        sensores[indiceEdicion].estado = estado.value;

        localStorage.setItem(
            "sensores",
            JSON.stringify(sensores)
        );

        indiceEdicion = -1;

        codigo.disabled = false;

        btnGuardar.innerHTML = `

            <i class="bi bi-floppy"></i>

            Guardar

        `;

        limpiarFormulario();

        mostrarSensores();

        mostrarMensaje(
            "Sensor actualizado correctamente."
        );

        return;

    }

    // VALIDAR CÓDIGO

    const existe = sensores.some(

        sensor => sensor.codigo === codigo.value.trim()

    );

    if(existe){

        mostrarMensaje(
            "El código ya existe.",
            "danger"
        );

        return;

    }

    // NUEVO SENSOR

    const nuevoSensor = {

        codigo: codigo.value.trim(),

        nombre: nombre.value.trim(),

        tipo: tipo.value,

        ubicacion: ubicacion.value.trim(),

        estado: estado.value

    };

    sensores.push(nuevoSensor);

    localStorage.setItem(

        "sensores",

        JSON.stringify(sensores)

    );

    limpiarFormulario();

    mostrarSensores();

    mostrarMensaje(
        "Sensor registrado correctamente."
    );

});

//------------------------------
// Editar
//------------------------------

function editarSensor(index){

    indiceEdicion = index;

    const sensor = sensores[index];

    codigo.value = sensor.codigo;
    nombre.value = sensor.nombre;
    tipo.value = sensor.tipo;
    ubicacion.value = sensor.ubicacion;
    estado.value = sensor.estado;

    codigo.disabled = true;

    btnGuardar.innerHTML = `

        <i class="bi bi-check-circle"></i>

        Actualizar

    `;

}//------------------------------
// Eliminar
//------------------------------

function eliminarSensor(index){

    const confirmar = confirm(
        "¿Está seguro de eliminar este sensor?"
    );

    if(!confirmar){
        return;
    }

    sensores.splice(index,1);

    localStorage.setItem(
        "sensores",
        JSON.stringify(sensores)
    );

    mostrarSensores();

    mostrarMensaje(
        "Sensor eliminado correctamente.",
        "danger"
    );

}

//------------------------------
// Limpiar formulario
//------------------------------

function limpiarFormulario(){

    codigo.value = "";
    nombre.value = "";
    ubicacion.value = "";

    tipo.selectedIndex = 0;
    estado.selectedIndex = 0;

    codigo.disabled = false;

    indiceEdicion = -1;

    btnGuardar.innerHTML = `

        <i class="bi bi-floppy"></i>

        Guardar

    `;

}

//------------------------------
// Buscar
//------------------------------

buscar.addEventListener("keyup",()=>{

    const texto = buscar.value.toLowerCase().trim();

    const filtrados = sensores.filter(sensor=>

        sensor.codigo.toLowerCase().includes(texto)

        ||

        sensor.nombre.toLowerCase().includes(texto)

        ||

        sensor.tipo.toLowerCase().includes(texto)

        ||

        sensor.ubicacion.toLowerCase().includes(texto)

        ||

        sensor.estado.toLowerCase().includes(texto)

    );

    mostrarSensores(filtrados);

});

//------------------------------
// Cerrar sesión
//------------------------------

function cerrarSesion(){

    localStorage.removeItem("usuario");

    window.location.href = "index.html";

}

//------------------------------
// Inicializar
//------------------------------

mostrarSensores();