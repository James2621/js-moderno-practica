async function mostrarResumenUsuario(id) {
    const url = `https://jsonplaceholder.typicode.com/users/${id}`;

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status} al consultar el usuario ${id}`);
        }

        const {
            name,
            email,
            company: { name: nombreEmpresa },
            address: { city }
        } = await respuesta.json();

        console.log(
            `Usuario: ${name} | Correo: ${email} | Ciudad: ${city} | Empresa: ${nombreEmpresa}`
        );
    } catch (error) {
        console.error("No se pudo obtener el resumen:", error.message);
    }
}

mostrarResumenUsuario(1);
mostrarResumenUsuario(999);