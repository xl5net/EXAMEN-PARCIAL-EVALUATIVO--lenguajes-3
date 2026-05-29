document.getElementById("inscripcionFormulario").addEventListener("submit", function(event){
    event.preventDefault();
    limpiarMensajes();

    let nombreValido= validarNombre();
    let fechaValida= validarFecha();
    let dniValido= validarDni();

    if(nombreValido && fechaValida && dniValido){
        document.getElementById("mensaje-exito").textContent= "inscripcion realizada con exito."
        document.getElementById('botonPreguntas').removeAttribute('hidden');
    }

});

function limpiarMensajes(){
    document.getElementById("nombre-error").textContent= ""
    document.getElementById("dni-error").textContent= ""
    document.getElementById("fechaDeNacimiento-error").textContent= ""
    document.getElementById("mensaje-exito").textContent= ""
}

function validarNombre(){
    let nombre= document.getElementById("nombre").value.trim();
    let regex_nombre= /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    let error_nombre= document.getElementById("nombre-error");

    if(nombre.length <3){
        error_nombre.textContent= "el nombre debe tener almenos 3 caracteres.";
        return false;
    }

    if(!regex_nombre.test(nombre)){
        error_nombre.textContent= "el nombre solo debe contener letras."
        return false;
    }
    return true;

}

function validarFecha(){
    let fechaInput= document.getElementById("fechaDeNacimiento").value;
    let error_fecha= document.getElementById("fechaDeNacimiento-error");

    if(!fechaInput){
        error_fecha.textContent= "debe ingresar una fecha de nacimiento";
        return false;
    }

    let fechaDeNacimiento= new Date(fechaInput);
    let hoy= new Date();
    let edad= hoy.getFullYear()- fechaDeNacimiento.getFullYear();

    if(edad < 18){
        error_fecha.textContent= "debe ser mayor de 18 años para inscribirce."
        return false;
    }
    return true;
}

function validarDni(){
    let dni= document.getElementById("dni").value.trim();
    let regex_dni= /^\d{8}$/;
    let error_dni= document.getElementById("dni-error");

    if(!regex_dni.test(dni)){
        error_dni.textContent= "el DNI debe contener exactamente 8 numeros."
        return false;
    }
    return true;
}


document.getElementById('botonPreguntas').addEventListener('click', function() {
    let preguntas = ["¿Cuáles son tus lenguajes de programación favoritos?","¿Tienes experiencia previa en desarrollo web?","¿Cuáles son tus expectativas para este curso?"];
    
    let contenedor = document.getElementById('respuestas');
    contenedor.innerHTML = ''; 
    
    let htmlContenedor = "<h4> respuestas:</h4><ul>";
    let completado = true;

    for (let i = 0; i < preguntas.length; i++) {
        let respuesta = prompt(preguntas[i]);
        
        if (respuesta === null || respuesta.trim() === "") {
            htmlContenedor += `<li><strong>${preguntas[i]}</strong><br><em>pregunta saltada o cancelada.</em></li>`;
            completado = false;
            break; 
        } else {
            htmlContenedor += `<li><strong>${preguntas[i]}</strong><br>${respuesta}</li>`;
        }
    }

    htmlContenedor += "</ul>";
    
    if (!completado) {
        htmlContenedor += "<p class='mensaje-error'>el cuestionario se interrumpio antes de finalizar.</p>";
    } else {
        htmlContenedor += "<p class='mensaje-exito'>cuestionario completado exitosamente</p>";
    }

    contenedor.innerHTML = htmlContenedor;
});