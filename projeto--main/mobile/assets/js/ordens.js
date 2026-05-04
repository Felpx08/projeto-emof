async function loadOrdens() {
  try {
    const ordens = await apiRequest('/ordens');
    const container = document.getElementById('ordensList');
    container.innerHTML = '';

    ordens.forEach(ordem => {
      const card = document.createElement('div');
      card.className = `ordem-card ${ordem.status.toLowerCase().replace(' ', '')}`;
      card.innerHTML = `
        <h3>${ordem.cliente} - ${ordem.produto}</h3>
        <p>Qtd: ${ordem.quantidade} | Prazo: ${ordem.prazo}</p>
        <p class="status">${ordem.status}</p>
        <div class="actions">
          <button onclick="atualizarStatus(${ordem.id}, 'Em Produção')">Iniciar Produção</button>
          <button onclick="atualizarStatus(${ordem.id}, 'Finalizado')">Finalizar</button>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    alert('Erro ao carregar ordens');
  }
}

async function atualizarStatus(id, status) {
  if (!confirm(`Marcar como ${status}?`)) return;
  
  try {
    await apiRequest(`/ordens/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
    alert('Status atualizado!');
    loadOrdens();
  } catch (error) {
    alert('Erro ao atualizar status');
  }
}

window.onload = loadOrdens;
setInterval(loadOrdens, 5000);