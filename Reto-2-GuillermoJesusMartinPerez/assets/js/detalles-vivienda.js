/*
  NextHome — detalles-vivienda.js
  - Muestra el detalle según ?id= (1..3 por ahora)
  - Carga imágenes locales (según tu carpeta assets/img/viviendas/)
  - Soporta 2 variantes de HTML:
      A) Imagen principal como <img id="mainPhoto"> (recomendado)
      B) Imagen principal como <div class="js-main-photo"> con background-image
  - Miniaturas: usa botones .js-thumb (data-img="1..4") y oculta si falta imagen
*/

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

  // ===== Datos (por ahora 3 viviendas) =====
  // Tus imágenes actuales (según captura) son:
  // v01.jpg + v01-1.jpg + v01-2.jpg + v01-3.jpg
  // v02.jpg + v02-1.jpg + v02-2.jpg + v02-3.jpg
  // v03.jpg + v03-1.jpg + v03-2.jpg + v03-3.jpg
  const VIVIENDAS = {
    1: {
      titulo: "Piso luminoso en Gijón (Centro)",
      precio: "189.000 €",
      ubicacion: "Gijón · Piso · 82 m²",
      habitaciones: 2,
      banos: 1,
      descripcion:
        "Piso exterior con salón-comedor y cocina equipada. Buena luz natural y distribución práctica para el día a día, con servicios cercanos y acceso rápido al centro.",
      caracteristicas: [
        "Ascensor",
        "Cocina equipada",
        "Calefacción",
        "Trastero",
      ],
      imagenes: [
        "assets/img/viviendas/v01.jpg",
        "assets/img/viviendas/v01-1.jpg",
        "assets/img/viviendas/v01-2.jpg",
        "assets/img/viviendas/v01-3.jpg",
      ],
      mapa: "https://maps.google.com/maps?q=Gijon&t=&z=13&ie=UTF8&iwloc=&output=embed",
      similares: [2, 3],
    },

    2: {
      titulo: "Ático con terraza en Oviedo",
      precio: "245.000 €",
      ubicacion: "Oviedo · Ático · 105 m²",
      habitaciones: 3,
      banos: 2,
      descripcion:
        "Ático con terraza y vistas despejadas. Vivienda luminosa, con estancias amplias y buena comunicación. Ideal si buscas exterior y comodidad.",
      caracteristicas: [
        "Terraza",
        "Plaza de garaje",
        "Armarios empotrados",
        "Aire acondicionado",
      ],
      imagenes: [
        "assets/img/viviendas/v02.jpg",
        "assets/img/viviendas/v02-1.jpg",
        "assets/img/viviendas/v02-2.jpg",
        "assets/img/viviendas/v02-3.jpg",
      ],
      mapa: "https://maps.google.com/maps?q=Oviedo&t=&z=13&ie=UTF8&iwloc=&output=embed",
      similares: [1, 3],
    },

    3: {
      titulo: "Casa con piscina en Avilés",
      precio: "312.000 €",
      ubicacion: "Avilés · Casa · 140 m²",
      habitaciones: 4,
      banos: 2,
      descripcion:
        "Casa con zona exterior y piscina. Perfecta para familias o para quien busca espacio y tranquilidad, con una distribución cómoda y buena orientación.",
      caracteristicas: [
        "Piscina",
        "Zona exterior",
        "Cocina amplia",
        "Buena orientación",
      ],
      imagenes: [
        "assets/img/viviendas/v03.jpg",
        "assets/img/viviendas/v03-1.jpg",
        "assets/img/viviendas/v03-2.jpg",
        "assets/img/viviendas/v03-3.jpg",
      ],
      mapa: "https://maps.google.com/maps?q=Aviles&t=&z=13&ie=UTF8&iwloc=&output=embed",
      similares: [1, 2],
    },
  };

  // ===== Helpers =====
  function getIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("id");
    const id = Number(raw);
    return Number.isFinite(id) && id > 0 ? id : 1;
  }

  function setText(selectorOrId, value) {
    // Permite pasar "#id" o "id"
    const sel = selectorOrId.startsWith("#")
      ? selectorOrId
      : `#${selectorOrId}`;
    const $el = $(sel);
    if ($el.length) $el.text(value);
  }

  function setMainImage(src, altText) {
    // Variante A: <img id="mainPhoto">
    const img = document.getElementById("mainPhoto");
    if (img) {
      img.src = src;
      img.alt = altText || "";
      return;
    }

    // Variante B: <div class="js-main-photo">
    const $div = $(".js-main-photo");
    if ($div.length) {
      $div.css({
        backgroundImage: `url('${src}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      });
    }
  }

  function setThumb($btn, src) {
    $btn
      .css({
        backgroundImage: `url('${src}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      })
      .attr("data-src", src);
  }

  // ===== Render =====
  const id = getIdFromUrl();
  const vivienda = VIVIENDAS[id];

  // Si no existe, caemos a la 1
  const v = vivienda || VIVIENDAS[1];

  // Título / migas (si existen esos IDs en tu HTML)
  setText("propertyTitle", v.titulo);
  setText("crumbsText", `Inicio / Viviendas / ${v.titulo}`);

  // Precio (esto sí lo tienes seguro)
  $("#priceValue").text(v.precio);

  // Panel lateral (si tu HTML aún tiene placeholders, estos IDs no existirán; no pasa nada)
  setText("locValue", v.ubicacion);
  setText("roomsValue", `${v.habitaciones} habitaciones`);
  setText("bathsValue", `${v.banos} baños`);

  // Descripciones (si existen)
  setText("descMain", v.descripcion);
  setText("descSide", v.descripcion);

  // Características (si existe UL #featuresList)
  const $features = $("#featuresList");
  if ($features.length) {
    $features.empty();
    v.caracteristicas.forEach((txt) => {
      $features.append(`<li>${txt}</li>`);
    });
  }

  // ===== Ubicación en el mapa =====
  const $mapFrame = $("#mapFrame");
  if ($mapFrame.length && v.mapa) {
    $mapFrame.attr("src", v.mapa);
  }

  // ===== Propiedades similares =====
  const $similarContainer = $("#similarProperties");
  if ($similarContainer.length && v.similares) {
    $similarContainer.empty();

    v.similares.forEach((simId) => {
      const sim = VIVIENDAS[simId];
      if (!sim) return;

      const card = `
        <article class="property-card property-card--small">
          <div class="property-card__img" 
               style="background-image:url('${sim.imagenes[0]}'); background-size:cover; background-position:center;"></div>
          <div class="property-card__body">
            <p class="property-card__price">${sim.precio}</p>
            <p class="property-card__meta">${sim.ubicacion}</p>
            <a class="btn btn-primary btn-small" href="detalles-vivienda.html?id=${simId}">
              Ver vivienda
            </a>
          </div>
        </article>
      `;

      $similarContainer.append(card);
    });
  }

  // Imagen principal
  setMainImage(v.imagenes[0], `${v.titulo}. Imagen principal`);

  // Miniaturas (usa los botones existentes .js-thumb)
  const $thumbs = $(".js-thumb");
  $thumbs.each(function (index) {
    const src = v.imagenes[index];

    if (!src) {
      $(this).hide();
      return;
    }

    $(this).show();
    setThumb($(this), src);
  });

  // Click en miniatura
  $thumbs.off("click").on("click", function () {
    $thumbs.removeClass("is-active");
    $(this).addClass("is-active");

    const src = $(this).attr("data-src") || v.imagenes[0];
    const n = $(this).attr("data-img") || "";
    setMainImage(src, `${v.titulo}. Foto ${n}`);
  });

  // Activar la primera miniatura siempre
  $thumbs.removeClass("is-active");
  $thumbs.first().addClass("is-active");

  // ===== Formulario: validación simple =====
  $("#contactForm")
    .off("submit")
    .on("submit", function (e) {
      e.preventDefault();

      const nombre = (this.nombre?.value || "").trim();
      const email = (this.email?.value || "").trim();
      const mensaje = (this.mensaje?.value || "").trim();

      const $msg = $("#formMsg");

      if (nombre.length < 3) {
        $msg
          .text("El nombre debe tener al menos 3 caracteres.")
          .css("color", "#EB5757");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        $msg
          .text("Introduce un correo electrónico válido.")
          .css("color", "#EB5757");
        return;
      }

      if (mensaje.length < 10) {
        $msg
          .text("El mensaje debe tener al menos 10 caracteres.")
          .css("color", "#EB5757");
        return;
      }

      $msg
        .text(
          "Mensaje enviado (demo). Nos pondremos en contacto contigo lo antes posible.",
        )
        .css("color", "#27AE60");

      this.reset();
    });
});
