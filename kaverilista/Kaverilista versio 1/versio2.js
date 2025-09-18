const nimet = [];

function lisaaNimi() {
  const syote = document.getElementById("nimiSyote");
  const nimi = syote.value.trim();
  if (nimi !== "" && !nimet.includes(nimi)) {
    nimet.push(nimi);
  }
  syote.value = "";
  syote.focus();
  naytaNimet();
}

function poistaNimi() {
  const syote = document.getElementById("nimiSyote");
  const nimi = syote.value.trim();
  const i = nimet.indexOf(nimi);
  if (i!== -1) {
    nimet.splice(i, 1);
  }
  syote.value = "";
  syote.focus();
  naytaNimet();
}

function jarjestaNimet() {
  nimet.sort((a, b) => a.localeCompare(b, 'fi'));
  naytaNimet();
}

function naytaNimet() {
  const tulos = document.getElementById("tulos");
  let html = "<h2>Nykyiset nimet:</h2><ul>";
  nimet.forEach((nimi, i) => {
    html += `<li>${i + 1}. ${nimi}</li>`;
  });
  html += "</ul>";
  tulos.innerHTML = html;
}