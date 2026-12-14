async function consultarPost(id) {
    const url = `https://jsonplaceholder.typicode.com/posts/${id}`;
    const respuesta = await fetch(url);

    console.log("Estado HTTP (status):", respuesta.status);
    console.log("¿Respuesta exitosa? (ok):", respuesta.ok);

    const datos = await respuesta.json();
    console.log("Título del post:", datos.title);
    console.log("Contenido:", datos.body);
}

consultarPost(999999);