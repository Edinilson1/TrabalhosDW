const select = document.getElementById("fundo");
const body = document.body;

select.addEventListener("change", () => {
    body.classList.remove("azul", "verde", "branco");

    const corSelecionada = select.value;

    body.classList.add(corSelecionada);
});