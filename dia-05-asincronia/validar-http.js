async function obtenerPostConValidacion(id) {
    const url = `https://jsonplaceholder.typicode.com/posts/${id}`;

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error(`La API respondió con estado ${respuesta.status} para el post ${id}`);
        }

        const datos = await respuesta.json();
        console.log("Post obtenido correctamente:", datos.title);
    } catch (error) {
        console.error("Ocurrió un problema:", error.message);
    }
}

obtenerPostConValidacion(1);
obtenerPostConValidacion(999999);