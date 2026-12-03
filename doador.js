const formDoador = document.querySelector("#formDoador");

formDoador?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const mensagem = document.querySelector("#mensagemDoador");

    const dados = Object.fromEntries(new FormData(formDoador).entries());

    dados.nome = document.querySelector("#nome").value.trim();
    dados.email = document.querySelector("#email").value.trim();
    dados.cidade = document.querySelector("#cidade").value.trim();

    try {
        const resultado = await requisicao(`${API}/doadores/formulario`, {
            method: "POST",
            body: JSON.stringify(dados)
        });

        mostrarMensagem(mensagem, "Formulário salvo com sucesso!");

    } catch (erro) {
        mostrarMensagem(mensagem, erro.message, true);
    }
});