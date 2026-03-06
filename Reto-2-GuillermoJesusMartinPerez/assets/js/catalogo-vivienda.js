/*
  NextHome — catalogo-vivienda.js (versión simple)
  - Filtra 3 viviendas (por ahora)
  - Actualiza mensaje de resultados
  - Oculta paginación (no hace falta con 3 tarjetas)
*/

$(function () {
  // ===== Menú responsive =====
  $(".js-nav-toggle").on("click", function () {
    const $nav = $(".js-nav");
    const isOpen = $nav.toggleClass("is-open").hasClass("is-open");
    $(this).attr("aria-expanded", String(isOpen));
  });

  $(".js-nav .nav__link").on("click", function () {
    $(".js-nav").removeClass("is-open");
    $(".js-nav-toggle").attr("aria-expanded", "false");
  });

  const $items = $(".js-item");
  const $msg = $("#catalogMsg");
  const $pagination = $("#pagination");

  function applyFilter() {
    const ubicacion = $("#ubicacion").val();
    const tipo = $("#tipo").val();
    const precioMax = Number($("#precioMax").val() || 0);

    let visibles = 0;

    $items.each(function () {
      const $it = $(this);
      const itUbic = $it.data("ubicacion");
      const itTipo = $it.data("tipo");
      const itPrecio = Number($it.data("precio") || 0);

      const okUbic = !ubicacion || itUbic === ubicacion;
      const okTipo = !tipo || itTipo === tipo;
      const okPrecio = !precioMax || itPrecio <= precioMax;

      const show = okUbic && okTipo && okPrecio;
      $it.toggle(show);
      if (show) visibles++;
    });

    // Mensaje
    if (visibles === 0) {
      $msg.text("No se han encontrado resultados con esos filtros.").css("color", "#EB5757");
    } else if (visibles === 1) {
      $msg.text("1 resultado encontrado.").css("color", "#27AE60");
    } else {
      $msg.text(`${visibles} resultados encontrados.`).css("color", "#27AE60");
    }

    // Con 3 tarjetas no paginamos
    if ($pagination.length) $pagination.attr("hidden", true);
  }

  // Submit buscador
  $("#catalogSearch").on("submit", function (e) {
    e.preventDefault();
    applyFilter();
  });

  // Primer render
  applyFilter();
});
