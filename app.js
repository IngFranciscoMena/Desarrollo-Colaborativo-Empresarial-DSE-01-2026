
let productos = [
    { id: 1, nombre: "Producto 1", precio: 21 },
    { id: 2, nombre: "Producto 2", precio: 25 },
    { id: 3, nombre: "Producto 3", precio: 40 }
];

//Renderizar
function renderProductos() {
    const lista = document.getElementById("listaProductos");
    lista.innerHTML = "";

    productos.forEach(producto => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${producto.nombre}
            <span>$${producto.precio}</span>
        `;
        lista.appendChild(li);
    });
}

//Agregar producto

function agregarProducto() {
    const nombre = document.getElementById("nombre").value.trim();
    const precio = parseFloat(document.getElementById("precio").value);

    // VALIDACIÓN BÁSICA
    if (nombre === "") {
        alert("El nombre no puede estar vacío");
        return;
    }

    if (isNaN(precio) || precio <= 0) {
        alert("Ingrese un precio válido");
        return;
    }

    const nuevoProducto = {
        id: productos.length + 1,
        nombre: nombre,
        precio: precio
    };

    productos.push(nuevoProducto);

    renderProductos();

    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
}

