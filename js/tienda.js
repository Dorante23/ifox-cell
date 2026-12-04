let carrito = [];
let listaComparar = [];
let guiaCompararMostrada = false;
let categoriaActual = "Todos";
let condicionActual = "Todos";
let textoBusqueda = "";
let modeloRepuestoActual = "Todos";
let tipoRepuestoActual = "Todos";
let textoBusquedaRepuesto = "";
let marcaForroActual = "Todos";
let modeloForroActual = "Todos";
let textoBusquedaForro = "";
let colorSeleccionadoForro = {};
let coloresExpandidosForro = {};
let mensajeConsultaPendiente = "";

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const searchRepuestoInput = document.getElementById("search-repuesto-input");
const searchForroInput = document.getElementById("search-forro-input");
const categoryBtns = document.querySelectorAll(".chip:not(.rep-chip):not(.forro-chip)");
const conditionBtns = document.querySelectorAll(".cond-chip");
const productModal = document.getElementById("product-modal");
const modalContent = document.getElementById("modal-content");
const compareModal = document.getElementById("compare-modal");
const compareContent = document.getElementById("compare-content");
const compareGuideModal = document.getElementById("compare-guide-modal");
const wsSelectorModal = document.getElementById("ws-selector-modal");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const sendWsBtn = document.getElementById("send-ws-btn");

function obtenerCatalogoCompleto() {
  return [
    ...INVENTARIO_IFOX,
    ...(typeof REPUESTOS_IFOX !== "undefined" ? REPUESTOS_IFOX : [])
  ];
}

function normalizarTexto(texto) {
  return (texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Guardar y cargar estado en la memoria del navegador (localStorage)
function guardarEstado() {
  localStorage.setItem("ifox_carrito", JSON.stringify(carrito));
  localStorage.setItem("ifox_comparar", JSON.stringify(listaComparar));
  localStorage.setItem("ifox_guia_comparar", JSON.stringify(guiaCompararMostrada));
}

function guardarFiltros() {
  const filtros = {
    categoriaActual,
    condicionActual,
    textoBusqueda,
    modeloRepuestoActual,
    tipoRepuestoActual,
    textoBusquedaRepuesto,
    marcaForroActual,
    modeloForroActual,
    textoBusquedaForro
  };
  localStorage.setItem("ifox_filtros", JSON.stringify(filtros));
}

function cargarFiltros() {
  try {
    const f = JSON.parse(localStorage.getItem("ifox_filtros"));
    if (!f) return;

    // 1. Filtros de Catálogo
    if (f.categoriaActual) categoriaActual = f.categoriaActual;
    if (f.condicionActual) condicionActual = f.condicionActual;
    if (typeof f.textoBusqueda === "string") textoBusqueda = f.textoBusqueda;

    categoryBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.category === categoriaActual);
    });
    conditionBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.condition === condicionActual);
    });
    if (searchInput) searchInput.value = textoBusqueda;

    // 2. Filtros de Repuestos
    if (f.modeloRepuestoActual) modeloRepuestoActual = f.modeloRepuestoActual;
    if (f.tipoRepuestoActual) tipoRepuestoActual = f.tipoRepuestoActual;
    if (typeof f.textoBusquedaRepuesto === "string") textoBusquedaRepuesto = f.textoBusquedaRepuesto;

    const selectRep = document.getElementById("repuesto-modelo-select");
    if (selectRep) {
      const existeOpt = [...selectRep.options].some(o => o.value === modeloRepuestoActual);
      if (!existeOpt) modeloRepuestoActual = "Todos";
      selectRep.value = modeloRepuestoActual;
    }
    document.querySelectorAll(".rep-chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.reptipo === tipoRepuestoActual);
    });
    if (searchRepuestoInput) searchRepuestoInput.value = textoBusquedaRepuesto;

    // 3. Filtros de Forros
    if (f.marcaForroActual) marcaForroActual = f.marcaForroActual;
    if (f.modeloForroActual) modeloForroActual = f.modeloForroActual;
    if (typeof f.textoBusquedaForro === "string") textoBusquedaForro = f.textoBusquedaForro;

    document.querySelectorAll(".forro-chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.forromarca === marcaForroActual);
    });
    cargarModelosForros();

    const selectForro = document.getElementById("forro-modelo-select");
    if (selectForro) {
      const existeOptForro = [...selectForro.options].some(o => o.value === modeloForroActual);
      if (!existeOptForro) modeloForroActual = "Todos";
      selectForro.value = modeloForroActual;
    }
    if (searchForroInput) searchForroInput.value = textoBusquedaForro;
  } catch (error) {
    // Si hay algún dato corrupto, mantiene los valores por defecto
  }
}

function cargarEstado() {
  try {
    const todosLosProductos = obtenerCatalogoCompleto();
    const carritoGuardado = JSON.parse(localStorage.getItem("ifox_carrito")) || [];
    carrito = carritoGuardado
      .map(item => {
        if (item.esForro) return item;
        const prodActual = todosLosProductos.find(p => p.id === item.id);
        return prodActual ? { ...prodActual, cantidad: item.cantidad } : null;
      })
      .filter(Boolean);

    const compararGuardado = JSON.parse(localStorage.getItem("ifox_comparar")) || [];
    listaComparar = compararGuardado.filter(id => INVENTARIO_IFOX.some(p => p.id === id));

    guiaCompararMostrada = JSON.parse(localStorage.getItem("ifox_guia_comparar")) === true;
  } catch (error) {
    carrito = [];
    listaComparar = [];
    guiaCompararMostrada = false;
  }
}

