document.getElementById('novaOrdemForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const ordem = {
    cliente: document.getElementById('cliente').value,
    produto: document.getElementById('produto').value,
    quantidade: parseInt(document.getElementById('quantidade').value),
    prazo: document.getElementById('prazo').value
  };

  try {
    await apiRequest('/ordens', {
      method: 'POST',
      body: JSON.stringify(ordem)
    });
    alert('✅ Ordem cadastrada com sucesso!');
    window.location.href = 'home.html';
  } catch (error) {
    alert('Erro: ' + error.message);
  }
  
});