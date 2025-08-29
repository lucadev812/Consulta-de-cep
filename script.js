document.getElementById("cepForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const cep = document.getElementById("cep").value.trim();
  const resultado = document.getElementById("resultado");
  const loading = document.getElementById("loading");

  if (cep === "") {
    alert("Por favor, digite um CEP válido!");
    return;
  }

  resultado.classList.add("hidden");
  loading.classList.remove("hidden");

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    loading.classList.add("hidden");

    if (data.erro) {
      resultado.innerHTML = "<p>CEP não encontrado.</p>";
    } else {
      resultado.innerHTML = `
        <h3>Endereço Encontrado:</h3>
        <p><b>Logradouro:</b> ${data.logradouro}</p>
        <p><b>Bairro:</b> ${data.bairro}</p>
        <p><b>Cidade:</b> ${data.localidade}</p>
        <p><b>Estado:</b> ${data.uf}</p>
      `;
    }
    resultado.classList.remove("hidden");
  } catch (error) {
    loading.classList.add("hidden");
    alert("Erro ao consultar o CEP.");
  }
});