// Cargar datos de la tienda
document.getElementById("store-hours").textContent = CONFIG_TIENDA.horario;
document.getElementById("store-location").textContent = CONFIG_TIENDA.ubicacion;
document.getElementById("ig-link").href = CONFIG_TIENDA.instagram;

// Selector de WhatsApp para Consultas (Atención de Ventas vs Tienda IFOX CELL)
function abrirSelectorWhatsApp(mensaje) {
  mensajeConsultaPendiente = mensaje;
  wsSelectorModal.classList.add("open");
}

function cerrarSelectorWhatsApp() {
  wsSelectorModal.classList.remove("open");
}

function enviarConsultaA(canal) {
  const numeroDestino = canal === "tienda"
    ? (CONFIG_TIENDA.telefonoTienda || "584122200980")
    : (CONFIG_TIENDA.telefonoVentas || "584226363817");

  const texto = mensajeConsultaPendiente || "Hola *IFOX CELL*, me gustaría hacer una consulta.";
  cerrarSelectorWhatsApp();
  window.open(`https://wa.me/${numeroDestino}?text=${encodeURIComponent(texto)}`, "_blank");
}

function consultarGeneral() {
  abrirSelectorWhatsApp("Hola *IFOX CELL*, me gustaría hacer una consulta.");
}

