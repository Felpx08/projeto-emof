document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const messageEl = document.getElementById('message');

  try {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.role);
    
    // Redireciona para a tela principal do mobile
    window.location.href = 'home.html';
  } catch (error) {
    messageEl.textContent = error.message || 'Erro ao fazer login';
    messageEl.style.color = 'red';
  }
});

function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}