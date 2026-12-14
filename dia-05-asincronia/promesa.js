function buscarProductoPorId(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id <= 0) {
                reject(new Error("El ID del producto debe ser mayor que 0"));
                return;
            }

            resolve({
                id,
                nombre: "Teclado mecánico",
                precio: 180
            });
        }, 1500);
    });
}

buscarProductoPorId(1)
    .then((producto) => {
        console.log("Producto encontrado:", producto.nombre, `- S/ ${producto.precio}`);
    })
    .catch((error) => {
        console.error("Falló la búsqueda:", error.message);
    });