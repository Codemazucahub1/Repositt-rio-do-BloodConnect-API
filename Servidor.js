// ============================================================
// 1. IMPORTANDO AS FERRAMENTAS
// ============================================================


// Express: ajuda a criar o servidor e as rotas da API
const express = require('express');


// mysql2: permite que o Node.js se comunique com o MySQL
const mysql = require('mysql2');

const cors = require('cors');


// ============================================================
// 2. CRIANDO O SERVIDOR
// ============================================================


const app = express();
app.use(cors());


// Permite que a API receba dados no formato JSON
app.use(express.json());
app.get('/', (req, res) => {
    res.send('API BloodConnect funcionando!');
});


// Porta onde o servidor vai funcionar
const PORTA = 3000;




// ============================================================
// 3. CONEXÃO COM O BANCO DE DADOS
// ============================================================


// Configura a conexão com o banco MySQL
const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'banco103040',
    database: 'bloodconnect',
    port: 3306
});


// Conectar a API ao banco MySQL
conexao.connect((erro) => {
    if (erro) {
        console.log('Erro ao conectar com o MySQL:', erro.message);
        return;
    }


    console.log('Conectado ao banco bloodconnect!');
});




// ============================================================
// 4. DOADORES
// ============================================================


// GET = consultar/buscar dados
// Busca todos os doadores no banco
app.get('/doadores', (req, res) => {


    conexao.query(
        'SELECT id_doador, nome, cpf, DATE_FORMAT(data_nascimento, "%Y-%m-%d") AS data_nascimento, tipo_sanguineo, telefone, email, apto_doar FROM doadores',
        (erro, resultados) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao buscar doadores'
                });
                return;
            }


            // Devolve os resultados em formato JSON
            res.json(resultados);
        }
    );
});

// Buscar um doador específico pelo ID
app.get('/doadores/:id', (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT id_doador, nome, cpf, cidade, email
        FROM doadores
        WHERE id_doador = ?
    `;

    conexao.query(sql, [id], (erro, resultados) => {

        if (erro) {
            console.log(erro);
            return res.status(500).json({
                mensagem: 'Erro ao buscar doador.'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Doador não encontrado.'
            });
        }

        res.json(resultados[0]);
    });
});

// Buscar um doador específico pelo ID
app.get('/doadores/:id', (req, res) => {
    const id = req.params.id;

    const sql = `
        SELECT id_doador, nome, cpf, cidade, email
        FROM doadores
        WHERE id_doador = ?
    `;

    conexao.query(sql, [id], (erro, resultados) => {
        if (erro) {
            console.log('Erro ao buscar doador:', erro);
            return res.status(500).json({
                mensagem: 'Erro ao buscar doador.'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Doador não encontrado.'
            });
        }

        res.json(resultados[0]);
    });
});


// GET = consultar hemocentros
app.get('/hemocentros', (req, res) => {


    conexao.query('SELECT * FROM hemocentros', (erro, resultados) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao buscar hemocentros'
            });
            return;
        }


        res.json(resultados);
    });
});




// GET = consultar estoques
app.get('/estoques', (req, res) => {


    conexao.query('SELECT * FROM estoques', (erro, resultados) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao buscar estoques'
            });
            return;
        }


        res.json(resultados);
    });
});




// GET = consultar hospitais
app.get('/hospitais', (req, res) => {


    conexao.query('SELECT * FROM hospitais', (erro, resultados) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao buscar hospitais'
            });
            return;
        }


        res.json(resultados);
    });
});




// GET = consultar solicitações
app.get('/solicitacoes', (req, res) => {


    conexao.query('SELECT * FROM solicitacoes', (erro, resultados) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao buscar solicitações'
            });
            return;
        }


        res.json(resultados);
    });
});




// ============================================================
// 5. CADASTRAR DOADOR
// ============================================================


// POST = cadastrar/inserir um novo dado

app.post('/doadores', (req, res) => {

    const { nome, cpf, cidade, email, senha } = req.body;

    const sql = `
        INSERT INTO doadores
        (nome, cpf, cidade, email, senha)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [nome, cpf, cidade, email, senha],

        (erro, resultado) => {

            if (erro) {
                console.log(erro);

                res.status(500).json({
                    mensagem: 'Erro ao cadastrar doador.',
                    detalhe: erro.message
                });

                return;
            }

            res.status(201).json({
                mensagem: 'Doador cadastrado com sucesso!',
                id_doador: resultado.insertId
            });
        }
    );
});


