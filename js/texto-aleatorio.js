

 // Función independiente que genera el número aleatorio entre 501 y 600
const obtener = () => {
    return Math.floor(Math.random() * (600 - 501 + 1)) + 501;
};

// Referencias a los elementos del HTML
const boton = document.getElementById("calcular");
const inputNumero = document.getElementById("numero");
const resultado = document.getElementById("resultado");

// Evento que conecta la interacción del usuario con la lógica
boton.addEventListener("click", () => {
    const valorUsuario = inputNumero.value;
    const numeroAleatorio = obtener();
    
    // Mostramos el número que el usuario puso y el número aleatorio generado
    resultado.textContent = `Tu número: ${valorUsuario} | Aleatorio: ${numeroAleatorio}`;
});