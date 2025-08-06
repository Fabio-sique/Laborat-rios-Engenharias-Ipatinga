document.getElementById('agendamento-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const sala = document.getElementById('sala').value;
  const data = document.getElementById('data').value;
  const inicio = document.getElementById('hora-inicio').value;
  const fim = document.getElementById('hora-fim').value;
  const responsavel = document.getElementById('responsavel').value;
  const proposito = document.getElementById('proposito').value;

  if (!sala || !data || !inicio || !fim || !responsavel || !proposito) {
    alert("Preencha todos os campos!");
    return;
  }

  const novoAgendamento = { sala, data, inicio, fim, responsavel, proposito };

  const agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];
  const conflito = agendamentos.some(a =>
    a.sala === sala && a.data === data &&
    ((inicio >= a.inicio && inicio < a.fim) || (fim > a.inicio && fim <= a.fim))
  );

  if (conflito) {
    alert("Conflito de horário! Já existe um agendamento para esse período.");
    return;
  }

  agendamentos.push(novoAgendamento);
  localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
  atualizarTabela();
  this.reset();
});

function atualizarTabela() {
  const agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];
  const tabela = document.getElementById('tabela-agendamentos');
  tabela.innerHTML = "";

  agendamentos.forEach(a => {
    const linha = document.createElement('tr');
    linha.innerHTML = `
      <td>${a.sala}</td>
      <td>${a.data}</td>
      <td>${a.inicio}</td>
      <td>${a.fim}</td>
      <td>${a.responsavel}</td>
      <td>${a.proposito}</td>
    `;
    tabela.appendChild(linha);
  });
}

document.addEventListener('DOMContentLoaded', atualizarTabela);
