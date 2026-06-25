const value = document.querySelector(".total");
const filmes = document.querySelectorAll(".filme");
const carrinho = document.querySelector(".bx-cart");

let total = 0;

filmes.forEach(filme => {
  const btnMais = filme.querySelector(".bx-plus");
  const btnMenos = filme.querySelector(".bx-minus");
  const qtdEl = filme.querySelector(".q");
  const precoTexto = filme.querySelector(".valor").textContent;
  const name = filme.querySelector(".titulo").textContent;

  const preco = parseFloat(
    precoTexto.replace("R$", "").trim().replace(",", ".")
  );

  let quantidade = Number(localStorage.getItem(name)) || 0;

  qtdEl.textContent = quantidade;
  total += quantidade * preco;

  btnMais.addEventListener("click", () => {
    quantidade++;
    total += preco;

    qtdEl.textContent = quantidade;

    salvar(name, quantidade);
    atualizarTotal();
  });

  btnMenos.addEventListener("click", () => {
    if (quantidade > 0) {
      quantidade--;
      total -= preco;

      qtdEl.textContent = quantidade;

      salvar(name, quantidade);
      atualizarTotal();
    }
  });
});

atualizarTotal();

function atualizarTotal() {
  value.textContent = `R$ ${total.toFixed(2).replace(".", ",")}`;
}

function salvar(filme, quantidade) {
  if (quantidade === 0) {
    localStorage.removeItem(filme);
  } else {
    localStorage.setItem(filme, quantidade);
  }
}

function get() {
  const dict = {};

  filmes.forEach(filme => {
    const name = filme.querySelector(".titulo").textContent;
    dict[name] = Number(localStorage.getItem(name)) || 0;
  });

  return dict;
}

carrinho.addEventListener("click", () => {
  window.location.href = "./carrinho/index.html"
});