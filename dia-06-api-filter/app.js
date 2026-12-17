const API_URL = "https://jsonplaceholder.typicode.com/users";

async function obtenerUsuarios() {
    
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos)) {
            throw new Error("La respuesta de la API no es un arreglo válido");
        }

        return datos;
    }

    catch (error) {
        console.error("No se pudieron obtener los usuarios:", error.message);
        return [];
    }

}

function filtrarUsuariosPorDominio(usuarios, dominioBuscado) {
    const dominioNormalizado = dominioBuscado.trim().toLowerCase();

    if (!dominioNormalizado) {
        return[];
    }

    return usuarios.filter((usuario) => {
        const correo = typeof usuario.email === "string" ? usuario.email.toLowerCase() : "";
        return correo.endsWith(dominioNormalizado);
    });
}

async function main() {
    const usuarios = await obtenerUsuarios();

    if (usuarios.length === 0) {
        console.log("No hay datos para mostrar.");
        return;
    }

    console.log(`Total de usuarios recibidos: ${usuarios.length}`);

    const filtrados = filtrarUsuariosPorDominio(usuarios, ".biz");

    console.log(`Usuarios con correo terminado en ".biz" (${filtrados.length}):`);
    filtrados.forEach(({ id, name, email, address}) => {
        const ciudad = address?.city ?? "Ciudad no disponible";
        console.log(`- [${id}] ${name} | ${email} | Ciudad: ${ciudad}`);
    });
}

main();