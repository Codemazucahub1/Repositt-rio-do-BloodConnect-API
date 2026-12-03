
function selecionarTipo(tipo) {

    if (tipo === "doador") {
        window.location.href = "Login_DoadorA.html";
    }

    else if (tipo === "instituicao") {
        window.location.href = "Login_Instituicao.html";
    }

}

const idHospital = localStorage.getItem('idHospital');

const nome = document.getElementById('nome');
const cnpj = document.getElementById('cnpj');
const email = document.getElementById('email');

const btnAlterar = document.getElementById('btnAlterar');
const btnApagar = document.getElementById('btnApagar');
const mensagem = document.getElementById('mensagemAjustes');

let modoEdicao = false;


// CARREGAR DADOS DA INSTITUIÇÃO

async function carregarInstituicao() {

    if (!idHospital) {
        mensagem.textContent = 'Nenhuma instituição identificada.';
        return;
    }

    try {

        const resposta = await fetch(`http://localhost:3000/hospitais/${idHospital}`);
        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem);
        }

        nome.value = dados.nome;
        cnpj.value = dados.cnpj;
        email.value = dados.email;

    } catch (erro) {

        console.log(erro);
        mensagem.textContent = 'Não foi possível carregar os dados da instituição.';

    }

}


// BOTÃO ALTERAR

btnAlterar.addEventListener('click', async () => {

    if (!modoEdicao) {

        nome.readOnly = false;
        cnpj.readOnly = false;
        email.readOnly = false;

        btnAlterar.textContent = 'Salvar';
        modoEdicao = true;
        mensagem.textContent = '';

        return;
    }

    try {

        const resposta = await fetch(`http://localhost:3000/hospitais/${idHospital}`, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                nome: nome.value,
                cnpj: cnpj.value,
                email: email.value
            })

        });

        const resultado = await resposta.json();

        mensagem.textContent = resultado.mensagem;

        if (resposta.ok) {

            nome.readOnly = true;
            cnpj.readOnly = true;
            email.readOnly = true;

            btnAlterar.textContent = 'Alterar';
            modoEdicao = false;

        }

    } catch (erro) {

        console.log(erro);
        mensagem.textContent = 'Erro ao atualizar os dados.';

    }

});


// BOTÃO APAGAR CONTA

btnApagar.addEventListener('click', async () => {

    const confirmar = confirm('Tem certeza que deseja apagar sua conta?');

    if (!confirmar) {
        return;
    }

    try {

        const resposta = await fetch(`http://localhost:3000/hospitais/${idHospital}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent = resultado.mensagem;
            return;
        }

        localStorage.removeItem('idHospital');

        alert('Conta da instituição apagada com sucesso!');

        window.location.href = 'Login_Instituicao.html';

    } catch (erro) {

        console.log(erro);
        mensagem.textContent = 'Erro ao apagar a conta.';

    }

});


// INICIAR A PÁGINA

carregarInstituicao();
