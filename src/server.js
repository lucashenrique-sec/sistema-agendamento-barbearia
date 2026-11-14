
const express = require('express');
const path = require('path');

const app = express();

const agendamentosRotas = require('./rotas/agendamentosRotas');

const porta = process.env.PORT || 3000;

app.use(express.json());

// Disponibiliza os arquivos da interface
app.use(express.static(path.join(__dirname, '../public')));

// Rotas da API
app.use(agendamentosRotas);

// Inicia o servidor apenas quando executado diretamente
if (require.main === module) {
    app.listen(porta, '0.0.0.0', () => {
        console.log('Servidor rodando na porta ' + porta);
    });
}

module.exports = app;
