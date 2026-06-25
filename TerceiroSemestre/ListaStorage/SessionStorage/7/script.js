const btnProximo = document.getElementById('proximo');
const span = document.querySelector('span');
const pDescricao = document.getElementById('descricao');

const descricoes = [
    'Bem-vindo ao tutorial!',
    'Este é o passo 2',
    'Você está no passo 3',
    'Agora no passo 4',
    'Tutorial concluído nesta sessão!'
];

window.addEventListener('load', () => {
    let passo = parseInt(sessionStorage.getItem('passo')) || 1;
    atualizarUI(passo);
});

function atualizarUI(passo) {
    span.textContent = `Passo: ${passo}/5`;
    pDescricao.textContent = descricoes[passo - 1];
    
    if (passo === 5) {
        btnProximo.disabled = true;
        btnProximo.textContent = 'Tutorial Completo';
    } else {
        btnProximo.disabled = false;
        btnProximo.textContent = 'Próximo Passo';
    }
}

btnProximo.addEventListener('click', () => {
    let passo = parseInt(sessionStorage.getItem('passo')) || 1;
    if (passo < 5) {
        passo++;
        sessionStorage.setItem('passo', passo);
        atualizarUI(passo);
    }
});
