document.getElementById("valor").addEventListener("input", converter);
document.getElementById("de").addEventListener("change", converter);
document.getElementById("para").addEventListener("change", converter);

async function converter() {
  const valor = document.getElementById("valor").value;
  const de = document.getElementById("de").value;
  const para = document.getElementById("para").value;

  if (!valor) return;

  const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${de}`);
  const data = await res.json();

  const taxa = data.rates[para];
  const convertido = (valor * taxa).toFixed(2);

  document.getElementById("resultado").innerText =
    `${valor} ${de} = ${convertido} ${para}`;
}

function inverter() {
  const de = document.getElementById("de");
  const para = document.getElementById("para");

  const temp = de.value;
  de.value = para.value;
  para.value = temp;
}