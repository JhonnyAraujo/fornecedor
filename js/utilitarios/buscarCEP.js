// Preenchimento de campos Enderoço, Bairro, Município, Estado automaticamente usando API via CEP
$(".cep").on("blur", async function () {
  const cep = $(this).val().replace(/\D/g, "");

  if (cep.length !== 8) {
    alert("CEP inválido. Digite 8 números.");
    return;
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) {
      alert("CEP não encontrado.");
      return;
    }

    $(".endereco").val(data.logradouro || "");
    $(".bairro").val(data.bairro || "");
    $(".municipio").val(data.localidade || "");
    $(".estado").val(data.uf || "");
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
    alert("Erro ao buscar o CEP. Tente novamente.");
  }
});
