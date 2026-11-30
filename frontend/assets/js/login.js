document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Evitar que el formulario recargue la página

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                const url = `${API_BASE_URL}/api/usuarios/login`;
                
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ correo: email, contrasena: password })
                });

                const data = await response.json();

                if (response.ok) {
                    // Guardar los datos del usuario
                    localStorage.setItem('usuario', JSON.stringify(data.usuario));
                    localStorage.setItem('token', data.token);
                    
                    alert('¡Inicio de sesión exitoso! Bienvenido ' + data.usuario.nombres);

                    // Redireccionar según el ROL
                    if (data.usuario.rol && data.usuario.rol.toLowerCase().includes('admin')) {
                        window.location.href = 'admin.html';
                    } else {
                        window.location.href = 'inicio.html';
                    }
                } else {
                    // Mostrar error
                    alert('Error: ' + data.mensaje);
                }
            } catch (error) {
                console.error('Error al iniciar sesión:', error);
                alert('Error al conectar con el servidor. Inténtalo más tarde.');
            }
        });
    }
});
