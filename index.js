
const express = require('express');
const banco = require('./Servidor');
const cors = require('cors');

const app = express();

// Configurações
app.use(cors());
app.use(express.json());

// Teste da API
app.get('/', (req, res) => {
    res.send('API BloodConnect funcionando!');
});

// Rota para cadastrar doadores
app.post('/doadores', async (req, res) => {
    try {
        const { nome, cpf, cidade, email, senha } = req.body;

        const sql = `
            INSERT INTO doadores
            (nome, cpf, cidade, email, senha)
            VALUES (?, ?, ?, ?, ?)
        `;

        await banco.execute(sql, [
            nome,
            cpf,
            cidade,
            email,
            senha
        ]);

        res.status(201).json({
            mensagem: 'Doador cadastrado com sucesso!'
        });

    } catch (erro) {
        console.log(erro);

        res.status(500).json({
            mensagem: 'Erro ao cadastrar doador.'
        });
    }
});

// Inicia o servidor
app.listen(3000, () => {
    console.log('Servidor BloodConnect rodando na porta 3000');
});
