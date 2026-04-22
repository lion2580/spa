/* =========================
   MODAL SERVICIOS
========================= */

// 🔹 estado global
window.seleccion = window.seleccion || [];


/* =========================
   ABRIR MODAL
========================= */
window.abrirModal = function(tipo){

  mostrarToast("Selecciona los servicios que deseas"); // ✅ AQUÍ

  const modal = document.getElementById("modalServicios");
  const titulo = document.getElementById("modalTitulo");
  const lista = document.getElementById("modalLista");

  let servicios = [];
/* =========================
   DATOS DE SERVICIOS
========================= */
if(tipo === "unas"){
  titulo.innerText = "Servicios de Uñas";
  servicios = [
    {nombre:"Manicure", precio:20000},
    {nombre:"Pedicure", precio:25000},
    {nombre:"Semipermanente", precio:30000},
    {nombre:"Acrílicas", precio:45000},
    {nombre:"Polygel", precio:40000},
    {nombre:"Press On", precio:30000}
  ];
}

else if(tipo === "cabello"){
  titulo.innerText = "Servicios de Cabello";
  servicios = [
    {nombre:"Keratina", precio:80000},
    {nombre:"Cepillado", precio:20000},
    {nombre:"Planchado", precio:25000},
    {nombre:"Tinturado", precio:60000},
    {nombre:"Trenzas", precio:50000}
  ];
}

else if(tipo === "facial"){
  titulo.innerText = "Belleza Facial";
  servicios = [
    {nombre:"Pestañas punto a punto", precio:30000},
    {nombre:"Depilación con cera", precio:20000}
  ];
}

else if(tipo === "spa"){
  titulo.innerText = "Experiencia Spa";
  servicios = [
    {nombre:"Jelly Spa", precio:35000},
    {nombre:"Relajación en casa", precio:50000}
  ];
}

else if(tipo === "eventos"){
  titulo.innerText = "Eventos";
  servicios = [
    {nombre:"Maquillaje profesional", precio:60000},
    {nombre:"Peinados", precio:50000},
    {nombre:"Eventos especiales", precio:80000}
  ];
}

  /* =========================
     RENDER SERVICIOS
  ========================= */
  lista.innerHTML = servicios.map(s => {

    const activo = window.seleccion.some(sel => sel.nombre === s.nombre);

    return `
      <div class="item-servicio ${activo ? 'activo' : ''}"
           onclick="window.toggleServicio('${s.nombre}', ${s.precio}, this)">
        <span>${s.nombre}</span>
        <span class="precio">$${s.precio}</span>
      </div>
    `;
  }).join("");

  // 🔥 SOLO si existe (evita romper)
  if(typeof actualizarResumen === "function"){
    actualizarResumen();
  }

  modal.style.display = "flex";
};


/* =========================
   TOGGLE SERVICIO
========================= */
window.toggleServicio = function(nombre, precio, elemento){

  const index = window.seleccion.findIndex(s => s.nombre === nombre);

  if(index > -1){
    window.seleccion.splice(index,1);
    elemento.classList.remove("activo");
  }else{
    window.seleccion.push({nombre, precio});
    elemento.classList.add("activo");
  }

  if(typeof actualizarResumen === "function"){
    actualizarResumen();
  }
};


/* =========================
   CERRAR MODAL
========================= */
window.cerrarModal = function(){
  document.getElementById("modalServicios").style.display = "none";
};