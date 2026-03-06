$(function () {
  // ===== Menú responsive (móvil) =====
  $(".js-nav-toggle").on("click", function () {
    const $nav = $(".js-nav");
    const isOpen = $nav.toggleClass("is-open").hasClass("is-open");
    $(this).attr("aria-expanded", String(isOpen));
  });

  // Cerrar menú al clicar enlace (móvil)
  $(".js-nav .nav__link").on("click", function () {
    $(".js-nav").removeClass("is-open");
    $(".js-nav-toggle").attr("aria-expanded", "false");
  });

  // ===== Datos vivienda (demo) =====
  const PROPERTIES = {
    1: {
      id: 1,
      price: "189.000 €",
      location: "Gijón",
      rooms: 2,
      baths: 1,
      description:
        "Piso luminoso en zona bien comunicada. Salón amplio, cocina equipada y dormitorios con buena orientación. Ideal para primera vivienda o inversión.",
      image: "assets/img/viviendas/v01.jpg",
    },
    2: {
      id: 2,
      price: "245.000 €",
      location: "Oviedo",
      rooms: 3,
      baths: 2,
      description:
        "Ático con terraza y vistas despejadas. Distribución moderna, acabados actuales y espacios exteriores perfectos para disfrutar todo el año.",
      image: "assets/img/viviendas/v02.jpg",
    },
    3: {
      id: 3,
      price: "312.000 €",
      location: "Avilés",
      rooms: 4,
      baths: 2,
      description:
        "Casa con parcela y zona exterior. Vivienda cómoda y familiar, con estancias amplias, buena privacidad y entorno tranquilo.",
      image: "assets/img/viviendas/v03.jpg",
    },
  };

  // Leer ?id=
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id") || 1);
  const property = PROPERTIES[id] || PROPERTIES[1];

  // Pintar resumen vivienda
  $("#priceValue").text(property.price);
  $("#propertyLocation").text(property.location);
  $("#propertyRooms").text(String(property.rooms));
  $("#propertyBaths").text(String(property.baths));
  $("#propertyDescription").text(property.description);

  // Imagen (div con background)
  const $img = $("#propertyImage");
  if ($img.length) {
    $img.css("background-image", `url('${property.image}')`);
  }

  // Botón "Enviar solicitud" dispara el submit del form
  $(".js-submit").on("click", function () {
    $("#requestForm").trigger("submit");
  });

  function isValidEmail(email) {
    return email.includes("@") && email.includes(".");
  }

  function isValidPhone(phone) {
    // España: 9 dígitos (permitimos espacios)
    const cleaned = phone.replace(/\s+/g, "");
    return /^\d{9}$/.test(cleaned);
  }

  // Validación simple
  $("#requestForm").on("submit", function (e) {
    e.preventDefault();

    const nombre = $('[name="nombre"]').val().trim();
    const apellidos = $('[name="apellidos"]').val().trim();
    const email = $('[name="email"]').val().trim();
    const telefono = $('[name="telefono"]').val().trim();
    const tipo = $('[name="tipo"]').val();
    const mensaje = $('[name="mensaje"]').val().trim();

    if (nombre.length < 3) {
      $("#formMsg")
        .text("El nombre debe tener al menos 3 caracteres.")
        .css("color", "#EB5757");
      return;
    }
    if (apellidos.length < 3) {
      $("#formMsg")
        .text("Los apellidos deben tener al menos 3 caracteres.")
        .css("color", "#EB5757");
      return;
    }
    if (!isValidEmail(email)) {
      $("#formMsg")
        .text("Introduce un correo electrónico válido.")
        .css("color", "#EB5757");
      return;
    }
    if (!isValidPhone(telefono)) {
      $("#formMsg")
        .text("Introduce un teléfono válido (9 dígitos).")
        .css("color", "#EB5757");
      return;
    }
    if (!tipo) {
      $("#formMsg")
        .text("Selecciona un tipo de solicitud.")
        .css("color", "#EB5757");
      return;
    }
    if (mensaje.length < 10) {
      $("#formMsg")
        .text("El mensaje debe tener al menos 10 caracteres.")
        .css("color", "#EB5757");
      return;
    }

    // Demo OK
    $("#formMsg")
      .text(`Solicitud enviada (demo) para la vivienda en ${property.location}.`)
      .css("color", "#27AE60");

    this.reset();
  });
});
