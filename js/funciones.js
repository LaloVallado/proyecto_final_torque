// slider de fotos (ResponsiveSlides)
$(function () {
  $("#slider").responsiveSlides({
    auto: true,
    pager: false,
    nav: true,
    speed: 500,
    timeout: 4000,
    namespace: "callbacks",
    prevText: '<i class="fas fa-angle-left"></i>',
    nextText: '<i class="fas fa-angle-right"></i>'
  });
});

// animaciones al hacer scroll
new WOW({ animateClass: "animate__animated" }).init();

// galería
Fancybox.bind('[data-fancybox="galeria"]', {});

// menú sándwich
$("#iconomenu").click(function () {
  $("#cajamenu").slideToggle();
});

// botón subir: aparece después de 300px
$(window).scroll(function () {
  if ($(window).scrollTop() > 300) {
    $("#flecha_subir").addClass("mostrar");
  } else {
    $("#flecha_subir").removeClass("mostrar");
  }
});

$("#flecha_subir").click(function () {
  $("html, body").animate({ scrollTop: 0 }, 800);
  return false;
});

// acordeón
$(".acordeon_titulo").click(function () {
  var t = $(this);
  var p = t.next(".acordeon_contenido");
  p.slideToggle();
  t.find(".icono_acordeon").toggleClass("girar");
});

// validación del formulario
$("#boton_validar").click(function () {

  if ($("#nombre").val().trim() == "") {
    alert("Escribe tu nombre");
    $("#nombre").focus();
    return false;
  }

  if ($("#telefono").val().trim() == "" || !$("#telefono")[0].checkValidity()) {
    alert("Escribe tu teléfono a 10 dígitos, solo números");
    $("#telefono").focus();
    return false;
  }

  if ($("#correo").val().trim() == "" || !$("#correo")[0].checkValidity()) {
    alert("Escribe o revisa tu correo electrónico");
    $("#correo").focus();
    return false;
  }

  if ($("#servicio").val() == "") {
    alert("Elige un servicio");
    $("#servicio").focus();
    return false;
  }

  if ($("#fecha").val() == "") {
    alert("Elige una fecha");
    $("#fecha").focus();
    return false;
  }

  document.getElementById("formulario_cita").submit();
});

// modal: sale a los 5 segundos
var modal = document.getElementById("modal");

function abrirModal() {
  $("#modal").addClass("mostrar");
}
setTimeout(abrirModal, 5000);

$("#cerrar_modal").click(function () {
  $("#modal").removeClass("mostrar");
});

$(".enlace_modal").click(function () {
  $("#modal").removeClass("mostrar");
});

// cerrar con clic afuera y con Esc
window.onclick = function (event) {
  if (event.target == modal) {
    $("#modal").removeClass("mostrar");
  }
};

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    $("#modal").removeClass("mostrar");
  }
});
