
const formulario = document.getElementById('formulario-agendamento');
const mensagem = document.getElementById('mensagem');
const listaAgendamentos = document.getElementById('lista-agendamentos');

async function carregarAgendamentos() {
    try {
        const resposta = await fetch('/agendamentos');

        if (!resposta.ok) {
            throw new Error('Erro ao consultar os agendamentos.');
        }

        const agendamentos = await resposta.json();

        listaAgendamentos.replaceChildren();

        if (agendamentos.length === 0) {
            const item = document.createElement('li');
            item.textContent = 'Nenhum agendamento realizado.';
            listaAgendamentos.appendChild(item);
            return;
        }

        agendamentos.forEach(agendamento => {
            const item = document.createElement('li');

            const descricao = document.createElement('p');
            descricao.textContent =
                `${agendamento.cliente} - ${agendamento.servico} | ` +
                `${agendamento.data} às ${agendamento.horario}`;

            const botaoCancelar = document.createElement('button');
            botaoCancelar.type = 'button';
            botaoCancelar.textContent = 'Cancelar agendamento';
            botaoCancelar.classList.add('botao-cancelar');

            botaoCancelar.setAttribute(
                'aria-label',
                `Cancelar agendamento de ${agendamento.cliente}, ` +
                `dia ${agendamento.data}, às ${agendamento.horario}`
            );

            botaoCancelar.addEventListener('click', () => {
                cancelarAgendamento(agendamento);
            });

            item.appendChild(descricao);
            item.appendChild(botaoCancelar);

            listaAgendamentos.appendChild(item);
        });

    } catch (erro) {
        mensagem.textContent = 'Não foi possível carregar os agendamentos.';
    }
}

async function cancelarAgendamento(agendamento) {
    const confirmar = confirm(
        `Deseja cancelar o agendamento de ${agendamento.cliente}?`
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch('/agendamentos', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cliente: agendamento.cliente,
                data: agendamento.data,
                horario: agendamento.horario
            })
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                resultado.mensagem || 'Erro ao cancelar agendamento.';
            return;
        }

        mensagem.textContent = 'Agendamento cancelado com sucesso!';

        await carregarAgendamentos();

    } catch (erro) {
        mensagem.textContent =
            'Erro de conexão ao cancelar o agendamento.';
    }
}

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const agendamento = {
        cliente: document.getElementById('cliente').value,
        servico: document.getElementById('servico').value,
        data: document.getElementById('data').value,
        horario: document.getElementById('horario').value
    };

    mensagem.textContent = 'Enviando agendamento...';

    try {
        const resposta = await fetch('/agendamentos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(agendamento)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                resultado.mensagem || 'Não foi possível realizar o agendamento.';
            return;
        }

        mensagem.textContent = 'Agendamento realizado com sucesso!';

        formulario.reset();

        await carregarAgendamentos();

    } catch (erro) {
        mensagem.textContent =
            'Erro de conexão. Verifique se o servidor está funcionando.';
    }
});

carregarAgendamentos();
