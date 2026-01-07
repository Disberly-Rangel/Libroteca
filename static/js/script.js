// 1 - Alerta de "Inicio de sesión"

// Buscamos el botón que tiene la clase .btn-iniciar-sesion
const btnInicioSesion = document.querySelector('.btn-iniciar-sesion');

// Verificamos que el botón exista en el DOM antes de usarlo
if (btnInicioSesion) {
    // Escuchamos el evento "click" sobre ese botón
    btnInicioSesion.addEventListener('click', function () {
        // Cuando el usuario hace clic, mostramos la alerta solicitada
        alert('Inicio de sesión exitoso');
    });
}

// 2 - Cambiar el título según el género seleccionado

// Seleccionamos el <h2> dentro del contenedor .titulo-generos
const tituloGeneros = document.querySelector('.titulo-generos h2');

// Seleccionamos todos los enlaces de género: Ficción, Históricos, etc. (Todos tienen la clase .genero-item)
const enlacesGeneros = document.querySelectorAll('.genero-item');

// Recorremos la lista de enlaces de géneros
enlacesGeneros.forEach(function (enlace) {
    // Para cada enlace agregamos un listener de "click"
    enlace.addEventListener('click', function (evento) {
        // Evitamos que el enlace recargue la página (porque tiene href="#")
        evento.preventDefault();

        // Tomamos el texto del enlace clicado
        const textoGenero = enlace.textContent;

        // Reemplazamos el contenido del <h2> por el texto del género seleccionado
        tituloGeneros.textContent = textoGenero;
    });
});

// 3 - Cambiar botón "Rentar" a "No Disponible"

// Seleccionamos todos los botones que tienen la clase .btn-rentar
const botonesRentar = document.querySelectorAll('.btn-rentar');

// Recorremos la lista de botones
botonesRentar.forEach(function (boton) {
    // Para cada botón escuchamos el evento "click"
    boton.addEventListener('click', function () {
        // Cambiamos el texto del botón a "No Disponible"
        boton.textContent = 'No Disponible';

        //Cambia el color del boton a rojo con texto blanco
        boton.style.backgroundColor = "#9c0000ff"; // fondo rojo
        boton.style.color= "#FFFFFF"; // texto blanco

        // Deshabilitamos el botón y así el usuario no puede volver a "rentar" algo que ya no está disponible
        boton.disabled = true;
    });
});
