/* =========================================================
   AS3D Lab — IMPRESIÓN 3D
   cotizador.js — Calculadora de cotización con costo real
   Modelo derivado de plantilla_cotizacion_borrador.xlsx
   ========================================================= */

(function () {
  "use strict";

  const config = window.AS3D.cotizador;
  const contacto = window.AS3D.contacto;

  const formatearCOP = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });

  /* ---------- Motor de cálculo ---------- */
  function calcularCosto(entrada) {
    const mat = config.materiales[entrada.material] || config.materiales.PLA;
    const gramos = Number(entrada.gramos) || 0;
    const horas = Number(entrada.horas) || 0;
    const cantidad = Math.max(1, Number(entrada.cantidad) || 1);

    const costoGramo = mat.costoKg / 1000;
    const material = costoGramo * (gramos + config.factorEficiencia);
    const energia = config.potenciaKw * horas * config.valorKw;
    const equipo = (config.valorImpresora / config.vidaUtilHoras) * horas;
    const valorHora = config.sueldoBaseMensual / config.semanasMes / config.horasSemanales;
    const manoObra = valorHora * (horas / 3);

    const subtotalCostos = material + energia + equipo + manoObra;
    const imprevistos = subtotalCostos * config.factorImprevistos;
    const subtotal = subtotalCostos + imprevistos;
    const ganancia = subtotal * config.factorGanancia;

    const totalUnidad = subtotal + ganancia;

    return {
      material,
      energia,
      equipo,
      manoObra,
      imprevistos,
      ganancia,
      totalUnidad,
      total: totalUnidad * cantidad,
      gramos,
      horas,
      cantidad,
      materialNombre: mat.nombre,
    };
  }

  /* ---------- Render ---------- */
  function renderResultado(desglose) {
    const nodo = document.getElementById("resultado");
    if (!nodo) return;

    const fila = (etiqueta, valor) =>
      `<div class="resultado__fila"><span>${etiqueta}</span><span>${formatearCOP.format(
        valor
      )}</span></div>`;

    if (!desglose) {
      nodo.innerHTML = `
        <div class="resultado__cabecera"><span>Resumen</span></div>
        <div class="resultado__cuerpo">
          <p class="resultado__vacio">
            Completa el tipo de pieza y la cantidad para ver el estimado.
          </p>
        </div>`;
      return;
    }

    nodo.innerHTML = `
      <div class="resultado__cabecera"><span>Resumen del encargo</span></div>
      <div class="resultado__cuerpo">
        <div class="resultado__total">${formatearCOP.format(desglose.total)}</div>
        <div class="resultado__desglose">
          ${fila("Material", desglose.material)}
          ${fila("Energía", desglose.energia)}
          ${fila("Equipo", desglose.equipo)}
          ${fila("Mano de obra", desglose.manoObra)}
          ${fila("Imprevistos e insumos", desglose.imprevistos)}
          ${fila("Ganancia", desglose.ganancia)}
        </div>
        <p class="resultado__nota">
          Estimado por ${desglose.cantidad} pieza(s) en ${desglose.materialNombre}
          (${desglose.gramos} g · ${desglose.horas} h aprox.). Valores de
          referencia, sujetos a confirmación según el modelo final.
        </p>
        <div class="resultado__acciones">
          <button class="btn btn--primario btn--bloque" id="btn-solicitar" type="button">
            Enviar por WhatsApp
          </button>
        </div>
      </div>`;
  }

  /* ---------- Lectura del formulario ---------- */
  function leerFormulario() {
    const tipo = document.getElementById("tipo-pieza");
    const materialEl = document.querySelector('input[name="material"]:checked');
    const cantidad = document.getElementById("cantidad");
    const gramos = document.getElementById("gramos");
    const horas = document.getElementById("horas");

    const preset = config.presets.find((p) => p.id === tipo.value);
    if (!preset) return null;

    const gramosValor =
      gramos && gramos.value !== "" ? Number(gramos.value) : preset.gramos;
    const horasValor =
      horas && horas.value !== "" ? Number(horas.value) : preset.horas;

    return {
      material: materialEl ? materialEl.value : "PLA",
      gramos: gramosValor,
      horas: horasValor,
      cantidad: cantidad.value,
    };
  }

  function actualizar() {
    const entrada = leerFormulario();
    if (!entrada || (entrada.gramos <= 0 && entrada.horas <= 0)) {
      renderResultado(null);
      return;
    }
    renderResultado(calcularCosto(entrada));
  }

  /* ---------- Mensaje de solicitud ---------- */
  function armarMensaje(desglose) {
    const tipo = document.getElementById("tipo-pieza").selectedOptions[0].text;
    const color = document.getElementById("color").value || "No especificado";
    const descripcion =
      document.getElementById("descripcion").value || "Sin descripción";
    const archivoEl = document.querySelector('input[name="archivo"]:checked');
    const tieneArchivo = archivoEl ? archivoEl.value === "si" : true;

    const modelo = tieneArchivo
      ? "Tengo archivo .STL / .3MF"
      : "Necesito personalización de texto o modelo";

    return [
      `Hola, ${window.AS3D.brand.nombre} — ${window.AS3D.brand.descriptor}.`,
      `Quiero cotizar: ${tipo}.`,
      `Material: ${desglose.materialNombre} · Color/acabado: ${color}.`,
      `Cantidad: ${desglose.cantidad}.`,
      `${modelo}.`,
      `Descripción: ${descripcion}`,
      `Estimado sugerido: ${formatearCOP.format(desglose.total)}.`,
    ].join("\n");
  }

  function solicitarPresupuesto() {
    const entrada = leerFormulario();
    if (!entrada) return;
    const desglose = calcularCosto(entrada);
    const mensaje = encodeURIComponent(armarMensaje(desglose));
    const url = `https://wa.me/${contacto.whatsappNumero}?text=${mensaje}`;
    window.open(url, "_blank", "noopener");
  }

  /* ---------- Inicialización ---------- */
  function init() {
    const form = document.getElementById("form-cotizador");
    if (!form) return;

    const tipo = document.getElementById("tipo-pieza");
    const gramos = document.getElementById("gramos");
    const horas = document.getElementById("horas");

    tipo.addEventListener("change", function () {
      const preset = config.presets.find((p) => p.id === tipo.value);
      if (preset && preset.gramos > 0) {
        gramos.value = preset.gramos;
        horas.value = preset.horas;
      } else {
        gramos.value = "";
        horas.value = "";
        gramos.focus();
      }
      actualizar();
    });

    ["cantidad", "gramos", "horas"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", actualizar);
    });

    document.querySelectorAll('input[name="material"]').forEach((radio) => {
      radio.addEventListener("change", actualizar);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      solicitarPresupuesto();
    });

    // Delegación para el botón del panel de resultado
    const resultado = document.getElementById("resultado");
    if (resultado) {
      resultado.addEventListener("click", function (e) {
        if (e.target && e.target.id === "btn-solicitar") {
          solicitarPresupuesto();
        }
      });
    }

    actualizar();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