// Cambiar entre Catálogo, Repuestos, Forros, Servicio Técnico y Conócenos
function cambiarVista(vista, hacerScroll = true) {
  const vistas = {
    catalogo: document.getElementById("vista-catalogo"),
    repuestos: document.getElementById("vista-repuestos"),
    forros: document.getElementById("vista-forros"),
    servicio: document.getElementById("vista-servicio"),
    conocenos: document.getElementById("vista-conocenos")
  };

  const vistaValida = vistas[vista] ? vista : "catalogo";
  const navTabs = document.querySelectorAll(".nav-tab");

  navTabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.vista === vistaValida);
  });

  Object.keys(vistas).forEach(clave => {
    if (vistas[clave]) {
      vistas[clave].classList.toggle("hidden", clave !== vistaValida);
    }
  });

  localStorage.setItem("ifox_vista_actual", vistaValida);
  if (window.location.hash !== `#${vistaValida}`) {
    history.replaceState(null, "", `#${vistaValida}`);
  }

  if (hacerScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function restaurarVistaGuardada() {
  const hashVista = window.location.hash.replace("#", "").trim();
  const vistaGuardada = localStorage.getItem("ifox_vista_actual");
  const vistaInicial = hashVista || vistaGuardada || "catalogo";
  cambiarVista(vistaInicial, false);
}

// Cotizador de Servicio Técnico por WhatsApp
function cotizarServicioTecnico() {
  const modeloInput = document.getElementById("tech-model");
  const fallaSelect = document.getElementById("tech-issue");
  const notasInput = document.getElementById("tech-notes");

  const modelo = modeloInput.value.trim();
  const falla = fallaSelect.value;
  const notas = notasInput.value.trim();

  if (!modelo) {
    modeloInput.focus();
    modeloInput.style.borderColor = "#dc2626";
    return;
  }
  modeloInput.style.borderColor = "#cbd5e1";

  let mensaje = `Hola *IFOX CELL*, me gustaría cotizar una reparación en Servicio Técnico:\n\n`;
  mensaje += `• *Equipo:* ${modelo}\n`;
  mensaje += `• *Falla / Servicio:* ${falla}\n`;
  if (notas) {
    mensaje += `• *Detalle:* ${notas}\n`;
  }
  mensaje += `\n¿Cuál sería el costo aproximado y el tiempo estimado de entrega?`;

  abrirSelectorWhatsApp(mensaje);
}

// Acordeón de Preguntas Frecuentes
function toggleFaq(boton) {
  const itemActual = boton.parentElement;
  const estabaAbierto = itemActual.classList.contains("open");

  document.querySelectorAll(".faq-item").forEach(item => item.classList.remove("open"));
  if (!estabaAbierto) {
    itemActual.classList.add("open");
  }
}

// ==========================================
// AVISO DISCRETO PARA VER FOTOS COMPLETAS
// ==========================================
function insertarAvisoEnGrid(gridElement) {
  if (!gridElement || !gridElement.parentElement) return;
  if (gridElement.parentElement.querySelector(".aviso-fotos-tip")) return;

  const aviso = document.createElement("div");
  aviso.className = "aviso-fotos-tip";
  aviso.style.cssText = `
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    color: #1e3a8a;
    padding: 10px 16px;
    border-radius: 12px;
    margin-bottom: 18px;
    font-size: 0.9rem;
    line-height: 1.4;
    box-shadow: 0 2px 6px rgba(30, 58, 138, 0.06);
    grid-column: 1 / -1;
  `;

  aviso.innerHTML = `
    <div style="display:flex; align-items:center; gap:10px;">
      <i class="fa-solid fa-magnifying-glass-plus" style="color:#2563eb; font-size:1.05rem;"></i>
      <span><strong>Tip:</strong> Presiona cualquier imagen o producto para ver la foto completa, con mayor nitidez y todos sus detalles.</span>
    </div>
    <button type="button" onclick="this.parentElement.remove()" aria-label="Cerrar aviso"
      style="background:none; border:none; color:#64748b; font-size:1.25rem; cursor:pointer; padding:0 4px; line-height:1;">
      &times;
    </button>
  `;

  gridElement.parentElement.insertBefore(aviso, gridElement);
}

function mostrarProductos() {
  insertarAvisoEnGrid(grid);

  const termino = normalizarTexto(textoBusqueda);

  const filtrados = INVENTARIO_IFOX.filter(prod => {
    const coincideCat = categoriaActual === "Todos" || prod.categoria === categoriaActual;
    const coincideCond =
      condicionActual === "Todos" ||
      (condicionActual === "Nuevo" && prod.estado === "Nuevo") ||
      (condicionActual === "Seminuevo" && (prod.estado === "Seminuevo" || prod.estado === "Como nuevo"));
    const coincideTxt =
      normalizarTexto(prod.nombre).includes(termino) ||
      normalizarTexto(prod.specs).includes(termino);
    return coincideCat && coincideCond && coincideTxt;
  });

  if (filtrados.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#64748b; padding:30px 0;">No hay equipos disponibles con ese filtro.</p>`;
    return;
  }

  grid.innerHTML = filtrados.map(prod => {
    const claseEstado = prod.estado.toLowerCase().replace(/\s+/g, "-");
    const textoPrecio = prod.precio > 0 ? `$${prod.precio}` : "Consultar";
    const esEquipo = prod.categoria !== "Accesorios";
    const estaEnComparador = listaComparar.includes(prod.id);

    return `
      <article class="card">
        <span class="badge ${claseEstado}">${prod.estado}</span>
        ${prod.recienLlegado ? `<span class="badge-arrival"><i class="fa-solid fa-bolt"></i> Recién llegado</span>` : ""}
        <div class="card-img" onclick="abrirModal(${prod.id})">
          <img src="${prod.imagen}" alt="${prod.nombre}" 
               style="${prod.enfoque ? `object-position: ${prod.enfoque};` : ""}"
               onerror="this.outerHTML='<i class=\\'fa-solid fa-mobile-screen-button fallback-icon\\'></i>'">
          <span class="view-hint"><i class="fa-solid fa-eye"></i> Ver ficha</span>
        </div>
        <div class="card-body">
          <div class="card-top-row">
            <span class="card-category">${prod.categoria}</span>
            ${esEquipo ? `
              <button type="button" class="btn-compare ${estaEnComparador ? "selected" : ""}" onclick="toggleComparar(${prod.id})">
                <i class="fa-solid ${estaEnComparador ? "fa-check" : "fa-scale-balanced"}"></i>
                ${estaEnComparador ? "En lista" : "Comparar"}
              </button>
            ` : ""}
          </div>
          <h3 onclick="abrirModal(${prod.id})">${prod.nombre}</h3>
          <p class="card-specs">${prod.specs}</p>
          <div class="card-footer">
            <span class="price">${textoPrecio}</span>
            <button type="button" class="btn-add" onclick="agregarAlCarrito(${prod.id})">
              <i class="fa-solid fa-plus"></i> Pedir
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Lógica del Módulo de Repuestos por Modelo
function cargarModelosRepuestos() {
  const select = document.getElementById("repuesto-modelo-select");
  if (!select || typeof REPUESTOS_IFOX === "undefined") return;

  const modelosUnicos = [...new Set(REPUESTOS_IFOX.map(r => r.modelo))];
  select.innerHTML = `<option value="Todos">Todos los modelos disponibles</option>` +
    modelosUnicos.map(modelo => `<option value="${modelo}">${modelo}</option>`).join("");
}

function filtrarPorModeloRepuesto(modelo) {
  modeloRepuestoActual = modelo;
  guardarFiltros();
  mostrarRepuestos();
}

function mostrarRepuestos() {
  const repGrid = document.getElementById("repuestos-grid");
  if (!repGrid || typeof REPUESTOS_IFOX === "undefined") return;

  insertarAvisoEnGrid(repGrid);

  const termino = normalizarTexto(textoBusquedaRepuesto);
  const categoriasPrincipales = ["Pantalla", "Batería", "Cámara", "Flex", "Antena", "Altavoz"];

  const filtrados = REPUESTOS_IFOX.filter(rep => {
    const coincideModelo = modeloRepuestoActual === "Todos" || rep.modelo === modeloRepuestoActual;
    const coincideTipo =
      tipoRepuestoActual === "Todos" ||
      (tipoRepuestoActual === "Otros"
        ? !categoriasPrincipales.includes(rep.tipo)
        : rep.tipo === tipoRepuestoActual);
    const coincideTxt =
      normalizarTexto(rep.nombre).includes(termino) ||
      normalizarTexto(rep.modelo).includes(termino) ||
      normalizarTexto(rep.tipo).includes(termino);

    return coincideModelo && coincideTipo && coincideTxt;
  });

  if (filtrados.length === 0) {
    repGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#64748b; padding:30px 0;">No hay repuestos registrados para este filtro.</p>`;
    return;
  }

  repGrid.innerHTML = filtrados.map(rep => {
    const esOriginal = rep.calidad.toLowerCase().includes("original");
    const textoPrecio = rep.precio > 0 ? `$${rep.precio}` : "Consultar";
    let iconoFallback = "fa-mobile-screen";
    if (rep.tipo === "Batería") iconoFallback = "fa-battery-full";
    else if (rep.tipo === "Cámara") iconoFallback = "fa-camera";
    else if (rep.tipo === "Altavoz") iconoFallback = "fa-volume-high";

    const contenidoImg = rep.imagen
      ? `<img src="${rep.imagen}" alt="${rep.nombre}" style="${rep.enfoque ? `object-position: ${rep.enfoque};` : ""}" onerror="this.outerHTML='<i class=\\'fa-solid ${iconoFallback} fallback-icon\\'></i>'">
         <span class="view-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> Ver foto</span>`
      : `<i class="fa-solid ${iconoFallback} fallback-icon"></i>`;

    return `
      <article class="card">
        <span class="badge-calidad ${esOriginal ? "original" : ""}">${rep.calidad}</span>
        <div class="card-img" onclick="abrirModalRepuesto(${rep.id})">
          ${contenidoImg}
        </div>
        <div class="card-body">
          <div class="card-top-row">
            <span class="card-category">${rep.modelo} • ${rep.tipo}</span>
          </div>
          <h3 onclick="abrirModalRepuesto(${rep.id})">${rep.nombre}</h3>
          <div class="card-footer rep-card-footer">
            <span class="price">${textoPrecio}</span>
            <button type="button" class="btn-add" onclick="agregarAlCarrito(${rep.id})">
              <i class="fa-solid fa-plus"></i> Pedir
            </button>
          </div>
          <div class="rep-actions">
            <button type="button" class="btn-install-ws" onclick="cotizarRepuestoInstalado(${rep.id})">
              <i class="fa-brands fa-whatsapp"></i> Consultar con instalación
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function abrirModalRepuesto(id) {
  if (typeof REPUESTOS_IFOX === "undefined") return;
  const rep = REPUESTOS_IFOX.find(r => r.id === id);
  if (!rep) return;

  const textoPrecio = rep.precio > 0 ? `$${rep.precio}` : "Precio por consultar";
  let iconoFallback = "fa-mobile-screen";
  if (rep.tipo === "Batería") iconoFallback = "fa-battery-full";
  else if (rep.tipo === "Cámara") iconoFallback = "fa-camera";
  else if (rep.tipo === "Altavoz") iconoFallback = "fa-volume-high";

  const contenidoImg = rep.imagen
    ? `<img src="${rep.imagen}" alt="${rep.nombre}" style="${rep.enfoque ? `object-position: ${rep.enfoque};` : ""}" onerror="this.outerHTML='<i class=\\'fa-solid ${iconoFallback} fallback-icon\\'></i>'">`
    : `<i class="fa-solid ${iconoFallback} fallback-icon"></i>`;

  modalContent.innerHTML = `
    <button type="button" class="modal-close" onclick="cerrarModal()" aria-label="Cerrar">&times;</button>
    <div class="modal-img" style="background: ${rep.imagen ? "#0f172a" : "#f8fafc"};">
      ${contenidoImg}
    </div>
    <div class="modal-details">
      <span class="card-category">${rep.modelo} • ${rep.tipo}</span>
      <h2>${rep.nombre}</h2>
      <div class="modal-price">${textoPrecio}</div>

      <ul class="modal-list">
        <li><i class="fa-solid fa-award"></i> <span><strong>Calidad:</strong> ${rep.calidad}</span></li>
        <li><i class="fa-solid fa-mobile-screen"></i> <span><strong>Compatible con:</strong> ${rep.modelo}</span></li>
        <li><i class="fa-solid fa-screwdriver-wrench"></i> <span>Disponible para compra directa o instalación en tienda</span></li>
      </ul>

      <div class="modal-actions">
        <button type="button" class="btn-direct-ws" onclick="cerrarModal(); cotizarRepuestoInstalado(${rep.id});">
          <i class="fa-brands fa-whatsapp"></i> Consultar con instalación
        </button>
        <button type="button" class="btn-modal-cart" onclick="cerrarModal(); agregarAlCarrito(${rep.id});">
          <i class="fa-solid fa-cart-plus"></i> Agregar a mi lista de pedido
        </button>
      </div>
    </div>
  `;

  productModal.classList.add("open");
  activarDeteccionModal();
}

function cotizarRepuestoInstalado(id) {
  if (typeof REPUESTOS_IFOX === "undefined") return;
  const rep = REPUESTOS_IFOX.find(r => r.id === id);
  if (!rep) return;

  const precioRef = rep.precio > 0 ? ` (ref. $${rep.precio})` : "";
  const mensaje = `Hola *IFOX CELL*, me interesa el repuesto *${rep.nombre}* calidad *${rep.calidad}*${precioRef}. ¿Qué costo tiene ya instalado y cuánto demora?`;
  abrirSelectorWhatsApp(mensaje);
}

// ==========================================
// LÓGICA DEL MÓDULO DE FORROS POR MODELO
// ==========================================
function cargarModelosForros() {
  const select = document.getElementById("forro-modelo-select");
  if (!select || typeof FORROS_IFOX === "undefined") return;

  const filtradosMarca = FORROS_IFOX.filter(
    f => marcaForroActual === "Todos" || f.marca === marcaForroActual
  );

  const modelosUnicos = [...new Set(filtradosMarca.map(f => f.modelo))];

  select.innerHTML = `<option value="Todos">Todos los modelos disponibles</option>` +
    modelosUnicos.map(modelo => `<option value="${modelo}">${modelo}</option>`).join("");
}

function filtrarPorModeloForro(modelo) {
  modeloForroActual = modelo;
  guardarFiltros();
  mostrarForros();
}

function seleccionarColorForro(forroId, indexColor, actualizarModal = false) {
  colorSeleccionadoForro[forroId] = indexColor;
  mostrarForros();
  if (actualizarModal) {
    abrirModalForro(forroId);
  }
}

function toggleColoresForro(forroId) {
  coloresExpandidosForro[forroId] = !coloresExpandidosForro[forroId];
  mostrarForros();
}

function mostrarForros() {
  const forrosGrid = document.getElementById("forros-grid");
  if (!forrosGrid || typeof FORROS_IFOX === "undefined") return;

  const termino = normalizarTexto(textoBusquedaForro);

  const filtrados = FORROS_IFOX.filter(f => {
    const coincideMarca = marcaForroActual === "Todos" || f.marca === marcaForroActual;
    const coincideModelo = modeloForroActual === "Todos" || f.modelo === modeloForroActual;
    const coincideColor = f.colores.some(c => normalizarTexto(c.nombre).includes(termino));
    const coincideTxt =
      normalizarTexto(f.modelo).includes(termino) ||
      normalizarTexto(f.marca).includes(termino) ||
      normalizarTexto(f.estilo).includes(termino) ||
      coincideColor;

    return coincideMarca && coincideModelo && coincideTxt;
  });

  if (filtrados.length === 0) {
    forrosGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#64748b; padding:30px 0;">No hay forros registrados con ese filtro.</p>`;
    return;
  }

  forrosGrid.innerHTML = filtrados.map(forro => {
    const indiceActivo = colorSeleccionadoForro[forro.id] ?? 0;
    const colorActivo = forro.colores[indiceActivo] || forro.colores[0];
    const imagenActiva = colorActivo.imagen || forro.imagen;
    const tieneFotoRealColor = !!colorActivo.imagen || indiceActivo === 0;
    const tieneVarios = forro.colores.length > 2;
    const estaExpandido = !!coloresExpandidosForro[forro.id];

    let indicesVisibles = forro.colores.map((_, idx) => idx);
    if (tieneVarios && !estaExpandido) {
      indicesVisibles = indiceActivo >= 2 ? [0, indiceActivo] : [0, 1];
    }

    const pillsColores = indicesVisibles.map(idx => {
      const c = forro.colores[idx];
      return `
        <button type="button"
                class="color-pill ${idx === indiceActivo ? "selected" : ""}"
                onclick="seleccionarColorForro(${forro.id}, ${idx})">
          <span class="color-dot" style="background: ${c.hex};"></span>
          <span>${c.nombre}</span>
        </button>
      `;
    }).join("");

    const botonExpandir = tieneVarios ? `
      <button type="button" class="color-more-btn" onclick="toggleColoresForro(${forro.id})">
        ${estaExpandido
          ? `Menos <i class="fa-solid fa-chevron-up"></i>`
          : `+${forro.colores.length - 2} colores <i class="fa-solid fa-chevron-down"></i>`}
      </button>
    ` : "";

    const bloqueImagen = imagenActiva ? `
      <div class="card-img forro-card-img" onclick="abrirModalForro(${forro.id})">
        <span class="forro-ref-badge">
          <i class="fa-solid fa-image"></i> ${tieneFotoRealColor ? "Foto real" : "Diseño de referencia"}
        </span>
        <img src="${imagenActiva}" alt="Forro ${forro.modelo} ${colorActivo.nombre}"
             onerror="this.outerHTML='<i class=\\'fa-solid fa-shield fallback-icon\\'></i>'">
        <span class="view-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> Ver diseño</span>
      </div>
    ` : "";

    return `
      <article class="card forro-card">
        ${bloqueImagen}
        <div class="card-body">
          <div class="forro-card-header">
            <span class="forro-brand-tag">${forro.marca}</span>
            <span class="forro-style-tag">${forro.estilo}</span>
          </div>

          <h3 class="forro-title" onclick="abrirModalForro(${forro.id})">${forro.modelo}</h3>
          <p class="forro-subtitle">Toca un color para seleccionarlo:</p>

          <div class="forro-colors-list">
            ${pillsColores}
            ${botonExpandir}
          </div>

          <div class="forro-selected-bar">
            <span class="color-dot" style="background: ${colorActivo.hex};"></span>
            <span>Elegido: <strong>${colorActivo.nombre}</strong></span>
          </div>

          <div class="forro-actions">
            <button type="button" class="btn-forro-ws" onclick="consultarForroWhatsApp(${forro.id})">
              <i class="fa-brands fa-whatsapp"></i> Consultar color
            </button>
            <button type="button" class="btn-add" onclick="agregarForroAlCarrito(${forro.id})">
              <i class="fa-solid fa-plus"></i> Pedir
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function abrirModalForro(forroId) {
  if (typeof FORROS_IFOX === "undefined") return;
  const forro = FORROS_IFOX.find(f => f.id === forroId);
  if (!forro) return;

  const indiceActivo = colorSeleccionadoForro[forro.id] ?? 0;
  const colorActivo = forro.colores[indiceActivo] || forro.colores[0];
  const imagenActiva = colorActivo.imagen || forro.imagen;
  const tieneMuchosColores = forro.colores.length > 4;

  const pillsColores = forro.colores.map((c, idx) => `
    <button type="button"
            class="color-pill ${idx === indiceActivo ? "selected" : ""}"
            onclick="seleccionarColorForro(${forro.id}, ${idx}, true)">
      <span class="color-dot" style="background: ${c.hex};"></span>
      <span>${c.nombre}</span>
    </button>
  `).join("");

  const contenidoImg = imagenActiva
    ? `<img src="${imagenActiva}" alt="Forro ${forro.modelo} ${colorActivo.nombre}" onerror="this.outerHTML='<i class=\\'fa-solid fa-shield fallback-icon\\'></i>'">`
    : `<i class="fa-solid fa-shield fallback-icon"></i>`;

  const avisoScrollColores = tieneMuchosColores ? `
    <div class="colors-scroll-hint">
      <i class="fa-solid fa-arrows-up-down"></i>
      <span>Desliza los colores arriba o abajo para ver todos (${forro.colores.length})</span>
    </div>
  ` : "";

  modalContent.innerHTML = `
    <button type="button" class="modal-close" onclick="cerrarModal()" aria-label="Cerrar">&times;</button>
    <div class="modal-img" style="background: #0f172a;">
      ${contenidoImg}
    </div>
    <div class="modal-details">
      <span class="card-category">${forro.marca} • ${forro.estilo}</span>
      <h2>Forro ${forro.modelo}</h2>
      <p style="font-size:0.84rem; color:#64748b;">Selecciona el color que deseas consultar en tienda:</p>

      ${avisoScrollColores}

      <div class="modal-forro-colors">
        ${pillsColores}
      </div>

      <div class="forro-selected-bar" style="margin-top: 0;">
        <span class="color-dot" style="background: ${colorActivo.hex};"></span>
        <span>Color seleccionado: <strong>${colorActivo.nombre}</strong></span>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn-direct-ws" onclick="cerrarModal(); consultarForroWhatsApp(${forro.id});">
          <i class="fa-brands fa-whatsapp"></i> Consultar disponibilidad por WhatsApp
        </button>
        <button type="button" class="btn-modal-cart" onclick="cerrarModal(); agregarForroAlCarrito(${forro.id});">
          <i class="fa-solid fa-cart-plus"></i> Agregar a mi lista de pedido
        </button>
      </div>
    </div>
  `;

  productModal.classList.add("open");
  activarDeteccionModal();
}

function consultarForroWhatsApp(forroId) {
  if (typeof FORROS_IFOX === "undefined") return;
  const forro = FORROS_IFOX.find(f => f.id === forroId);
  if (!forro) return;

  const indiceActivo = colorSeleccionadoForro[forro.id] ?? 0;
  const colorActivo = forro.colores[indiceActivo] || forro.colores[0];

  const mensaje = `Hola *IFOX CELL*, me interesa un forro para *${forro.modelo}* (${forro.estilo}) en color *${colorActivo.nombre}*. ¿Lo tienen disponible en tienda?`;
  abrirSelectorWhatsApp(mensaje);
}

function agregarForroAlCarrito(forroId) {
  if (typeof FORROS_IFOX === "undefined") return;
  const forro = FORROS_IFOX.find(f => f.id === forroId);
  if (!forro) return;

  const indiceActivo = colorSeleccionadoForro[forro.id] ?? 0;
  const colorActivo = forro.colores[indiceActivo] || forro.colores[0];
  const idUnico = `forro-${forro.id}-${indiceActivo}`;

  const existente = carrito.find(item => item.id === idUnico);
  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({
      id: idUnico,
      esForro: true,
      nombre: `Forro ${forro.modelo} (${colorActivo.nombre})`,
      precio: 0,
      cantidad: 1
    });
  }

  guardarEstado();
  actualizarCarrito();
  cartOverlay.classList.add("open");
}

// Lógica del Comparador de Equipos
function toggleComparar(id) {
  if (listaComparar.includes(id)) {
    listaComparar = listaComparar.filter(item => item !== id);
  } else {
    if (listaComparar.length >= 2) {
      listaComparar.shift();
    }
    listaComparar.push(id);

    if (listaComparar.length === 1 && !guiaCompararMostrada) {
      guiaCompararMostrada = true;
      const prod = INVENTARIO_IFOX.find(p => p.id === id);
      mostrarGuiaComparar(prod ? prod.nombre : "tu primer equipo");
    }
  }
  guardarEstado();
  actualizarBarraComparar();
  mostrarProductos();
}

function mostrarGuiaComparar(nombreEquipo) {
  document.getElementById("guide-selected-text").textContent =
    `Ya seleccionaste: ${nombreEquipo}`;
  compareGuideModal.classList.add("open");
}

function cerrarGuiaComparar() {
  compareGuideModal.classList.remove("open");
}

function limpiarComparador() {
  listaComparar = [];
  guardarEstado();
  actualizarBarraComparar();
  mostrarProductos();
}

function actualizarBarraComparar() {
  const bar = document.getElementById("compare-bar");
  const status = document.getElementById("compare-status");
  const btnOpen = document.getElementById("open-compare-btn");

  if (listaComparar.length === 0) {
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden");
  const nombres = listaComparar.map(id => {
    const p = INVENTARIO_IFOX.find(item => item.id === id);
    return p ? p.nombre : "";
  });

  if (listaComparar.length === 1) {
    status.textContent = `${nombres[0]} (elige 1 más)`;
    btnOpen.disabled = true;
  } else {
    status.textContent = `${nombres[0]} vs ${nombres[1]}`;
    btnOpen.disabled = false;
  }
}

function abrirComparador() {
  if (listaComparar.length < 2) return;
  const p1 = INVENTARIO_IFOX.find(p => p.id === listaComparar[0]);
  const p2 = INVENTARIO_IFOX.find(p => p.id === listaComparar[1]);
  if (!p1 || !p2) return;

  const precio1 = p1.precio > 0 ? `$${p1.precio}` : "Consultar";
  const precio2 = p2.precio > 0 ? `$${p2.precio}` : "Consultar";

  compareContent.innerHTML = `
    <button type="button" class="modal-close" onclick="cerrarComparador()" aria-label="Cerrar">&times;</button>
    <h2><i class="fa-solid fa-scale-balanced"></i> Comparativa de Equipos</h2>
    <table class="compare-table">
      <thead>
        <tr>
          <th class="row-label">Característica</th>
          <th>
            <div class="compare-prod-header">
              <img src="${p1.imagen}" alt="${p1.nombre}">
              <h4>${p1.nombre}</h4>
            </div>
          </th>
          <th>
            <div class="compare-prod-header">
              <img src="${p2.imagen}" alt="${p2.nombre}">
              <h4>${p2.nombre}</h4>
            </div>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th class="row-label">Condición</th>
          <td>${p1.estado}</td>
          <td>${p2.estado}</td>
        </tr>
        <tr>
          <th class="row-label">Salud de Batería</th>
          <td><strong>${p1.bateria ? p1.bateria + "%" : "N/A"}</strong></td>
          <td><strong>${p2.bateria ? p2.bateria + "%" : "N/A"}</strong></td>
        </tr>
        <tr>
          <th class="row-label">Detalles</th>
          <td>${p1.specs}</td>
          <td>${p2.specs}</td>
        </tr>
        <tr>
          <th class="row-label">Incluye</th>
          <td>${p1.incluye}</td>
          <td>${p2.incluye}</td>
        </tr>
        <tr>
          <th class="row-label">Precio</th>
          <td><strong style="color:var(--accent); font-size:1.05rem;">${precio1}</strong></td>
          <td><strong style="color:var(--accent); font-size:1.05rem;">${precio2}</strong></td>
        </tr>
        <tr>
          <th class="row-label">Acción</th>
          <td>
            <button type="button" class="btn-direct-ws" style="width:100%; font-size:0.8rem; padding:9px;" onclick="cerrarComparador(); consultarEquipoDirecto(${p1.id});">
              <i class="fa-brands fa-whatsapp"></i> Elegir este
            </button>
          </td>
          <td>
            <button type="button" class="btn-direct-ws" style="width:100%; font-size:0.8rem; padding:9px;" onclick="cerrarComparador(); consultarEquipoDirecto(${p2.id});">
              <i class="fa-brands fa-whatsapp"></i> Elegir este
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  `;

  compareModal.classList.add("open");
}

function cerrarComparador() {
  compareModal.classList.remove("open");
}

// Modal de Ficha Individual
function abrirModal(id) {
  const prod = INVENTARIO_IFOX.find(p => p.id === id);
  if (!prod) return;

  const textoPrecio = prod.precio > 0 ? `$${prod.precio}` : "Precio por consultar";
  const colorBateria = prod.bateria >= 90 ? "#16a34a" : "#2563eb";

  modalContent.innerHTML = `
    <button type="button" class="modal-close" onclick="cerrarModal()" aria-label="Cerrar">&times;</button>
    <div class="modal-img">
      <img src="${prod.imagen}" alt="${prod.nombre}" style="${prod.enfoque ? `object-position: ${prod.enfoque};` : ""}"
           onerror="this.outerHTML='<i class=\\'fa-solid fa-mobile-screen-button fallback-icon\\'></i>'">
    </div>
    <div class="modal-details">
      <span class="card-category">${prod.categoria} • ${prod.estado}</span>
      <h2>${prod.nombre}</h2>
      <div class="modal-price">${textoPrecio}</div>

      ${prod.bateria ? `
        <div class="battery-box">
          <div class="battery-header">
            <span><i class="fa-solid fa-battery-three-quarters"></i> Salud de Batería</span>
            <span>${prod.bateria}%</span>
          </div>
          <div class="battery-track">
            <div class="battery-fill" style="width:${prod.bateria}%; background:${colorBateria};"></div>
          </div>
        </div>
      ` : ""}

      <ul class="modal-list">
        <li><i class="fa-solid fa-microchip"></i> <span>${prod.specs}</span></li>
        <li><i class="fa-solid fa-box-open"></i> <span><strong>Incluye:</strong> ${prod.incluye}</span></li>
        <li><i class="fa-solid fa-shield-halved"></i> <span>${prod.garantia}</span></li>
      </ul>

      <div class="modal-actions">
        <button type="button" class="btn-direct-ws" onclick="cerrarModal(); consultarEquipoDirecto(${prod.id});">
          <i class="fa-brands fa-whatsapp"></i> Consultar este equipo por WhatsApp
        </button>
        <button type="button" class="btn-modal-cart" onclick="cerrarModal(); agregarAlCarrito(${prod.id});">
          <i class="fa-solid fa-cart-plus"></i> Agregar a mi lista de pedido
        </button>
      </div>
    </div>
  `;

  productModal.classList.add("open");
  activarDeteccionModal();
}

function cerrarModal() {
  productModal.classList.remove("open");
}

function consultarEquipoDirecto(id) {
  const prod = INVENTARIO_IFOX.find(p => p.id === id);
  if (!prod) return;
  const mensaje = `Hola *IFOX CELL*, me interesa el *${prod.nombre}* (${prod.specs}). ¿Sigue disponible?`;
  abrirSelectorWhatsApp(mensaje);
}

function agregarAlCarrito(id) {
  const producto = obtenerCatalogoCompleto().find(p => p.id === id);
  if (!producto) return;
  const existente = carrito.find(item => item.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarEstado();
  actualizarCarrito();
  cartOverlay.classList.add("open");
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find(i => i.id === id);
  if (!item) return;

  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(i => i.id !== id);
  }
  guardarEstado();
  actualizarCarrito();
}

function actualizarCarrito() {
  const totalUnidades = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  const totalDinero = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

  cartCount.textContent = totalUnidades;
  cartTotal.textContent = totalDinero > 0 ? `$${totalDinero}` : "Por confirmar";
  sendWsBtn.disabled = carrito.length === 0;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Aún no has seleccionado ningún artículo.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito.map(item => {
    const subtotalTexto = item.precio > 0 ? `$${item.precio * item.cantidad}` : "Precio por consultar";
    const idParam = typeof item.id === "string" ? `'${item.id}'` : item.id;
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.nombre}</h4>
          <span>${subtotalTexto}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="cambiarCantidad(${idParam}, -1)">-</button>
          <strong>${item.cantidad}</strong>
          <button type="button" class="qty-btn" onclick="cambiarCantidad(${idParam}, 1)">+</button>
        </div>
      </div>
    `;
  }).join("");
}

// Los pedidos del carrito van directo a Atención de Ventas
sendWsBtn.addEventListener("click", () => {
  if (carrito.length === 0) return;

  let mensaje = "Hola *IFOX CELL* (Atención de Ventas), me gustaría realizar el siguiente pedido:\n\n";
  let total = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    if (subtotal > 0) {
      mensaje += `• ${item.cantidad}x ${item.nombre} ($${subtotal})\n`;
      total += subtotal;
    } else {
      mensaje += `• ${item.cantidad}x ${item.nombre}\n`;
    }
  });

  if (total > 0) {
    mensaje += `\n*Total estimado:* $${total}`;
  }
  mensaje += `\n¿Me confirman disponibilidad y método de entrega?`;

  const numeroVentas = CONFIG_TIENDA.telefonoVentas || "584226363817";
  window.open(`https://wa.me/${numeroVentas}?text=${encodeURIComponent(mensaje)}`, "_blank");
});

categoryBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    categoriaActual = btn.dataset.category;
    guardarFiltros();
    mostrarProductos();
  });
});

conditionBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    conditionBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    condicionActual = btn.dataset.condition;
    guardarFiltros();
    mostrarProductos();
  });
});

document.querySelectorAll(".rep-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".rep-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    tipoRepuestoActual = btn.dataset.reptipo;
    guardarFiltros();
    mostrarRepuestos();
  });
});

document.querySelectorAll(".forro-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".forro-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    marcaForroActual = btn.dataset.forromarca;
    modeloForroActual = "Todos";
    guardarFiltros();
    cargarModelosForros();
    mostrarForros();
  });
});

searchInput.addEventListener("input", (e) => {
  textoBusqueda = e.target.value;
  guardarFiltros();
  mostrarProductos();
});

if (searchRepuestoInput) {
  searchRepuestoInput.addEventListener("input", (e) => {
    textoBusquedaRepuesto = e.target.value;
    guardarFiltros();
    mostrarRepuestos();
  });
}

if (searchForroInput) {
  searchForroInput.addEventListener("input", (e) => {
    textoBusquedaForro = e.target.value;
    guardarFiltros();
    mostrarForros();
  });
}

productModal.addEventListener("click", (e) => {
  if (e.target === productModal) cerrarModal();
});

compareModal.addEventListener("click", (e) => {
  if (e.target === compareModal) cerrarComparador();
});

