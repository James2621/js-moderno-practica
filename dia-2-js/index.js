// Usamos const porque la configuración o los datos base del sistema no se reasignarán por completo
const plataforma = "TechJobs";
const anioFundacion = 2026;

// Usamos let porque el contador de postulantes activos irá cambiando durante la ejecución
let postulantesActivos = 120;

// Ojo: const NO hace que un objeto sea inmutable, solo evita que reasignes la variable.
const programador = {
  nombre: "Carlos",
  nivel: "Junior",
  tecnologias: ["JavaScript", "Git", "HTML/CSS"]
};

// Esto SÍ está permitido (modificar una propiedad interna del objeto):
programador.nivel = "Semi-Senior"; 

// Esto daría un error (reasignar la variable completa):
// programador = { nombre: "Ana" };

//console.log(programador);

// 1. Función tradicional (la forma clásica)
function calcularBonoTradicional(anios) {
    return anios * 500;
}

// 2. Arrow Function estándar (con llaves y return explícito)
const calcularBono = (anios) => {
    return anios * 500;
};

// 3. Arrow Function con RETORNO IMPLÍCITO (ideal para funciones de una sola línea)
// Nota: Si solo recibes un parámetro (anios), puedes incluso omitir los paréntesis () de los argumentos.
const calcularBonoRapido = anios => anios * 500;

//Probándolas:
/*
console.log("Bono tradicional:", calcularBonoTradicional(2));
console.log("Bono con Arrow Function:", calcularBono(3));
console.log("Bono con retorno implícito:", calcularBonoRapido(4));
*/

// Usamos el objeto 'programador' que definimos en el Paso 1
const presentarProgramador = (dev) => {
    // Aquí usamos Template Literals para armar un mensaje dinámico de varias líneas
    return `
    --- PERFIL DE PROGRAMADOR ---
    Nombre: ${dev.nombre}
    Nivel actual: ${dev.nivel.toUpperCase()}
    Tecnologías: ${dev.tecnologias.join(", ")}
    `;
};

//console.log(presentarProgramador(programador));

// Usamos el objeto 'programador' y su arreglo 'tecnologias' que ya tenemos definidos

// A. Desestructuración de Objetos
const { nombre, nivel, tecnologias } = programador;
console.log(`Nombre extraído: ${nombre}, Nivel: ${nivel}`);

// B. Desestructuración de Arreglos (extraemos las dos primeras tecnologías)
const [techPrincipal, techSecundaria] = tecnologias;
console.log(`Tecnología principal: ${techPrincipal}`);
console.log(`Tecnología secundaria: ${techSecundaria}`);