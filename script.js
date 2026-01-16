let frases = [];
let palavras = [];

fetch("SorteFrases.xlsx")
  .then(res => res.arrayBuffer())
  .then(data => {
    const workbook = XLSX.read(data, { type: "array" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    rows.forEach(linha => {
      if (linha.frases) frases.push(linha.frases);
      if (linha.palavras) palavras.push(linha.palavras);
    });
  });

document.getElementById("revelar").addEventListener("click", () => {
  if (frases.length === 0 || palavras.length === 0) {
    alert("O oráculo ainda está despertando...");
    return;
  }

  const frase = frases[Math.floor(Math.random() * frases.length)];

  const escolhidas = [];
  while (escolhidas.length < 3) {
    const p = palavras[Math.floor(Math.random() * palavras.length)];
    if (!escolhidas.includes(p)) escolhidas.push(p);
  }

  document.getElementById("frase").innerText = frase;

  const div = document.getElementById("palavras");
  div.innerHTML = "";

  escolhidas.forEach(p => {
    const span = document.createElement("span");
    span.innerText = p;
    div.appendChild(span);
  });
});
