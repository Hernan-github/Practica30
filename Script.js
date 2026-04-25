function crearUsuario() {
    // selectores más robustos: obtener todos los inputs de texto
    const inputs = document.querySelectorAll("input[type='text']");
    const nombre = inputs[0];
    const apellido = inputs[1];

    if (!nombre || !apellido) {
        console.error('crearUsuario: no se encontraron los campos nombre/apellido');
        return;
    }

    const nomb = nombre.value.toLowerCase();
    const apell = apellido.value.toLowerCase();
    const user = nomb + '' + apell;
    const iniciales = (nombre.value.charAt(0) || '').toUpperCase() + (apellido.value.charAt(0) || '').toUpperCase();

    window.alert(`Nombre de Usuario: ${user}\nIniciales: ${iniciales}\n ya que el Nombre de Usuario = "${nombre.value}" + "${apellido.value}" en minusculas = "${user}". Iniciales = "${nombre.value.charAt(0).toUpperCase()}" + "${apellido.value.charAt(0).toUpperCase()}"`);
}

function crearBurbuja() {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    // Tamaño aleatorio
    const size = Math.random() * 40 + 10;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    // Posición horizontal aleatoria
    bubble.style.left = Math.random() * window.innerWidth + "px";

    // Duración aleatoria
    bubble.style.animationDuration = (Math.random() * 5 + 3) + "s";

    document.getElementById("bubbles").appendChild(bubble);

    // Eliminar burbuja después de animación
    setTimeout(() => {
        bubble.remove();
    }, 8000);
}

setInterval(crearBurbuja, 200);