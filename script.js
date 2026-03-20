function abrirModal(servicoPre = '') {
  document.getElementById('modal').style.display = 'flex';
  if (servicoPre) document.getElementById('servico').value = servicoPre;
}

function fecharModal() {
  document.getElementById('modal').style.display = 'none';
}

document.getElementById('formAgendamento').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const nome     = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const servico  = document.getElementById('servico').value;
  const data     = document.getElementById('data').value;
  const horario  = document.getElementById('horario').value;

  const mensagem = encodeURIComponent(
    `🚀 *NOVO AGENDAMENTO PH CORTS* 🚀\n\n` +
    `Nome: ${nome}\n` +
    `WhatsApp do cliente: ${telefone}\n` +
    `Serviço: ${servico}\n` +
    `Data pretendida: ${data}\n` +
    `Horário pretendido: ${horario}\n\n` +
    `Confirme ou sugira outro horário! Obrigado!`
  );

  const numeroBarbeiro = "5517988370799";
  window.open(`https://wa.me/${numeroBarbeiro}?text=${mensagem}`, '_blank');
  
  fecharModal();
  alert('Mensagem preparada! Clique em "Enviar" no WhatsApp para confirmar o agendamento.');
});