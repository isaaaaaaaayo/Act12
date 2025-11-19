

// Cargar datos previos
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
let total = parseInt(localStorage.getItem("total")) || 0;

// Mostrar datos previos al cargar la página
document.getElementById("total").textContent = total;
actualizarHistorial();

function agregarDinero() {
    let cantidad = parseInt(document.getElementById("cantidadAgregar").value);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida.");
        return;
    }

    total += cantidad;

    let movimiento = `+${cantidad} pesos ahorrados`;
    movimientos.push(movimiento);

    guardarDatos();
    mostrarTicket(movimiento);
    actualizarHistorial();
}

function retirarDinero() {
    let cantidad = parseInt(document.getElementById("cantidadRetirar").value);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida.");
        return;
    }

    if (cantidad > total) {
        alert("No tienes suficiente saldo para retirar.");
        return;
    }

    total -= cantidad;

    let movimiento = `-${cantidad} pesos retirados`;
    movimientos.push(movimiento);

    guardarDatos();
    mostrarTicket(movimiento);
    actualizarHistorial();
}

function mostrarTicket(texto) {
    document.getElementById("ticketDetalle").textContent = texto;
}

// Actualizar lista visual
function actualizarHistorial() {
    let lista = document.getElementById("listaMovimientos");
    lista.innerHTML = "";

    movimientos.forEach(m => {
        let li = document.createElement("li");
        li.textContent = m;
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

// Guardar en localStorage
function guardarDatos() {
    localStorage.setItem("movimientos", JSON.stringify(movimientos));
    localStorage.setItem("total", total);
}
