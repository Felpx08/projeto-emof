let currentFilter = '';

async function loadOrdens(filter = '') {
  currentFilter = filter;
  try {
    const query = filter ? `?status=${encodeURIComponent(filter)}` : '';
    const ordens = await apiRequest(`/ordens${query}`);
    
    const container = document.getElementById('ordensList');
    container.innerHTML = '';

    if (ordens.length === 0) {
      container.innerHTML = '<p>Nenhuma ordem encontrada.</p>';
      return;
    }

    ordens.forEach(ordem => {
      const card = document.createElement('div');
      card.className = `ordem-card ${ordem.status.toLowerCase().replace(' ', '')}`;
      card.innerHTML = `
        <h3>${ordem.cliente} - ${ordem.produto}</h3>
        <p>Quantidade: <strong>${ordem.quantidade}</strong></p>
        <p>Prazo: <strong>${ordem.prazo}</strong></p>
        <p class="status">${ordem.status}</p>
        <small>Criado em: ${new Date(ordem.created_at).toLocaleString('pt-BR')}</small>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    alert('Erro ao carregar ordens');
  }
}

// Carrega todas as ordens ao abrir
window.onload = () => loadOrdens();

// Atualiza automaticamente a cada 5 segundos
setInterval(() => loadOrdens(currentFilter), 5000);

function filterByStatus(status) {
  loadOrdens(status);
}