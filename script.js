/**
 * Script principal do sistema web PetShop Amigo Fiel - Fase 2
 * Contém:
 * 1. Função temporal (relógio em tempo real e verificação de horário de funcionamento)
 * 2. Bloqueio de datas passadas no calendário de agendamento
 * 3. Cálculo dinâmico do orçamento (Banho/Tosa + Tele-busca/Local)
 * 4. Validação e exibição do comprovante de cadastro/agendamento
 */

document.addEventListener("DOMContentLoaded", () => {
    iniciarRelogioTemporal();
    configurarDataMinimaCalendario();
    configurarCalculoOrcamento();
    configurarEnvioFormulario();
});

/**
 * 1. Função Temporal: Atualiza data/hora a cada segundo e informa se o PetShop está aberto
 */
function iniciarRelogioTemporal() {
    const elRelogio = document.getElementById("relogio-tempo-real");
    const elStatus = document.getElementById("status-loja");

    function atualizar() {
        const agora = new Date();
        const opcoesData = { weekday: "long", year: "numeric", month: "2-digit", day: "2-digit" };
        const dataFormatada = agora.toLocaleDateString("pt-BR", opcoesData);
        const horaFormatada = agora.toLocaleTimeString("pt-BR");

        elRelogio.textContent = `Hoje é ${dataFormatada} - ${horaFormatada}`;

        const diaSemana = agora.getDay(); // 0 = Domingo, 6 = Sábado
        const horaAtual = agora.getHours() + agora.getMinutes() / 60;

        // Funcionamento: Segunda (1) a Sábado (6), das 08:30 (8.5) às 19:00 (19.0)
        if (diaSemana >= 1 && diaSemana <= 6 && horaAtual >= 8.5 && horaAtual < 19) {
            elStatus.textContent = "🟢 Estamos ABERTOS para atendimento!";
            elStatus.className = "fw-bold text-warning";
        } else {
            elStatus.textContent = "🔴 Loja FECHADA no momento (Agendamento online disponível 24h)";
            elStatus.className = "fw-bold text-light";
        }
    }

    atualizar();
    setInterval(atualizar, 1000); // Atualiza a cada 1 segundo
}

/**
 * 2. Define a data mínima do calendário como a data atual (impede agendar no passado)
 */
function configurarDataMinimaCalendario() {
    const inputData = document.getElementById("dataAgendamento");
    const hoje = new Date().toISOString().split("T")[0];
    inputData.setAttribute("min", hoje);
}

/**
 * 3. Calcula o valor total em tempo real conforme serviços e método selecionados
 */
function configurarCalculoOrcamento() {
    const checkboxesServicos = document.querySelectorAll(".servico-check");
    const radiosMetodo = document.querySelectorAll(".metodo-radio");
    const spanTotal = document.getElementById("valorTotalEstimado");

    function recalcular() {
        let total = 0;

        checkboxesServicos.forEach((chk) => {
            if (chk.checked) {
                total += parseFloat(chk.dataset.preco);
            }
        });

        radiosMetodo.forEach((rad) => {
            if (rad.checked) {
                total += parseFloat(rad.dataset.taxa);
            }
        });

        spanTotal.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    }

    checkboxesServicos.forEach((chk) => chk.addEventListener("change", recalcular));
    radiosMetodo.forEach((rad) => rad.addEventListener("change", recalcular));
}

/**
 * 4. Valida os campos do formulário e exibe o resumo de confirmação na tela
 */
function configurarEnvioFormulario() {
    const form = document.getElementById("formAgendamento");
    const divResultado = document.getElementById("resultadoAgendamento");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        // Verifica serviços selecionados (Banho e/ou Tosa)
        const servicosSelecionados = Array.from(document.querySelectorAll(".servico-check:checked"))
            .map((el) => el.value);

        if (servicosSelecionados.length === 0) {
            alert("Por favor, selecione pelo menos um serviço (Banho ou Tosa).");
            return;
        }

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const nomeCliente = document.getElementById("nomeCliente").value;
        const cpfCliente = document.getElementById("cpfCliente").value;
        const telefoneCliente = document.getElementById("telefoneCliente").value;
        const enderecoCliente = document.getElementById("enderecoCliente").value;
        const nomePet = document.getElementById("nomePet").value;
        const racaPet = document.getElementById("racaPet").value;
        const idadePet = document.getElementById("idadePet").value;
        const metodo = document.querySelector("input[name='metodoAtendimento']:checked").value;
        const data = document.getElementById("dataAgendamento").value.split("-").reverse().join("/");
        const horario = document.getElementById("horarioAgendamento").value;
        const valorTotal = document.getElementById("valorTotalEstimado").textContent;

        divResultado.className = "mt-4 alert alert-success shadow-sm";
        divResultado.innerHTML = `
            <h4 class="alert-heading">✅ Agendamento Confirmado com Sucesso!</h4>
            <p>Olá, <strong>${nomeCliente}</strong> (CPF: ${cpfCliente}). O atendimento do seu pet foi registrado:</p>
            <hr>
            <ul class="mb-2">
                <li><strong>Pet:</strong> ${nomePet} (${racaPet}, ${idadePet} ano(s))</li>
                <li><strong>Serviço(s):</strong> ${servicosSelecionados.join(" + ")}</li>
                <li><strong>Modalidade:</strong> ${metodo}</li>
                <li><strong>Data e Horário:</strong> ${data} às ${horario}</li>
                <li><strong>Endereço / Contato:</strong> ${enderecoCliente} | ${telefoneCliente}</li>
                <li><strong>Valor Total:</strong> ${valorTotal}</li>
            </ul>
        `;
    });

    form.addEventListener("reset", () => {
        divResultado.classList.add("d-none");
        document.getElementById("valorTotalEstimado").textContent = "R$ 0,00";
    });
}