
const lista = document.querySelector("#listaSolicitacoes");

let solicitacoes = [];

async function carregarSolicitacoes() {
    try {
        solicitacoes = await requisicao(`${API}/solicitacoes`);
        filtrarSolicitacoes();

    } catch (erro) {
        lista.innerHTML = "";

        const p = document.createElement("p");
        p.className = "empty";
        p.textContent = erro.message;

        lista.append(p);
    }
}

function filtrarSolicitacoes() {
    const tipo = document.querySelector("#filtroTipo").value;
    const status = document.querySelector("#filtroStatus").value;

    const filtradas = solicitacoes.filter(item => {
        const combinaTipo = !tipo || item.tipo_sanguineo === tipo;
        const combinaStatus = !status || item.status === status;

        return combinaTipo && combinaStatus;
    });

    lista.innerHTML = "";

    if (filtradas.length === 0) {
        lista.innerHTML = '<p class="empty">Nenhuma solicitação encontrada.</p>';
        return;
    }

    filtradas.forEach(item => {
        const card = document.createElement("article");
        card.className = "request-item";

        const titulo = document.createElement("h3");
        titulo.textContent = `Precisamos de sangue ${item.tipo_sanguineo}!`;

        const instituicao = document.createElement("p");
        instituicao.textContent = `Instituição: ${item.instituicao}`;

        const quantidade = document.createElement("p");
        quantidade.textContent = `Quantidade: ${item.quantidade_bolsas} bolsas`;

        const local = document.createElement("p");
        local.textContent = `Endereço: ${item.endereco || "Não informado"}`;

        const statusEl = document.createElement("span");
        statusEl.className = "status";
        statusEl.textContent = item.status;

        const aviso = document.createElement("p");
        aviso.textContent = "Procure um hemocentro da sua cidade para realizar sua doação.";

        card.append(titulo, instituicao, quantidade, local, statusEl, aviso);

        lista.append(card);
    });
}

document.querySelector("#filtroTipo").addEventListener("change", filtrarSolicitacoes);
document.querySelector("#filtroStatus").addEventListener("change", filtrarSolicitacoes);

carregarSolicitacoes();
