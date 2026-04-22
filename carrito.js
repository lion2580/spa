function renderResumenCheckout(){

  const contenedor = document.getElementById("resumenCheckout");

  if(!contenedor) return;

  if(!window.seleccion || window.seleccion.length === 0){
    contenedor.innerHTML = "<p>No hay servicios seleccionados</p>";
    return;
  }

  let total = 0;

  contenedor.innerHTML = window.seleccion.map(s => {
    total += s.precio;

    return `
      <div class="item-resumen">
        <span>${s.nombre}</span>
        <strong>$${s.precio.toLocaleString()}</strong>
      </div>
    `;
  }).join("") + `
    <div class="total-resumen">
      Total: $${total.toLocaleString()}
    </div>
  `;
}
/* =========================
   🧾 CHECKOUT CONTROL
========================= */
window.abrirCheckout = function(){


  const modal = document.getElementById("modalCheckout");
  modal.style.display = "flex";

  renderResumenCheckout(); // 🔥 ESTA LÍNEA ES LA CLAVE

  if(window.seleccion.length === 0){
    mostrarToast("Selecciona al menos un servicio");
    return;
  }

  if(!window.metodoPago){
    mostrarToast("Selecciona un método de pago");
    return;
  }

  // 💣 SI ES NEQUI
  if(window.metodoPago === "Nequi"){
    document.getElementById("modalNequi").style.display = "flex";
    return;
  }

  // 💵 SI ES EFECTIVO → RENDER RESUMEN
  const resumen = document.getElementById("resumenCheckout");

  let total = 0;

  resumen.innerHTML = window.seleccion.map(s=>{
    total += Number(s.precio);

    return `
      <div class="item-resumen">
        <span>${s.nombre}</span>
        <span>$${s.precio}</span>
      </div>
    `;
  }).join("");

  resumen.innerHTML += `
    <div class="total-resumen">
      Total: $${total}
    </div>
  `;

  document.getElementById("modalCheckout").style.display = "flex";
};
window.cerrarCheckout = function(){
  document.getElementById("modalCheckout").style.display = "none";
};
/* =========================
   📲 ENVIAR PEDIDO
========================= */
window.enviarPedido = function(){

  const nombre = document.getElementById("nombre").value;
  const direccion = document.getElementById("direccion").value;
  const barrio = document.getElementById("barrio").value;
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const notas = document.getElementById("notas").value;

  if(!nombre || !direccion || !barrio){
    mostrarToast("Completa los datos principales");
    return;
  }
if(!barrio){
  mostrarToast("Selecciona tu localidad");
  return;
}
  let total = 0;

  let mensaje = "Hola, quiero reservar:%0A%0A";
  mensaje += "🧾 Servicios:%0A";

  window.seleccion.forEach(s=>{
    mensaje += `• ${s.nombre} - $${s.precio}%0A`;
    total += s.precio;
  });

  mensaje += `%0A💰 Total: $${total}`;
  mensaje += `%0A💳 Método de pago: ${window.metodoPago}`;

  mensaje += `%0A%0A📍 Dirección: ${direccion}`;
  mensaje += `%0A🏠 Barrio: ${barrio}`;
  mensaje += `%0A📅 Fecha: ${fecha}`;
  mensaje += `%0A🕒 Hora: ${hora}`;

  if(notas){
    mensaje += `%0A📝 Notas: ${notas}`;
  }

  mensaje += `%0A%0A👤 Nombre: ${nombre}`;

  window.location.href = `https://wa.me/573116862960?text=${mensaje}`;
};
/* =========================
   💳 MÉTODO DE PAGO
========================= */
window.metodoPago = window.metodoPago || null;

window.seleccionarPago = function(tipo){

  window.metodoPago = tipo;

  console.log("Método de pago:", window.metodoPago);

  document.getElementById("btnEfectivo").classList.remove("activo");
  document.getElementById("btnNequi").classList.remove("activo");

  if(tipo === "Efectivo"){
    document.getElementById("btnEfectivo").classList.add("activo");
  }else{
    document.getElementById("btnNequi").classList.add("activo");
  }

  // 🔥 refrescar carrito
  if(typeof abrirCarrito === "function"){
    abrirCarrito();
  }
};
/* =========================
   💳 NEQUI
========================= */
window.cerrarNequi = function(){
  document.getElementById("modalNequi").style.display = "none";
};

