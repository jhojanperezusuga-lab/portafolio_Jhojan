// Seleccionamos el botón de cambio de tema
const botonTema = document.getElementById("tema");

// Evento para alternar la clase "oscuro" en el body
botonTema.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");
});