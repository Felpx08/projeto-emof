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
    
    window.location.href = 'dashboard.html';
  } catch (error) {
    messageEl.textContent = error.message;
  }
});

function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}