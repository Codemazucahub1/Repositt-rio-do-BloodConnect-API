
const formulario = document.getElementById('FormularioBlod');

formulario.addEventListener('submit', async (event) => {

    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const cidade = document.getElementById('cidade').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    try {

        const resposta = await fetch('http://localhost:3000/doadores', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                nome: nome,
                cpf: cpf,
                cidade: cidade,
                email: email,
                senha: senha
            })

        });

        const resultado = await resposta.json();

        document.getElementById('mensagemCadastro').textContent =
            resultado.mensagem;

        if (resposta.ok) {
            
            localStorage.setItem('idDoador', resultado.id_doador);
            formulario.reset();
        }

    } catch (erro) {

        console.log(erro);

        document.getElementById('mensagemCadastro').textContent =
            'Erro ao conectar com a API!';

    }

});
