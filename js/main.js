
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      let reg = await navigator.serviceWorker.register('/sw.js', { type: "module" });
      console.log('Service worker registrada! 😎', reg);
      carregarPaises(); // carrega lista inicial
    } catch (err) {
      console.log('Service worker registro falhou: ', err);
    }
  });
}

async function postCountryes() {
  const param = document.getElementById("buscar").value.trim();
  const main = document.querySelector('main');
  let url = '';

  if (param) {
    url = `https://restcountries.com/v3.1/name/${param}`;
  } else {
    url = `https://restcountries.com/v3.1/region/america`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();
    main.innerHTML = data.map(createCountryCard).join('\n');
  } catch (error) {
    main.innerHTML = `<p>Erro ao carregar países. Tente novamente offline!</p>`;
    console.error(error);
  }
}



function createCountryCard(country) {
  return `
    <div class="country">
      <img src="${country.flags?.png}" alt="Bandeira de ${country.name.common}" class="flag">
      <h2>${country.name.common}</h2>
      <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
    </div>
  `;
}
