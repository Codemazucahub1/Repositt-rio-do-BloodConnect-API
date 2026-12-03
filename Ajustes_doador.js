
const campos = ['nome', 'cpf', 'cidade', 'email'];

const btnAlterar = document.getElementById('btnAlterar');
const btnApagar = document.getElementById('btnApagar');
const mensagem = document.getElementById('mensagemAjustes');

let modoEdicao = false;

async function carregarDoador() {

    const idDoador = localStorage.getItem('idDoador');

    if (!idDoador) {
        mensagem.textContent = 'Nenhum doador identificado.';
        return;
    }

    try {
        const resposta = await fetch(`http://localhost:3000/doadores/${idDoador}`);
        const doador = await resposta.json();

        if (!resposta.ok) {
            throw new Error(doador.mensagem);
        }

        document.getElementById('id_doador').textContent = doador.id_doador;

        campos.forEach(campo => {
            document.getElementById(campo).value = doador[campo];
        });

    } catch (erro) {
        console.log(erro);
        mensagem.textContent = 'Não foi possível carregar os dados do doador.';
    }
}

// Botão Alterar / Salvar
btnAlterar.addEventListener('click', async () => {

    if (!modoEdicao) {

        campos.forEach(campo => {
            document.getElementById(campo).readOnly = false;
        });

        btnAlterar.textContent = 'Salvar';
        modoEdicao = true;
        mensagem.textContent = 'Agora você pode editar seus dados.';

        return;
    }

    const idDoador = localStorage.getItem('idDoador');

    const dados = {};

    campos.forEach(campo => {
        dados[campo] = document.getElementById(campo).value;
    });

    try {
        const resposta = await fetch(`http://localhost:3000/doadores/${idDoador}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem);
        }

        campos.forEach(campo => {
            document.getElementById(campo).readOnly = true;
        });

        btnAlterar.textContent = 'Alterar';
        modoEdicao = false;

        mensagem.textContent = 'Dados atualizados com sucesso!';

    } catch (erro) {
        console.log(erro);
        mensagem.textContent = 'Erro ao atualizar os dados.';
    }
});

// Botão Apagar conta
btnApagar.addEventListener('click', async () => {

    const idDoador = localStorage.getItem('idDoador');

    if (!idDoador) {
        mensagem.textContent = 'Nenhum doador identificado.';
        return;
    }

    const confirmar = confirm('Tem certeza que deseja apagar sua conta? Essa ação não poderá ser desfeita.');

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`http://localhost:3000/doadores/${idDoador}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem);
        }

        localStorage.removeItem('idDoador');

        alert('Conta apagada com sucesso!');

        window.location.href = 'Login_DoadorA.html';

    } catch (erro) {
        console.log(erro);
        mensagem.textContent = 'Erro ao apagar a conta.';
    }
});

carregarDoador();
