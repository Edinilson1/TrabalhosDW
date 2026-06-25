const mais = document.querySelector(".bx-plus");
const menos = document.querySelector(".bx-minus");
const resetar = document.querySelector(".bx-undo");
const contador = document.querySelector(".contador");

let valor = 0;

mais.addEventListener("click", () => {
    valor++;
    contador.innerText = valor;
});

menos.addEventListener("click", () => {
    valor--;
    contador.innerText = valor;
});

resetar.addEventListener("click", () => {
    valor = 0;
    contador.innerText = valor;
});