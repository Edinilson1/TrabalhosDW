const input = document.querySelectorAll("input");
const botao = document.getElementById("verificar");

botao.addEventListener("click", () => {
    for (let i in input) {
        if (input[i].value === "") {
            input[i].classList.add("erro");
        } else {
            input[i].classList.remove("erro");
        }
    }
});