app.post('/hospitais', (req, res) => {

    const { nome, cnpj, email, senha } = req.body;

    const sql = `
        INSERT INTO hospitais
        (nome, cnpj, email, senha)
        VALUES (?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [nome, cnpj, email, senha],

        (erro, resultado) => {

            if (erro) {
                console.log(erro);

                res.status(500).json({
                    mensagem: 'Erro ao cadastrar instituição.',
                    detalhe: erro.message
                });

                return;
            }

            res.status(201).json({
                mensagem: 'Instituição cadastrada com sucesso!',
                id_hospital: resultado.insertId
            });
        }
    );
});


app.get('/hospitais/:id', (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT id_hospital, nome, cnpj, email
        FROM hospitais
        WHERE id_hospital = ?
    `;

    conexao.query(sql, [id], (erro, resultado) => {

        if (erro) {
            console.log(erro);

            return res.status(500).json({
                mensagem: 'Erro ao buscar instituição.'
            });
        }

        if (resultado.length === 0) {
            return res.status(404).json({
                mensagem: 'Instituição não encontrada.'
            });
        }

        res.json(resultado[0]);

    });

});



    
// ============================================================
// 6. ALTERAR DOADOR
// ============================================================


// PUT = alterar um dado existente
// O :id recebe o ID do doador pela URL
// Exemplo: PUT /doadores/5

app.put('/doadores/:id', (req, res) => {

    const { id } = req.params;
    const { nome, cpf, cidade, email } = req.body;

    const sql = `
        UPDATE doadores
        SET nome = ?, cpf = ?, cidade = ?, email = ?
        WHERE id_doador = ?
    `;

    conexao.query(sql, [nome, cpf, cidade, email, id], (erro, resultado) => {

        if (erro) {
            console.log(erro);
            return res.status(500).json({
                mensagem: 'Erro ao alterar doador.'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Doador não encontrado.'
            });
        }

        res.json({
            mensagem: 'Dados do doador atualizados com sucesso!'
        });
    });
});


// SALVAR FORMULÁRIO DO DOADOR
app.post('/doadores/formulario', (req, res) => {

    const {
        nome,
        email,
        cidade,
        tipoSanguineo,
        possuiAlergia,
        utilizaMedicamentos,
        pesoKg,
        alturaCm
    } = req.body;

    // Localizar o cadastro pelo e-mail
    conexao.query(
        'SELECT id_doador FROM doadores WHERE email = ?',
        [email],
        (erro, resultados) => {

            if (erro) {
                return res.status(500).json({
                    mensagem: 'Erro ao localizar doador.'
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensagem: 'Nenhum doador encontrado com esse e-mail.'
                });
            }

            if (resultados.length > 1) {
                return res.status(409).json({
                    mensagem: 'Mais de um cadastro utiliza esse e-mail.'
                });
            }

            const id = resultados[0].id_doador;

            const sql = `
                UPDATE doadores
                SET nome = ?,
                    cidade = ?,
                    tipo_sanguineo = ?,
                    possui_alergia = ?,
                    utiliza_medicamentos = ?,
                    peso_kg = ?,
                    altura_cm = ?
                WHERE id_doador = ?
            `;

            conexao.query(sql, [
                nome,
                cidade,
                tipoSanguineo,
                possuiAlergia,
                utilizaMedicamentos,
                pesoKg || null,
                alturaCm || null,
                id
            ], (erro) => {

                if (erro) {
                    console.log(erro);
                    return res.status(500).json({
                        mensagem: 'Erro ao salvar formulário.'
                    });
                }

                res.json({
                    mensagem: 'Formulário salvo com sucesso!',
                    id_doador: id
                });

            });
        }
    );
});


// ============================================================
// 7. EXCLUIR DOADOR
// ============================================================


// DELETE = excluir um dado
// Exemplo: DELETE /doadores/5
app.delete('/doadores/:id', (req, res) => {


    const { id } = req.params;


    // Comando SQL para excluir o doador pelo ID
    const sql = 'DELETE FROM doadores WHERE id_doador = ?';


    conexao.query(sql, [id], (erro, resultado) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao excluir doador'
            });
            return;
        }


        res.json({
            mensagem: 'Doador excluído com sucesso!'
        });
    });
});




// ============================================================
// 8. HOSPITAIS
// ============================================================


// GET = consultar hospitais
app.get('/hospitais', (req, res) => {


    conexao.query(
        'SELECT * FROM hospitais',
        (erro, resultados) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao buscar hospitais'
                });
                return;
            }


            res.json(resultados);
        }
    );
});



