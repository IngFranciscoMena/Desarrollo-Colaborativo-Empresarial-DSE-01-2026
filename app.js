let productos = JSON.parse(localStorage.getItem("productos")) || [
    { id: 1, nombre: "Producto 1", precio: 10 },
    { id: 2, nombre: "Producto 2", precio: 25 },
    { id: 3, nombre: "Producto 3", precio: 40 }
];

const listaProductos = document.getElementById("listaProductos");
const formProducto = document.getElementById("formProducto");
const productoId = document.getElementById("productoId");
const nombre = document.getElementById("nombre");
const precio = document.getElementById("precio");
const modalTitulo = document.getElementById("modalTitulo");

const productoModal = new bootstrap.Modal(document.getElementById("productoModal"));

function guardarEnLocalStorage() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function limpiarFormulario() {
    productoId.value = "";
    nombre.value = "";
    precio.value = "";
}

function renderizarProductos() {
    listaProductos.innerHTML = "";

    if (productos.length === 0) {
        listaProductos.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted py-4">
                    No hay productos registrados
                </td>
            </tr>
        `;
        return;
    }

    productos.forEach((producto) => {
        listaProductos.innerHTML += `
            <tr>
                <td>${producto.id}</td>
                <td>${producto.nombre}</td>
                <td>$${parseFloat(producto.precio).toFixed(2)}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-primary rounded-pill me-2" onclick="editarProducto(${producto.id})">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="eliminarProducto(${producto.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

function abrirModalNuevo() {
    limpiarFormulario();
    modalTitulo.textContent = "Nuevo producto";
    productoModal.show();
}

formProducto.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombreValor = nombre.value.trim();
    const precioValor = parseFloat(precio.value);

    if (nombreValor === "" || isNaN(precioValor) || precioValor < 0) {
        Swal.fire({
            icon: "warning",
            title: "Datos inválidos",
            text: "Ingresa un nombre válido y un precio mayor o igual a 0."
        });
        return;
    }

    if (productoId.value === "") {
        const nuevoId = productos.length > 0
            ? Math.max(...productos.map(p => p.id)) + 1
            : 1;

        productos.push({
            id: nuevoId,
            nombre: nombreValor,
            precio: precioValor
        });

        guardarEnLocalStorage();
        renderizarProductos();
        limpiarFormulario();
        productoModal.hide();

        Swal.fire({
            icon: "success",
            title: "Producto guardado",
            text: "El producto fue agregado correctamente."
        });
    } else {
        const id = parseInt(productoId.value);
        const indice = productos.findIndex(p => p.id === id);

        if (indice !== -1) {
            productos[indice].nombre = nombreValor;
            productos[indice].precio = precioValor;

            guardarEnLocalStorage();
            renderizarProductos();
            limpiarFormulario();
            productoModal.hide();

            Swal.fire({
                icon: "success",
                title: "Producto actualizado",
                text: "Los cambios se guardaron correctamente."
            });
        }
    }
});

function editarProducto(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    productoId.value = producto.id;
    nombre.value = producto.nombre;
    precio.value = producto.precio;

    modalTitulo.textContent = "Editar producto";
    productoModal.show();
}

function eliminarProducto(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    Swal.fire({
        title: "¿Eliminar producto?",
        text: `Se eliminará "${producto.nombre}"`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        confirmButtonColor: "#dc3545"
    }).then((result) => {
        if (result.isConfirmed) {
            productos = productos.filter(p => p.id !== id);
            guardarEnLocalStorage();
            renderizarProductos();

            Swal.fire({
                icon: "success",
                title: "Eliminado",
                text: "El producto fue eliminado correctamente."
            });
        }
    });
}

renderizarProductos();