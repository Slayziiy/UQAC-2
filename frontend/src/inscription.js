const form = document.querySelector('#form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const user = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch('http://localhost:8080/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    
    const { token } = await response.json();
    sessionStorage.setItem('token', token);
    window.location.href = './aquarium.html';
  } catch {
    alert('Impossible de contacter le backend.');
  }
});
