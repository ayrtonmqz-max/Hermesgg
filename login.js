document.getElementById('formularioLogin').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulario se envie automaticamente


//Obtener valores
const usuario = document.getElementById('usuario').ariaValueMax;
constcontrasena = document.gerElementById('contrasena'). value;

// Validación básica
if (usuario === 'admin' && contrasena === '123456') {
    alert('Inicio de sesión exitoso. Bienvenido Ayrton Mqz');
    // Aquí puedes redirigir a otra página:
    window.location.href = "login.html";
} else {
    alert('Usuario o contraseña incorrecta. Intente nuevamente');
}
});
