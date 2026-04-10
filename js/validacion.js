function mostrarError(id, mensaje) {
  const campo = document.getElementById(id);
  if (campo) campo.textContent = mensaje;
}

function limpiarErrores() {
  mostrarError("errorNombre", "");
  mostrarError("errorApellidos", "");
  mostrarError("errorTelefono", "");
  mostrarError("errorEmail", "");
  mostrarError("errorCondiciones", "");
}

function validarNombre(nombre) {
  return /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{1,15}$/.test(nombre.trim());
}

function validarApellidos(apellidos) {
  return /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{1,40}$/.test(apellidos.trim());
}

function validarTelefono(telefono) {
  return /^\d{1,9}$/.test(telefono.trim());
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function validarFormularioContacto() {
  limpiarErrores();

  const nombre = document.getElementById("nombre").value;
  const apellidos = document.getElementById("apellidos").value;
  const telefono = document.getElementById("telefono").value;
  const email = document.getElementById("email").value;
  const condiciones = document.getElementById("condiciones").checked;

  let valido = true;

  if (!validarNombre(nombre)) {
    mostrarError("errorNombre", "El nombre solo puede tener letras y máximo 15 caracteres.");
    valido = false;
  }

  if (!validarApellidos(apellidos)) {
    mostrarError("errorApellidos", "Los apellidos solo pueden tener letras y máximo 40 caracteres.");
    valido = false;
  }

  if (!validarTelefono(telefono)) {
    mostrarError("errorTelefono", "El teléfono debe tener solo números y máximo 9 dígitos.");
    valido = false;
  }

  if (!validarEmail(email)) {
    mostrarError("errorEmail", "Introduce un correo válido.");
    valido = false;
  }

  if (!condiciones) {
    mostrarError("errorCondiciones", "Debes aceptar las condiciones.");
    valido = false;
  }

  return valido;
}