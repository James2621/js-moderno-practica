const POKEAPI_URL = "https://pokeapi.co/api/v2/pokemon?limit=50";

async function obtenerListaPokemon() {
    
    try {
        const respuesta = await fetch(POKEAPI_URL);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos.results)) {
            throw new Error("La propiedad results no es un arreglo válido");
        }

        return datos.results;    
    }
    
    catch (error) {
        console.error("No se pudo consultar PokéAPI:", error.message);
        return [];
    }

}

function filtrarPokemonPorNombre(listaPokemon, terminoBusqueda) {
    const termino = terminoBusqueda.trim().toLowerCase();

    if (!termino) {
        return [];
    }

    return listaPokemon.filter((pokemon) => {
        const nombre = typeof pokemon.name === "string" ? pokemon.name.toLowerCase() : "";
        return nombre.includes(termino);
    });
}

async function main() {
    const pokemones = await obtenerListaPokemon();

    if (pokemones.length === 0) {
        console.log("No hay Pokémon para mostrar.");
        return;
    }

    console.log(`Total de Pokémon recibidos: ${pokemones.length}`);

    const filtrados = filtrarPokemonPorNombre(pokemones, "char");

    console.log(`Coincidencias con "char" (${filtrados.length}):`);
    filtrados.forEach(({ name, url }, indice) => {
        console.log(`${indice + 1}. ${name} -> ${url}`);
    });
}

main();