// 1. const por defecto; let para lo que cambia en la sesión
const vacante = {
    titulo: "Frontend Junior",
    salarioBaseUSD: 1200,
    stackRequerido: ["JavaScript", "Git", "HTML/CSS"]
};

let candidatosEvaluados = 0;
// 2. Arrow function con desestructuración de objeto en los parámetros y valor por defecto
const evaluarCadidato = ({ nombre, aniosExp, stack = [] }) => {
    candidatosEvaluados++;

    // 3. Desestructuración de arreglo para destacar su herramienta principal
    const [herramientaPrincipal] = stack;

    // 4. Arrow function interna con retorno implícito para calcular bono
    const calcularBono = (anios) => anios * 150;
    const salarioTotal = vacante.salarioBaseUSD + calcularBono(aniosExp);

    // 5. Template literal multilínea con interpolación y expresión condicional
    return `
    === Evaluación #${candidatosEvaluados} ===
    Candidato: ${nombre} | Puesto: ${vacante.titulo}
    Herramienta principal: ${herramientaPrincipal ?? "No especificada"}
    Salario estimado: $${salarioTotal} USD
    Estado: ${aniosExp >= 1 ? "Apto para entrevista técnica" : "Perfil en formac"}
    `;
};

const postulante = {
    nombre: "Valeria",
    aniosExp: 2,
    stack: ["JavaScript", "React", "Git"]
};

console.log(evaluarCadidato(postulante));