
let productos = [
    { id: 1, nombre: "Producto 1", precio: 12 },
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

function agregarProducto() {
    const nombre = document.getElementById("nombre").value.trim();
    const precio = parseFloat(document.getElementById("precio").value);


}

