let selectedRole = null;

// Seleccionar rol
function selectRole(role) {
    selectedRole = role;

    document.querySelectorAll('.card').forEach(card => {
        card.classList.remove('selected');
    });

    const selectedText = role === 'teacher' ? 'Maestro' : 'Estudiante';
    const badgeColor = role === 'teacher' ? '#ff0000' : '#1a1a1a';

    if (role === 'teacher') {
        document.querySelector('.teacher-card').classList.add('selected');
    } else {
        document.querySelector('.student-card').classList.add('selected');
    }

    document.getElementById('roleSelected').textContent = `✓ Rol seleccionado: ${selectedText}`;
    document.getElementById('roleSelected').style.color = badgeColor;
    document.getElementById('selectedRoleText').textContent = `Estás registrando o iniciando sesión como ${selectedText}`;
    document.getElementById('roleBadge').textContent = selectedText.toUpperCase();
    document.getElementById('roleBadge').style.background = badgeColor;

    updateSubmitButtons();
}

// Cambiar entre Login y Registro
function switchAuth(type) {
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });

    if (type === 'login') {
        document.querySelector('.toggle-btn:nth-child(1)').classList.add('active');
        document.getElementById('loginForm').classList.add('active');
        document.getElementById('authTitle').textContent = 'Iniciar Sesión';
    } else {
        document.querySelector('.toggle-btn:nth-child(2)').classList.add('active');
        document.getElementById('registerForm').classList.add('active');
        document.getElementById('authTitle').textContent = 'Registrarse';
    }
}

function updateSubmitButtons() {
    const buttons = document.querySelectorAll('.btn-submit');
    buttons.forEach(button => {
        button.disabled = !selectedRole;
    });
}

function setRoleMessage() {
    if (!selectedRole) {
        document.getElementById('selectedRoleText').textContent = 'Selecciona si eres docente o alumno';
        document.getElementById('roleBadge').textContent = 'SIN ROL';
        document.getElementById('roleBadge').style.background = '#555';
    }
}

// Manejar Login
async function handleLogin(event) {
    event.preventDefault();

    if (!selectedRole) {
        alert('Por favor selecciona tu rol (Maestro o Estudiante)');
        return;
    }

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password,
                role: selectedRole
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert('¡Inicio de sesión exitoso!');
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', selectedRole);
        } else {
            alert('Error: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al iniciar sesión');
    }
}

// Manejar Registro
async function handleRegister(event) {
    event.preventDefault();

    if (!selectedRole) {
        alert('Por favor selecciona tu rol (Maestro o Estudiante)');
        return;
    }

    const formData = {
        name: document.getElementById('regName').value,
        lastname: document.getElementById('regLastname').value,
        document: document.getElementById('regDocument').value,
        code: document.getElementById('regCode').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        role: selectedRole
    };

    try {
        const response = await fetch('http://localhost:3000/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            alert('¡Registro exitoso! Ya puedes iniciar sesión');
            document.getElementById('registerForm').reset();
            switchAuth('login');
        } else {
            alert('Error: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al registrarse');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    setRoleMessage();
    updateSubmitButtons();
});