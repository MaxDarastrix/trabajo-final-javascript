document.addEventListener("DOMContentLoaded", () => {
  configurarMenuMovil();
  cargarNoticias();
});

function configurarMenuMovil() {
  const boton = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (!boton || !nav) return;

  boton.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

async function cargarNoticias() {
  const contenedor = document.getElementById("noticias");
  if (!contenedor) return;

  try {
    const respuesta = await fetch("data/noticias.json");
    if (!respuesta.ok) throw new Error("Error al cargar noticias");

    const noticias = await respuesta.json();

    contenedor.innerHTML = noticias.map((noticia) => `
      <article class="news-card">
        <h3>${noticia.titulo}</h3>
        <p>${noticia.descripcion}</p>
        <time>${formatearFecha(noticia.fecha)}</time>
      </article>
    `).join("");
  } catch (error) {
    contenedor.innerHTML = `
      <article class="news-card">
        <h3>No se pudieron cargar las noticias</h3>
        <p>Abre el proyecto con Live Server o GitHub Pages.</p>
      </article>
    `;
    console.error(error);
  }
}

function formatearFecha(fechaISO) {
  const fecha = new Date(fechaISO);
  if (Number.isNaN(fecha.getTime())) return "Fecha no disponible";

  return fecha.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}