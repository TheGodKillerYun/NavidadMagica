document.getElementById('formulario-contacto').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que el formulario se envíe de forma tradicional

    // 1. Obtener los datos del formulario
    const datosContacto = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value,
        asunto: document.getElementById('asunto').value,
        mensaje: document.getElementById('mensaje').value,
        fechaEnvio: new Date().toLocaleString()
    };

    // 2. Guardar los datos en localStorage (como una cadena JSON)
    // Se usa el email como clave para que sea único
    localStorage.setItem(`contacto_${datosContacto.email}`, JSON.stringify(datosContacto));

    // Opcional: limpiar el formulario
    this.reset();

    // Mostrar mensaje de éxito
    const mensajeExito = document.getElementById('mensaje-exito');
    mensajeExito.classList.remove('d-none');
    
    // Opcional: Ocultar el mensaje después de 5 segundos
    setTimeout(() => {
        mensajeExito.classList.add('d-none');
    }, 5000);

    // Ejemplo para ver los datos guardados en la consola:
    console.log("Datos guardados en localStorage:", datosContacto);
    // Para recuperar: localStorage.getItem('contacto_[email]');
});