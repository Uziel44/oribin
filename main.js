// Menu no celular
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");

function alternarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  botaoMenu.textContent = abrir ? "Fechar" : "Menu";
}

botaoMenu.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) alternarMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") alternarMenu(false); });

// Fotos ampliadas
const visor = document.querySelector(".visor");
const imagemVisor = visor.querySelector("img");
const passos = visor.querySelectorAll("[data-passo]");
const galeria = [...document.querySelectorAll('[data-grupo="galeria"]')];
let atual = -1;

function mostrar(src, legenda) {
  imagemVisor.src = src;
  imagemVisor.alt = legenda;
  passos.forEach((b) => { b.hidden = atual < 0; });
  if (!visor.open) visor.showModal();
}

function mostrarDaGaleria(indice) {
  atual = (indice + galeria.length) % galeria.length;
  const img = galeria[atual].querySelector("img");
  mostrar(img.getAttribute("src"), img.alt);
}

galeria.forEach((botao, i) => botao.addEventListener("click", () => mostrarDaGaleria(i)));

document.querySelectorAll("[data-foto]").forEach((botao) => {
  botao.addEventListener("click", () => {
    atual = -1;
    mostrar(botao.dataset.foto, botao.dataset.legenda);
  });
});

passos.forEach((b) => b.addEventListener("click", () => mostrarDaGaleria(atual + Number(b.dataset.passo))));
visor.querySelector("[data-fechar]").addEventListener("click", () => visor.close());
visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
visor.addEventListener("keydown", (e) => {
  if (atual < 0) return;
  if (e.key === "ArrowRight") mostrarDaGaleria(atual + 1);
  if (e.key === "ArrowLeft") mostrarDaGaleria(atual - 1);
});

document.getElementById("ano").textContent = new Date().getFullYear();