compareGuideModal.addEventListener("click", (e) => {
  if (e.target === compareGuideModal) cerrarGuiaComparar();
});

wsSelectorModal.addEventListener("click", (e) => {
  if (e.target === wsSelectorModal) cerrarSelectorWhatsApp();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarModal();
    cerrarComparador();
    cerrarGuiaComparar();
    cerrarSelectorWhatsApp();
    cartOverlay.classList.remove("open");
  }
});

document.getElementById("open-cart-btn").addEventListener("click", () => cartOverlay.classList.add("open"));
document.getElementById("close-cart-btn").addEventListener("click", () => cartOverlay.classList.remove("open"));
cartOverlay.addEventListener("click", (e) => {
  if (e.target === cartOverlay) cartOverlay.classList.remove("open");
});

// Activa scroll en fotos verticales y muestra aviso de 5s solo en teléfono
function configurarScrollImagenModal(img) {
  const box = img.closest(".modal-img");
  const modalBox = img.closest(".modal-box");
  if (!box || !modalBox || !img.naturalWidth) return;

  const proporcionImagen = img.naturalHeight / img.naturalWidth;
  const anchoCaja = box.clientWidth || (window.innerWidth <= 640 ? window.innerWidth - 32 : 360);
  const altoCaja = box.clientHeight || (window.innerWidth <= 640 ? 270 : 380);
  const proporcionCaja = altoCaja / anchoCaja;
  const necesitaScroll = proporcionImagen > proporcionCaja * 1.05;

  box.classList.toggle("scrollable", necesitaScroll);
  box.scrollTop = 0;

  const avisoPrevio = modalBox.querySelector(".mobile-scroll-toast");
  if (avisoPrevio) avisoPrevio.remove();

  if (necesitaScroll && window.innerWidth <= 640) {
    const toast = document.createElement("div");
    toast.className = "mobile-scroll-toast";
    toast.innerHTML = `<i class="fa-solid fa-arrows-up-down"></i> Desliza la foto arriba o abajo`;
    modalBox.appendChild(toast);

    setTimeout(() => toast.classList.add("hide"), 4550);
    setTimeout(() => toast.remove(), 5000);
  }
}

function activarDeteccionModal() {
  const imgModal = modalContent.querySelector(".modal-img img");
  if (!imgModal) return;

  if (imgModal.complete && imgModal.naturalWidth > 0) {
    requestAnimationFrame(() => configurarScrollImagenModal(imgModal));
  } else {
    imgModal.addEventListener("load", () => configurarScrollImagenModal(imgModal), { once: true });
  }
}

// Inicializar cargando los datos y filtros guardados del usuario
cargarEstado();
cargarModelosRepuestos();
cargarModelosForros();
cargarFiltros();
actualizarCarrito();
actualizarBarraComparar();
mostrarProductos();
mostrarRepuestos();
mostrarForros();
restaurarVistaGuardada();