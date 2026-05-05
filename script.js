let crescimento = 0;
let faseAtual = 1;

function ajustarAgua() {
    if (crescimento < 100) {
        crescimento += 10;
        atualizarInterface();
    }
}

function ajustarLuz() {
    if (crescimento < 100) {
        crescimento += 15;
        atualizarInterface();
    }
}

function atualizarInterface() {
    document.getElementById('progresso').innerText = crescimento;
    if (crescimento >= 100) {
        document.getElementById('btn-proximo').style.display = 'block';
        alert("Tomates colhidos com sucesso e baixo impacto ambiental!");
    }
}

function proximaFase() {
    const container = document.getElementById('game-container');
    if (faseAtual === 1) {
        faseAtual = 2;
        container.innerHTML = `
            <h2>Fase 2: Mercado Sustentável</h2>
            <p>Seus tomates chegaram ao mercado com zero desperdício!</p>
            <button onclick="finalizar()">Ir para o Consumidor</button>
        `;
    }
}

function finalizar() {
    document.getElementById('game-container').innerHTML = `
        <h2>Fase 3: Consumo Consciente</h2>
        <p>O consumidor recebeu um alimento saudável e rastreável.</p>
        <p><strong>Missão Cumprida: Equilíbrio Alcançado!</strong></p>
        <button onclick="location.reload()">Reiniciar Ciclo</button>
    `;
}