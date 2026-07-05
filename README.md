# 🌱 AgroMonitor Lite

Sistema Inteligente de Monitoreo Agrícola desarrollado como proyecto académico.

---

## 📌 Descripción

AgroMonitor Lite es una aplicación web desarrollada con HTML, CSS, JavaScript y Bootstrap que permite administrar sensores agrícolas y registrar las lecturas obtenidas durante el monitoreo de cultivos.

Toda la información se almacena localmente mediante **LocalStorage**, por lo que no requiere base de datos ni servidor.

---

# Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 5.3
- Bootstrap Icons
- LocalStorage

---

# Funcionalidades

## Inicio de sesión

- Inicio de sesión simple.
- Almacena la sesión del usuario.
- Protección de páginas.
- Cierre de sesión.

---

## Dashboard

Muestra información general del sistema.

- Total de sensores.
- Sensores activos.
- Total de lecturas.
- Últimas cinco lecturas registradas.

---

## Gestión de Sensores

Permite administrar los sensores.

Funciones:

- Registrar sensor.
- Editar sensor.
- Eliminar sensor.
- Buscar sensor.
- Almacenamiento en LocalStorage.

Cada sensor contiene:

- Código
- Nombre
- Tipo
- Ubicación
- Estado

---

## Gestión de Lecturas

Permite registrar lecturas de sensores.

Información registrada:

- Sensor
- Valor
- Fecha
- Hora

Las lecturas quedan almacenadas en LocalStorage.

---

# Estructura del proyecto

```
AgroMonitor-Lite/

│

├── index.html

├── dashboard.html

├── sensores.html

├── lecturas.html

│

├── css/

│ └── estilos.css

│

├── js/

│ ├── login.js

│ ├── dashboard.js

│ ├── sensores.js

│ └── lecturas.js

│

├── img/

│ ├── logo.png

│ └── favicon.png

│

└── README.md
```

---

# Cómo ejecutar el proyecto

1. Descargar el proyecto.

2. Abrir la carpeta en Visual Studio Code.

3. Instalar la extensión **Live Server**.

4. Ejecutar **index.html** con Live Server.

5. Iniciar sesión.

---

# Casos de prueba

## Caso 1

Registrar un sensor.

Resultado esperado:

El sensor queda almacenado correctamente.

---

## Caso 2

Editar un sensor.

Resultado esperado:

La información del sensor se actualiza correctamente.

---

## Caso 3

Registrar una lectura.

Resultado esperado:

La lectura queda registrada y aparece en el Dashboard.

---

# Autor

Kevin David Perdomo León

Tecnólogo ADSI - SENA

Estudiante de Ingeniería de Sistemas

2026