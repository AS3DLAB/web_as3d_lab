/* =========================================================
   AS3D Lab — IMPRESIÓN 3D
   main.js — Navbar, menú móvil, BrandLogo dinámico y utilidades
   ========================================================= */

(function () {
  "use strict";

  const brand = window.AS3D.brand;

  /* ---------- BrandLogo: isotipo SVG de respaldo (solo si falta la imagen) ---------- */
  function svgIsotipo() {
    const cian = window.AS3D.colores.azulCian;
    const negro = window.AS3D.colores.negroCarbon;
    const naranja = window.AS3D.colores.naranjaFilamento;

    return `
      <svg viewBox="0 0 48 48" role="img" aria-label="${brand.nombre}" xmlns="http://www.w3.org/2000/svg">
        <g stroke-linejoin="round" stroke-linecap="round">
          <polygon points="24,4 42,14 24,24 6,14" fill="${cian}" opacity="0.92"/>
          <polygon points="6,14 24,24 24,42 6,32" fill="${cian}" opacity="0.55"/>
          <polygon points="42,14 24,24 24,42 42,32" fill="${negro}"/>
        </g>
        <g fill="#FFFFFF">
          <path d="M20.5 19.2l-2.6-5.4 2.2-1 2.2 4.8 2.4-4.9 2.2 1-2.7 5.5z" opacity="0.95"/>
          <path d="M25 25.4c-.5-1.3-.8-2.5-.8-3.4h2c0 .6.2 1.5.5 2.5l-1.7.9zm.2 1.6c.7 0 1.3-.2 1.8-.6l1 1.4c-.8.7-1.8 1.1-2.8 1.1-1.6 0-2.7-.8-3.3-2.4h-2v-1.8h2c0-.2 0-.5 0-.7h-2v-1.8h2.1c.6-1.5 1.7-2.3 3.2-2.3 1.1 0 2 .4 2.6 1.1l-1 1.4c-.5-.4-1-.6-1.6-.6-.6 0-1 .3-1.3.9.4.2.7.3.9.3h2v1.8h-2.1c0 .2-.1.4-.1.6h2.2v1.8z" opacity="0.95"/>
        </g>
        <rect x="22.5" y="2.5" width="3" height="6" rx="1" fill="${negro}"/>
        <rect x="21.5" y="0.5" width="5" height="3" rx="1" fill="${naranja}"/>
      </svg>`;
  }

  function renderBrandLogos() {
    document.querySelectorAll("[data-brand-logo]").forEach(function (nodo) {
      const variante = nodo.getAttribute("data-brand-logo");
      const negativo = variante === "negative";
      const clase = negativo ? "brand-logo brand-logo--negative" : "brand-logo";

      const img = new Image();
      img.alt = `${brand.nombre} — ${brand.descriptor}`;
      img.onload = function () {
        nodo.innerHTML = `<span class="brand-logo__marca">${img.outerHTML}</span>`;
      };
      img.onerror = function () {
        nodo.innerHTML = `<span class="brand-logo__marca">${svgIsotipo()}</span>`;
      };
      img.src = brand.rutaLogo;

      nodo.className = clase;
      nodo.innerHTML =
        `<span class="brand-logo__marca">${svgIsotipo()}</span>` +
        `<span class="brand-logo__texto">` +
        `<span class="brand-logo__nombre">AS<span>3D</span> Lab</span>` +
        `<span class="brand-logo__descriptor">${brand.descriptor}</span>` +
        `</span>`;
    });
  }

  /* ---------- Navbar: menú móvil ---------- */
  function initNavbar() {
    const toggle = document.getElementById("navbar-toggle");
    const enlaces = document.getElementById("navbar-enlaces");

    if (!toggle || !enlaces) return;

    toggle.addEventListener("click", function () {
      const abierto = enlaces.classList.toggle("abierto");
      toggle.classList.toggle("abierto", abierto);
      toggle.setAttribute("aria-expanded", String(abierto));
    });

    enlaces.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        enlaces.classList.remove("abierto");
        toggle.classList.remove("abierto");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Año del footer ---------- */
  function initAno() {
    const el = document.getElementById("anio");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Datos de contacto (desde brand.js) ---------- */
  function initContacto() {
    const contacto = window.AS3D.contacto;

    const correo = document.getElementById("correo-link");
    if (correo) {
      correo.textContent = contacto.correo;
      correo.href = "mailto:" + contacto.correo;
    }

    const whatsapp = document.getElementById("whatsapp-link");
    if (whatsapp) {
      whatsapp.textContent = contacto.whatsapp;
      whatsapp.href = "https://wa.me/" + contacto.whatsappNumero;
    }

    const ubicacion = document.getElementById("ubicacion-texto");
    if (ubicacion) ubicacion.textContent = contacto.ubicacion;
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderBrandLogos();
    initNavbar();
    initAno();
    initContacto();
  });
})();