window.confirmarPagoNequi = function(){

  // cerrar modal pago
  cerrarNequi();

  // abrir checkout
  document.getElementById("modalCheckout").style.display = "flex";
};
/* =========================
   🧹 VACIAR CARRITO
========================= */
window.vaciarCarrito = function(){

  if(window.seleccion.length === 0){
    mostrarToast("No hay servicios para eliminar");
    return;
  }

  window.seleccion = [];

  actualizarResumen();
  abrirCarrito();

  mostrarToast("Selección eliminada");
};

/* =========================
   BOTÓN MODAL → ABRIR CARRITO
========================= */
window.irAlCarrito = function(){

  if(window.seleccion.length === 0) return;

  abrirCarrito();
};
/* =========================
   📊 ACTUALIZAR RESUMEN GLOBAL
========================= */
window.actualizarResumen = function(){

  const lista = document.getElementById("seleccionados");
  const contador = document.getElementById("contador");
  const btn = document.getElementById("btnWhatsApp");

  // 🔹 lista del modal
  if(lista){
    lista.innerHTML = window.seleccion.map(s => `
      <li>
        ${s.nombre} - $${s.precio}
        <span onclick="window.eliminarServicio('${s.nombre}')" 
              style="color:red; cursor:pointer;">
          ✕
        </span>
      </li>
    `).join("");
  }

  // 🔹 contador carrito
  if(contador){
    contador.innerText = window.seleccion.length;
  }

  // 🔹 botón WhatsApp del modal
  if(btn){
    let mensaje = "Hola, quiero reservar:%0A";

    window.seleccion.forEach(s=>{
      mensaje += `• ${s.nombre} - $${s.precio}%0A`;
    });

    btn.href = `https://wa.me/573116862960?text=${mensaje}`;

    if(window.seleccion.length === 0){
      btn.style.opacity = "0.5";
      btn.style.pointerEvents = "none";
    }else{
      btn.style.opacity = "1";
      btn.style.pointerEvents = "auto";
    }
  }

};
/* =========================
   ❌ ELIMINAR SERVICIO
========================= */
window.eliminarServicio = function(nombre){

  window.seleccion = window.seleccion.filter(s => s.nombre !== nombre);

  if(typeof actualizarResumen === "function"){
    actualizarResumen();
  }
mostrarToast("Servicio eliminado");
  const modalCarrito = document.getElementById("modalCarrito");
  if(modalCarrito && modalCarrito.style.display === "flex"){
    abrirCarrito();
  }
};

/* =========================
   🛍️ ABRIR CARRITO
========================= */
window.abrirCarrito = function(){

  const modal = document.getElementById("modalCarrito");
  const lista = document.getElementById("listaCarrito");
  const btn = document.getElementById("btnWhatsAppCarrito");

  let total = 0;

  lista.innerHTML = window.seleccion.map(s => {
    total += s.precio;

    return `
<li class="item-carrito">

  <div class="info">
    <span class="nombre">${s.nombre}</span>
    <span class="precio">$${s.precio}</span>
  </div>

  <button onclick="window.eliminarServicio('${s.nombre}')" class="btn-eliminar">
    ✕
  </button>

</li>
    `;
  }).join("");

// 🔥 ACTUALIZAR TOTAL
document.getElementById("totalCarrito").innerHTML = `
  <strong>Total: $${total}</strong>
`;
  /* =========================
     VALIDACIÓN BOTÓN
  ========================= */
  if(window.seleccion.length === 0 || !window.metodoPago){
    btn.style.opacity = "0.5";
    btn.style.pointerEvents = "none";
  }else{
    btn.style.opacity = "1";
    btn.style.pointerEvents = "auto";
  }

  modal.style.display = "flex";
};

/* =========================
   ❎ CERRAR CARRITO
========================= */
window.cerrarCarrito = function(){
  document.getElementById("modalCarrito").style.display = "none";
};
