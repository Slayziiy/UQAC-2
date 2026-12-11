const ajouterPoissonAquarium = window.ajouterPoisson; //récup la fonction de aquarium.js

window.ajouterPoisson = async function (urlTexture) {
  let response;
  try {
    response = await fetch('http://localhost:8080/api/fishes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + sessionStorage.getItem('token')
      },
      body: JSON.stringify({ drawingData: urlTexture })
    });
  } catch {
    return alert('Impossible de contacter le backend.');
  }

  //pas bien :(
  if (!response.ok) {
    if(response.status === 401) {
      alert('Hop hop hop. Tu as déjà un poisson, ou ta session a expiré.');
    }else{
      alert('Erreur ' + response.status);
    }
    return;
  }

  ajouterPoissonAquarium(urlTexture); //enregistré en BDD dcp on l'affiche
};