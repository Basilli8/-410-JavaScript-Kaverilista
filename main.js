const nimet = [];

function lisaaNimi() {
  const syote = document.getElementById("nimiSyote");
  const nimi = syote.value.trim();

  nimet.push(nimi);
  syote.value = "";
  syote.focus();

  if (nimet.length === 10) {
    naytaNimet();
  }
}

function naytaNimet() {
  const tulos = document.getElementById("tulos");
  let html = "<h2>Syötetyt nimet:</h2><ul>";

  nimet.forEach(nimi => {
    html += `<li>${nimi}</li>`;
  });

  html += "</ul>";
  tulos.innerHTML = html;
}