app.put('/hospitais/:id', (req, res) => {

    const id = req.params.id;
    const { nome, cnpj, email } = req.body;

    const sql = `
        UPDATE hospitais
        SET nome = ?, cnpj = ?, email = ?
        WHERE id_hospital = ?
    `;

    conexao.query(sql, [nome, cnpj, email, id], (erro, resultado) => {

        if (erro) {
            console.log(erro);

            return res.status(500).json({
                mensagem: 'Erro ao atualizar instituição.'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Instituição não encontrada.'
            });
        }

        res.json({
            mensagem: 'Dados da instituição atualizados com sucesso!'
        });

    });

});


app.delete('/hospitais/:id', (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM hospitais
        WHERE id_hospital = ?
    `;

    conexao.query(sql, [id], (erro, resultado) => {

        if (erro) {
            console.log(erro);

            return res.status(500).json({
                mensagem: 'Erro ao apagar instituição.'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Instituição não encontrada.'
            });
        }

        res.json({
            mensagem: 'Instituição apagada com sucesso!'
        });

    });

});



// POST = cadastrar hospital
app.post('/hospitais', (req, res) => {


    // Pega os dados enviados pelo usuário
    const { nome, endereco, telefone, email } = req.body;


    const sql = `
        INSERT INTO hospitais
        (nome, endereco, telefone, email)
        VALUES (?, ?, ?, ?)
    `;


    conexao.query(
        sql,
        [nome, endereco, telefone, email],
        (erro, resultado) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao cadastrar hospital'
                });
                return;
            }


            res.status(201).json({
                mensagem: 'Hospital cadastrado com sucesso!',
                id_hospital: resultado.insertId
            });
        }
    );
});




// PUT = alterar hospital
app.put('/hospitais/:id', (req, res) => {


    const { id } = req.params;


    const { nome, endereco, telefone, email } = req.body;


    const sql = `
        UPDATE hospitais
        SET nome = ?, endereco = ?, telefone = ?, email = ?
        WHERE id_hospital = ?
    `;


    conexao.query(
        sql,
        [nome, endereco, telefone, email, id],
        (erro, resultado) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao alterar hospital'
                });
                return;
            }


            res.json({
                mensagem: 'Hospital alterado com sucesso!'
            });
        }
    );
});




// DELETE = excluir hospital
app.delete('/hospitais/:id', (req, res) => {


    const { id } = req.params;


    const sql = 'DELETE FROM hospitais WHERE id_hospital = ?';


    conexao.query(sql, [id], (erro, resultado) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao excluir hospital'
            });
            return;
        }


        res.json({
            mensagem: 'Hospital excluído com sucesso!'
        });
    });
});




// ============================================================
// 9. HEMOCENTROS
// ============================================================


// POST = cadastrar hemocentro
app.post('/hemocentros', (req, res) => {


    const { nome, endereco, telefone, email } = req.body;


    const sql = `
        INSERT INTO hemocentros
        (nome, endereco, telefone, email)
        VALUES (?, ?, ?, ?)
    `;


    conexao.query(
        sql,
        [nome, endereco, telefone, email],
        (erro, resultado) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao cadastrar hemocentro'
                });
                return;
            }


            res.status(201).json({
                mensagem: 'Hemocentro cadastrado com sucesso!',
                id_hemocentro: resultado.insertId
            });
        }
    );
});




// PUT = alterar hemocentro
app.put('/hemocentros/:id', (req, res) => {


    const { id } = req.params;
    const { nome, endereco, telefone, email } = req.body;


    const sql = `
        UPDATE hemocentros
        SET nome = ?, endereco = ?, telefone = ?, email = ?
        WHERE id_hemocentro = ?
    `;


    conexao.query(
        sql,
        [nome, endereco, telefone, email, id],
        (erro, resultado) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao alterar hemocentro'
                });
                return;
            }


            res.json({
                mensagem: 'Hemocentro alterado com sucesso!'
            });
        }
    );
});




// DELETE = excluir hemocentro
app.delete('/hemocentros/:id', (req, res) => {


    const { id } = req.params;


    const sql = 'DELETE FROM hemocentros WHERE id_hemocentro = ?';


    conexao.query(sql, [id], (erro, resultado) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao excluir hemocentro'
            });
            return;
        }


        res.json({
            mensagem: 'Hemocentro excluído com sucesso!'
        });
    });
});




// ============================================================
// 10. ESTOQUES
// ============================================================


// POST = cadastrar estoque
app.post('/estoques', (req, res) => {


    const { id_hemocentro, tipo_sanguineo, quantidade_bolsas } = req.body;


    const sql = `
        INSERT INTO estoques
        (id_hemocentro, tipo_sanguineo, quantidade_bolsas)
        VALUES (?, ?, ?)
    `;


    conexao.query(
        sql,
        [id_hemocentro, tipo_sanguineo, quantidade_bolsas],
        (erro, resultado) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao cadastrar estoque'
                });
                return;
            }


            res.status(201).json({
                mensagem: 'Estoque cadastrado com sucesso!',
                id_estoque: resultado.insertId
            });
        }
    );
});




// PUT = alterar estoque
app.put('/estoques/:id', (req, res) => {


    const { id } = req.params;


    const { tipo_sanguineo, quantidade_bolsas } = req.body;


    const sql = `
        UPDATE estoques
        SET tipo_sanguineo = ?, quantidade_bolsas = ?
        WHERE id_estoque = ?
    `;


    conexao.query(
        sql,
        [tipo_sanguineo, quantidade_bolsas, id],
        (erro, resultado) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao alterar estoque'
                });
                return;
            }


            res.json({
                mensagem: 'Estoque alterado com sucesso!'
            });
        }
    );
});




// DELETE = excluir estoque
app.delete('/estoques/:id', (req, res) => {


    const { id } = req.params;


    const sql = 'DELETE FROM estoques WHERE id_estoque = ?';


    conexao.query(sql, [id], (erro, resultado) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao excluir estoque'
            });
            return;
        }


        res.json({
            mensagem: 'Estoque excluído com sucesso!'
        });
    });
});




// ============================================================
// 11. SOLICITAÇÕES
// ============================================================


// POST = cadastrar solicitação de sangue
// POST = cadastrar nova solicitação
app.post('/solicitacoes', (req, res) => {

    const {
        emailContato,
        tipoSanguineo,
        quantidadeBolsas
    } = req.body;

    // Procurar o hospital pelo e-mail cadastrado no MySQL
    const sqlHospital = `
        SELECT id_hospital
        FROM hospitais
        WHERE email = ?
        ORDER BY id_hospital ASC
        LIMIT 1
    `;

    conexao.query(sqlHospital, [emailContato], (erro, resultados) => {

        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao localizar hospital.'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'E-mail não encontrado na tabela hospitais.'
            });
        }

        const idHospital = resultados[0].id_hospital;

        const sql = `
            INSERT INTO solicitacoes
            (id_hospital, tipo_sanguineo, quantidade_bolsas, status)
            VALUES (?, ?, ?, 'Pendente')
        `;

        conexao.query(
            sql,
            [idHospital, tipoSanguineo, quantidadeBolsas],
            (erro, resultado) => {

                if (erro) {
                    return res.status(500).json({
                        mensagem: 'Erro ao cadastrar solicitação.'
                    });
                }

                res.status(201).json({
                    mensagem: 'Solicitação cadastrada com sucesso!',
                    id_solicitacao: resultado.insertId
                });
            }
        );
    });
});

// GET = listar solicitações cadastradas
app.get('/solicitacoes', (req, res) => {

    const sql = `
        SELECT
            s.id_solicitacao,
            h.nome AS instituicao,
            h.endereco,
            s.tipo_sanguineo,
            s.quantidade_bolsas,
            s.data_solicitacao,
            s.status
        FROM solicitacoes s
        INNER JOIN hospitais h
        ON s.id_hospital = h.id_hospital
        ORDER BY s.data_solicitacao DESC
    `;

    conexao.query(sql, (erro, resultados) => {

        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao buscar solicitações.'
            });
        }

        res.json(resultados);
    });
});




// PUT = alterar solicitação
app.put('/solicitacoes/:id', (req, res) => {


    const { id } = req.params;


    const {
        tipo_sanguineo,
        quantidade_bolsas,
        status
    } = req.body;


    const sql = `
        UPDATE solicitacoes
        SET tipo_sanguineo = ?, quantidade_bolsas = ?, status = ?
        WHERE id_solicitacao = ?
    `;


    conexao.query(
        sql,
        [tipo_sanguineo, quantidade_bolsas, status, id],
        (erro, resultado) => {


            if (erro) {
                res.status(500).json({
                    erro: 'Erro ao alterar solicitação'
                });
                return;
            }


            res.json({
                mensagem: 'Solicitação alterada com sucesso!'
            });
        }
    );
});




// DELETE = excluir solicitação
app.delete('/solicitacoes/:id', (req, res) => {


    const { id } = req.params;


    const sql = 'DELETE FROM solicitacoes WHERE id_solicitacao = ?';


    conexao.query(sql, [id], (erro, resultado) => {


        if (erro) {
            res.status(500).json({
                erro: 'Erro ao excluir solicitação'
            });
            return;
        }


        res.json({
            mensagem: 'Solicitação excluída com sucesso!'
        });
    });
});




// ============================================================
// 12. INICIANDO O SERVIDOR
// ============================================================


// Inicia a API na porta 3000
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});
