function validarFormulario() {

    let nombre = document.getElementById("nombre").value.trim();
    let edad = document.getElementById("edad").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let favorita = document.getElementById("favorita").value;
    let comentario = document.getElementById("comentario").value.trim();

    if(nombre === ""){
        alert("Ingrese su nombre.");
        return;
    }

    if(edad === ""){
        alert("Ingrese su edad.");
        return;
    }

    if(correo === ""){
        alert("Ingrese su correo electrónico.");
        return;
    }

    if(favorita === ""){
        alert("Seleccione una danza favorita.");
        return;
    }

    let conoceDanza =
        document.getElementById("morenada").checked ||
        document.getElementById("caporales").checked ||
        document.getElementById("diablada").checked ||
        document.getElementById("llamerada").checked ||
        document.getElementById("tinku").checked;

    if(!conoceDanza){
        alert("Seleccione al menos una danza que conozca.");
        return;
    }

    let participacion =
        document.getElementById("si").checked ||
        document.getElementById("no").checked;

    if(!participacion){
        alert("Seleccione una opción sobre su participación.");
        return;
    }

    if(comentario === ""){
        alert("Escriba un comentario.");
        return;
    }

    alert("Encuesta enviada correctamente.");
    document.getElementById("miFormulario").reset();
}