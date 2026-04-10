document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formPresupuesto");
  const producto = document.getElementById("producto");
  const plazo = document.getElementById("plazo");
  const extras = document.querySelectorAll(".extra");
  const resultado = document.getElementById("presupuestoFinal");
  const resultadoInput = document.getElementById("presupuestoOculto");
  const mensajeExito = document.getElementById("mensajeExito");
  const btnReset = document.getElementById("btnReset");

  if (!formulario) return;

  function calcularPresupuesto() {
    const precioProducto = parseFloat(producto.value) || 0;
    const dias = parseInt(plazo.value, 10) || 0;

    let totalExtras = 0;
    extras.forEach((extra) => {
      if (extra.checked) {
        totalExtras += parseFloat(extra.value);
      }
    });

    let total = precioProducto + totalExtras;

    if (dias > 0 && dias <= 10) {
      total -= total * 0.10;
    } else if (dias > 10 && dias <= 20) {
      total -= total * 0.05;
    }

    resultado.textContent = `${total.toFixed(2)} €`;
    resultadoInput.value = `${total.toFixed(2)} €`;
  }

  producto.addEventListener("change", calcularPresupuesto);
  plazo.addEventListener("input", calcularPresupuesto);

  extras.forEach((extra) => {
    extra.addEventListener("change", calcularPresupuesto);
  });

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    mensajeExito.style.display = "none";

    if (validarFormularioContacto()) {
      calcularPresupuesto();
      mensajeExito.style.display = "block";
    }
  });

  btnReset.addEventListener("click", () => {
    setTimeout(() => {
      limpiarErrores();
      resultado.textContent = "0.00 €";
      resultadoInput.value = "";
      mensajeExito.style.display = "none";
    }, 0);
  });

  calcularPresupuesto();
});