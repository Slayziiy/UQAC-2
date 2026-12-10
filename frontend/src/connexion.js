const form = document.querySelector('#form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const user = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });

    //pas bien :(
    if (!response.ok) {
      if (response.status === 401) {
        alert('Nom d\'utilisateur ou mot de passe incorrect.');
      }else {
        alert('Erreur ' + response.status);
      }
      return;
    }

    const { token } = await response.json();
    sessionStorage.setItem('token', token);
    window.location.href = './aquarium.html';
  } catch {
    alert('Impossible de contacter le backend.');
  }
});