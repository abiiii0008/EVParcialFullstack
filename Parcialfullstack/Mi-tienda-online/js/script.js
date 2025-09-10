document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Navegación Móvil 
    // ----------------------------------------------------
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Cambiar icono
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Cerrar menú al hacer clic en un enlace (solo en móvil)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) { // Asumiendo que 768px es el breakpoint móvil
                    navMenu.classList.remove('active');
                    navToggle.querySelector('i').classList.remove('fa-times');
                    navToggle.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }

    // ----------------------------------------------------
    // 2. Validación de Formularios (Contacto)
    // ----------------------------------------------------
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const messageError = document.getElementById('messageError');

        // Función para mostrar mensaje de error
        function showError(element, message, errorSpan) {
            errorSpan.textContent = message;
            errorSpan.classList.add('active');
            element.classList.add('invalid'); // Opcional: añadir clase para estilo de campo inválido
        }

        // Función para ocultar mensaje de error
        function hideError(element, errorSpan) {
            errorSpan.textContent = '';
            errorSpan.classList.remove('active');
            element.classList.remove('invalid');
        }

        // Validar Nombre
        nameInput.addEventListener('input', () => {
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'El nombre es requerido.', nameError);
            } else {
                hideError(nameInput, nameError);
            }
        });

        // Validar Email
        emailInput.addEventListener('input', () => {
            if (emailInput.value.trim() === '') {
                showError(emailInput, 'El email es requerido.', emailError);
            } else if (!emailInput.validity.valid) { // Usa la validación nativa de HTML5 para el tipo email
                showError(emailInput, 'Por favor, introduce una dirección de email válida.', emailError);
            } else {
                hideError(emailInput, emailError);
            }
        });

        // Validar Mensaje
        messageInput.addEventListener('input', () => {
            if (messageInput.value.trim() === '') {
                showError(messageInput, 'El mensaje no puede estar vacío.', messageError);
            } else if (messageInput.value.trim().length < 10) {
                showError(messageInput, 'El mensaje debe tener al menos 10 caracteres.', messageError);
            }
            else {
                hideError(messageInput, messageError);
            }
        });

        // Manejar el envío del formulario
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevenir el envío por defecto

            let isValid = true;

            // Forzar validación al enviar
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'El nombre es requerido.', nameError);
                isValid = false;
            } else {
                hideError(nameInput, nameError);
            }

            if (emailInput.value.trim() === '') {
                showError(emailInput, 'El email es requerido.', emailError);
                isValid = false;
            } else if (!emailInput.validity.valid) {
                showError(emailInput, 'Por favor, introduce una dirección de email válida.', emailError);
                isValid = false;
            } else {
                hideError(emailInput, emailError);
            }

            if (messageInput.value.trim() === '') {
                showError(messageInput, 'El mensaje no puede estar vacío.', messageError);
                isValid = false;
            } else if (messageInput.value.trim().length < 10) {
                showError(messageInput, 'El mensaje debe tener al menos 10 caracteres.', messageError);
                isValid = false;
            } else {
                hideError(messageInput, messageError);
            }

            if (isValid) {
                alert('¡Formulario enviado con éxito!');
                contactForm.reset(); // Limpiar formulario
                // Opcional: Redirigir o mostrar un mensaje de éxito más elaborado
            } else {
                alert('Por favor, corrige los errores en el formulario.');
            }
        });
    }

    // ----------------------------------------------------
    // 3. Efecto de Header al Scroll
    // ----------------------------------------------------
    const mainHeader = document.querySelector('.main-header');
    if (mainHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) { // Si el scroll es mayor a 50px
                mainHeader.style.padding = '10px 0';
                mainHeader.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
            } else {
                mainHeader.style.padding = '15px 0';
                mainHeader.style.boxShadow = '0 2px 10px var(--shadow-light)';
            }
        });
    }
});