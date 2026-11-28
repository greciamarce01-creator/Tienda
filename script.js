
/* =====================================
   LA TIENDITA CREATIVA
   FUNCIONES PRINCIPALES
===================================== */


/* =====================================
   1. CARRITO DE COMPRAS
===================================== */

let carrito = [];

const botonesCarrito = document.querySelectorAll(".agregar-carrito");

const contadorCarrito = document.getElementById("contadorCarrito");

const botonCarrito = document.getElementById("botonCarrito");


/* AGREGAR PRODUCTOS */

botonesCarrito.forEach(boton => {

    boton.addEventListener("click", () => {

        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio);

        const productoExistente = carrito.find(
            producto => producto.nombre === nombre
        );

        if (productoExistente) {
            productoExistente.cantidad++;
        } else {
            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });
        }

        actualizarCarrito();

        alert(nombre + " se agregó al carrito.");

    });

});


/* ACTUALIZAR CONTADOR */

function actualizarCarrito() {

    const cantidadTotal = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    contadorCarrito.textContent = cantidadTotal;

}


/* MOSTRAR CARRITO */

botonCarrito.addEventListener("click", () => {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío.");

        return;

    }

    let resumen = "TU CARRITO DE COMPRAS\n\n";

    let total = 0;

    carrito.forEach(producto => {

        const subtotal = producto.precio * producto.cantidad;

        resumen += producto.nombre +
            " x" + producto.cantidad +
            " - $" + subtotal.toFixed(2) + "\n";

        total += subtotal;

    });

    resumen += "\nTOTAL: $" + total.toFixed(2);

    alert(resumen);

});


/* =====================================
   2. BUSCADOR DE PRODUCTOS
===================================== */

const buscador = document.getElementById("buscador");

const productos = document.querySelectorAll(".producto");


buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();

    productos.forEach(producto => {

        const nombre = producto.dataset.nombre.toLowerCase();

        producto.style.display = nombre.includes(texto)
            ? ""
            : "none";

    });

});


/* =====================================
   3. FILTRO POR CATEGORÍAS
===================================== */

const filtroCategoria = document.getElementById("filtroCategoria");


filtroCategoria.addEventListener("change", () => {

    const categoriaSeleccionada = filtroCategoria.value;

    productos.forEach(producto => {

        const categoria = producto.dataset.categoria;

        const coincide =
            categoriaSeleccionada === "todos" ||
            categoria === categoriaSeleccionada;

        producto.style.display = coincide ? "" : "none";

    });

});


/* =====================================
   4. FORMULARIO DE CONTACTO
===================================== */

const formularioContacto =
    document.getElementById("formularioContacto");


formularioContacto.addEventListener("submit", evento => {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    const correo = document.getElementById("correo").value.trim();

    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {

        alert("Por favor, completa todos los campos.");

        return;

    }

    alert(
        "¡Gracias por escribirnos, " +
        nombre +
        "! Tu mensaje ha sido registrado en esta demostración."
    );

    formularioContacto.reset();

});


/* =====================================
   5. BOTÓN VOLVER ARRIBA
===================================== */

const volverArriba = document.getElementById("volverArriba");


window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        volverArriba.style.display = "block";

    } else {

        volverArriba.style.display = "none";

    }

});


volverArriba.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================
   6. CONTADOR DE VISITAS
===================================== */

let visitas = Number(localStorage.getItem("visitasTienda")) || 0;

visitas++;

localStorage.setItem("visitasTienda", visitas);

console.log("Visitas a La Tiendita Creativa: " + visitas);


/* =====================================
   7. MENSAJE DE BIENVENIDA
===================================== */

console.log("¡Bienvenido a La Tiendita Creativa!");

console.log("Gracias por visitar nuestra tienda.");
