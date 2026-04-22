/* =========================
   🎬 CARRUSEL PRO (SIN BUGS)
========================= */

const track = document.getElementById("track");
const slides = document.querySelectorAll(".slide-item");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

/* =========================
   OBTENER ANCHO REAL + GAP
========================= */
function getSlideWidth(){
  const slide = document.querySelector(".slide-item");
  const style = window.getComputedStyle(track);
  const gap = parseInt(style.gap) || 0;
  return slide.offsetWidth + gap;
}

/* =========================
   SLIDES VISIBLES
========================= */
function getSlidesVisibles(){
  const containerWidth = document.querySelector(".carrusel-container").offsetWidth;
  return Math.floor(containerWidth / getSlideWidth());
}

/* =========================
   MOVER
========================= */
function moverCarrusel(){
  const slideWidth = getSlideWidth();
  track.style.transform = `translateX(-${index * slideWidth}px)`;
}

/* =========================
   SIGUIENTE
========================= */
next.addEventListener("click", ()=>{

  const visibles = getSlidesVisibles();
  const maxIndex = slides.length - visibles;

  if(index < maxIndex){
    index++;
  }else{
    index = 0; // 🔁 ciclo limpio
  }

  moverCarrusel();
});

/* =========================
   ANTERIOR
========================= */
prev.addEventListener("click", ()=>{

  const visibles = getSlidesVisibles();
  const maxIndex = slides.length - visibles;

  if(index > 0){
    index--;
  }else{
    index = maxIndex; // 🔁 ciclo inverso
  }

  moverCarrusel();
});

/* =========================
   FIX RESPONSIVE
========================= */
window.addEventListener("resize", ()=>{
  index = 0; // 🔥 evita bugs al cambiar tamaño
  moverCarrusel();
});