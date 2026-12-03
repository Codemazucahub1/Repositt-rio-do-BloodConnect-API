
document.querySelector("#formSolicitacao")?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const mensagem = document.querySelector("#mensagemSolicitacao");

    const dados = {
        emailContato: document.querySelector("#solEmail").value.trim(),
        tipoSanguineo: document.querySelector("#solTipo").value,
        quantidadeBolsas: Number(document.querySelector("#solQuantidade").value)
    };

    try {
        await requisicao(`${API}/solicitacoes`, {
            method: "POST",
            body: JSON.stringify(dados)
        });

        mostrarMensagem(mensagem, "Solicitação enviada com sucesso!");
        form.reset();

    } catch (erro) {
        mostrarMensagem(mensagem, erro.message, true);
    }
});
