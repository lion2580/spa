/* =========================
   GLOBAL INIT
========================= */

document.addEventListener("click", function(e){

  // 🔹 cerrar modal servicios al hacer click fuera
  if(e.target.id === "modalServicios"){
    window.cerrarModal && window.cerrarModal();
  }

  // 🔹 cerrar carrito al hacer click fuera
  if(e.target.id === "modalCarrito"){
    window.cerrarCarrito && window.cerrarCarrito();
  }

});
/* =========================
   UX
========================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});
/* =========================
   🔔 TOAST
========================= */
window.mostrarToast = function(mensaje){

  const toast = document.getElementById("toast");

  toast.innerText = mensaje;
  toast.classList.add("show");

  setTimeout(()=>{
    toast.classList.remove("show");
  }, 2500);
};