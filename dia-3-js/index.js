const preciosBase = [100, 200, 350];

const preciosConIgv = preciosBase.map((precio) => {
    return precio * 1.18;
});

//console.log(preciosConIgv);
//console.log(preciosBase);

const tareas = [
    { id: 1, titulo: "Repasar .map()", completada: false },
    { id: 2, titulo: "Hacer comit en Git", completada: false },
];

const tareasActualizadas = tareas.map((tarea) => ({
    ...tarea,
    completada: tarea.id === 1 ? true : tarea.completada,
}));

//console.log(tareas);
//console.log(tareasActualizadas);

const cursos = [
    { id: 1, titulo: "Geografía", horas: 3, modalidad: "virtual" },
    { id: 2, titulo: "Álgebra", horas: 2, modalidad: "presencial" },
    { id: 3, titulo: "Historia", horas: 4, modalidad: "virtual" },
];

const cursosActualizados = cursos.map((curso) => ({
    ...curso,
    horas: curso.id === 2 ? 5 : curso.horas,
}));

const etiquetasCursos = cursosActualizados.map(
    (curso) => `${curso.titulo} - ${curso.horas}h`
);
/*
console.log(cursos);
console.log(cursosActualizados);
console.log(etiquetasCursos);
*/

const calificaciones = [11, 16, 8, 18, 14];
const aprobados = calificaciones.filter((nota) => nota >= 14);

//console.log(aprobados);
//console.log(calificaciones);

const cursosVirtuales = cursos.filter((curso) => curso.modalidad === "virtual");
//console.log(cursosVirtuales);

const pedidos = [
    { id: 1, nombre: "hamburguesa", pagado: true },
    { id: 2, nombre: "pizza", pagado: false },
    { id: 3, nombre: "salchipapa", pagado: false },
    { id: 4, nombre: "broaster", pagado: true },
];

const pedidosPendientes = pedidos.filter((pedido) => pedido.pagado === false );
//console.log(pedidosPendientes);

const usuarios = [
    { id: 101, nombre: "Lucía", rol: "admin" },
    { id: 102, nombre: "Mateo", rol: "editor" },
    { id: 103, nombre: "Lucía", rol: "viewer" },
];

const usuarioEncontrado = usuarios.find((u) => u.nombre === "Lucía");
//console.log(usuarioEncontrado);

const inexistente = usuarios.find((u) => u.id === 999);
//console.log(inexistente);

const pedidoEncontrado = pedidos.find((pedido) => pedido.id === 4);
const nombrePedido = pedidoEncontrado?.nombre ?? "No encontrado";
//console.log(nombrePedido);

const montos = [20, 35, 15];
const total = montos.reduce((acumulador, monto) => acumulador + monto, 0);

//console.log(total);

const pedidosConPrecio = [
    { id: 1, nombre: "hambuerguesa", precio: 18, pagado: true },
    { id: 2, nombre: "pizza", precio: 25, pagado: false},
    { id: 3, nombre: "salchipapa", precio: 14, pagado: false},
];

const totalPagar = pedidosConPrecio.reduce(
    (suma, pedido) => suma + pedido.precio,
    0
);

//console.log(totalPagar);

const productos = [
    { id: 1, nombre: "laptop", precio: 1600, pagado: false },
    { id: 2, nombre: "parlantes", precio: 600, pagado: true },
    { id: 3, nombre: "televisor", precio: 1200, pagado: false },
    { id: 4, nombre: "impresora", precio: 800, pagado: true },
];

const productosPagados = productos.filter((producto) => producto.pagado === true);

const pagoProductos = productosPagados.reduce(
    (suma, producto) => suma + producto.precio,
    0
);

//console.log(pagoProductos);

// EJERCICIO INTEGRADOR

const ordenes = [
    { id: 10, cliente: "Camila", monto: 120, estado: "pagado" },
    { id: 11, cliente: "Diego", monto: 85, estado: "pendiente"},
    { id: 12, cliente: "Camila", monto: 200, estado: "pagado" },
    { id: 13, cliente: "Valeria", monto: 50, estado: "cancelado"},
    { id: 14, cliente: "Diego", monto: 150, estado: "pagado"},
];

// 1
const ordenesPagadas = ordenes.filter((orden) => orden.estado === "pagado");

// 2
const etiquetasOrdenes = ordenesPagadas.map(
    (orden) => `Orden #${orden.id} - ${orden.cliente}: S/ ${orden.monto}`
);

// 3
const ordenEncontrada = ordenes.find((orden) => orden.id === 12);
const clienteEncontrado = ordenEncontrada?.cliente ?? "Orden no encontrada";

// 4
const ingresoTotal = ordenesPagadas.reduce(
    (suma, orden) => suma + orden.monto,
    0
);

// 5
console.log(etiquetasOrdenes);
console.log(clienteEncontrado);
console.log(ingresoTotal);