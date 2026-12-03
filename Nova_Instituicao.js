
const formulario = document.getElementById('formInstituicao');

formulario.addEventListener('submit', async (event) => {

    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const cnpj = document.getElementById('cnpj').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    try {

        const resposta = await fetch('http://localhost:3000/hospitais', {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                nome,
                cnpj,
                email,
                senha
            })
        });

        const resultado = await resposta.json();

        document.getElementById('mensagemCadastro').textContent =
            resultado.mensagem;

        if (resposta.ok) {

            localStorage.setItem('idHospital', resultado.id_hospital);

            formulario.reset();

        }

    } catch (erro) {

        console.log(erro);

        document.getElementById('mensagemCadastro').textContent =
            'Erro ao conectar com a API!';

    }

});
