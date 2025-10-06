document.addEventListener("DOMContentLoaded", () => {

    // ========================
    // FILTROS DE PRODUCTOS
    // ========================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productsSections = [
        document.getElementById("nutricion-products"),
        document.getElementById("proteccion-products"),
        document.getElementById("bioestimulantes-products"),
        document.getElementById("correctores-products")
    ];

    filterButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            productsSections.forEach(section => section.style.display = "none");

            if(index === 0){
                productsSections.forEach(section => section.style.display = "grid");
            } else {
                productsSections[index - 1].style.display = "grid";
            }
        });
    });

    // ========================
    // SCROLL SUAVE Y MENU ACTIVO
    // ========================
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");
    const header = document.getElementById("mainHeader");

    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            if(target){
                const offsetTop = target.offsetTop - header.offsetHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth"
                });
            }
        });
    });

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - header.offsetHeight - 50;
            if(scrollY >= sectionTop){
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if(link.getAttribute("href") === `#${current}`){
                link.classList.add("active");
            }
        });
    });

    // ========================
    // FORMULARIO DE CONTACTO
    // ========================
    const form = document.getElementById("contactForm");

    // Creamos el modal dinámicamente
    let modal = document.createElement("div");
    modal.id = "successModal";
    modal.style.display = "none";
    modal.style.position = "fixed";
    modal.style.top = "0";
    modal.style.left = "0";
    modal.style.width = "100%";
    modal.style.height = "100%";
    modal.style.backgroundColor = "rgba(0,0,0,0.5)";
    modal.style.justifyContent = "center";
    modal.style.alignItems = "center";
    modal.style.zIndex = "1000";
    modal.innerHTML = `<p style="background:#fff;padding:20px 30px;border-radius:8px;box-shadow:0 0 10px rgba(0,0,0,0.3);font-size:1.1em;"></p>`;
    document.body.appendChild(modal);

    if(form){
        form.addEventListener("submit", e => {
            e.preventDefault();

            const nombre = document.getElementById("nombre");
            const email = document.getElementById("email");
            const telefono = document.getElementById("telefono");
            const tema = document.getElementById("tema");
            const mensaje = document.getElementById("mensaje");

            const errores = {
                nombre: document.getElementById("nombreError"),
                email: document.getElementById("emailError"),
                telefono: document.getElementById("telefonoError"),
                tema: document.getElementById("temaError"),
                mensaje: document.getElementById("mensajeError")
            };

            Object.values(errores).forEach(e => e.style.display = "none");

            let isValid = true;
            const emailRegex = /@/; // Cualquier correo que tenga @

            if(!nombre.value.trim()){
                errores.nombre.textContent = "Por favor, ingresa tu nombre.";
                errores.nombre.style.display = "block";
                isValid = false;
            }

            if(!email.value.trim()){
                errores.email.textContent = "Por favor, ingresa tu correo.";
                errores.email.style.display = "block";
                isValid = false;
            } else if(!emailRegex.test(email.value)){
                errores.email.textContent = "Correo inválido, debe contener @.";
                errores.email.style.display = "block";
                isValid = false;
            }

            if(!telefono.value.trim()){
                errores.telefono.textContent = "Por favor, ingresa tu teléfono.";
                errores.telefono.style.display = "block";
                isValid = false;
            } else if(telefono.value.length < 9){
                errores.telefono.textContent = "El teléfono debe tener al menos 9 dígitos.";
                errores.telefono.style.display = "block";
                isValid = false;
            }

            if(!tema.value){
                errores.tema.textContent = "Por favor, selecciona un tema.";
                errores.tema.style.display = "block";
                isValid = false;
            }

            if(!mensaje.value.trim()){
                errores.mensaje.textContent = "Por favor, escribe tu mensaje.";
                errores.mensaje.style.display = "block";
                isValid = false;
            }

            if(isValid){
                modal.querySelector("p").textContent = "¡Mensaje registrado correctamente!";
                modal.style.display = "flex";

                setTimeout(() => {
                    modal.style.display = "none";
                }, 4000);

                form.reset();
            }
        });
    }

});
