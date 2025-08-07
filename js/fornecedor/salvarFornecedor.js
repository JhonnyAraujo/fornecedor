$(document).on("click", ".salvarFornecedor", function () {
  // Validação dos required do formulario
  const formulario = $("#formFornecedor")[0];

  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    $(".modalLoading").addClass("d-none");
    return;
  }

  // Validação pelo menus um produto
  if ($(".itemProduto").length === 0) {
    alert("Adicione pelo menos um produto.");
    return;
  }

  // Buscando em mémoria os anexos do sessionStorage
  const anexosSalvos = JSON.parse(sessionStorage.getItem("anexos"));

  // Validação pelo menos um anexo
  if (anexosSalvos.length === 0) {
    alert("Adicione pelo menos um documento.");
    return;
  }

  // Modal de loading
  $(".modalLoading").removeClass("d-none");

  // Declarando um array para depois atribuir um objeto
  const produtos = [];
  $(".itemProduto").each(function (index) {
    const valorUnitario = parseFloat($(this).find(".valorUnitario").val());
    const valorTotal = parseFloat($(this).find(".valorTotal").val());

    produtos.push({
      indice: index + 1,
      descricaoProduto: $(this).find(".descricaoProduto").val(),
      unidadeMedida: $(this).find(".unidadeMedida").val(),
      qtdeEstoque: $(this).find(".quantidadeEstoque").val(),
      valorUnitario: valorUnitario.toFixed(2),
      valorTotal: valorTotal.toFixed(2),
    });
  });

  // Atribuindo o Anexos
  const anexosFormatados = anexosSalvos.map((anexo, index) => ({
    indice: index + 1,
    nomeArquivo: anexo.nomeArquivo,
    blobArquivo: anexo.blobArquivo,
  }));

  // Montagem do arquivo
  let resultado = "{\n";

  resultado += `  razaoSocial: '${$(".razaoSocial").val()}',\n`;
  resultado += `  nomeFantasia: '${$(".nomeFantasia").val()}',\n`;
  resultado += `  cnpj: '${$(".cnpj").val()}',\n`;
  resultado += `  inscricaoEstadual: '${$(".inscricaoEstadual").val()}',\n`;
  resultado += `  inscricaoMunicipal: '${$(".inscricaoMunicipal").val()}',\n`;
  resultado += `  cep: '${$(".cep").val()}',\n`;
  resultado += `  endereco: '${$(".endereco").val()}',\n`;
  resultado += `  numero: '${$(".numero").val()}',\n`;
  resultado += `  complemento: '${$(".complemento").val()}',\n`;
  resultado += `  bairro: '${$(".bairro").val()}',\n`;
  resultado += `  municipio: '${$(".municipio").val()}',\n`;
  resultado += `  estado: '${$(".estado").val()}',\n`;
  resultado += `  nomeContato: '${$(".nomeContato").val()}',\n`;
  resultado += `  telefoneContato: '${$(".telefoneContato").val()}',\n`;
  resultado += `  emailContato: '${$(".emailContato").val()}',\n`;

  resultado += "  produtos: {\n";
  produtos.forEach((p) => {
    resultado += `    [ indice: ${p.indice},\n      descricaoProduto: '${p.descricaoProduto}',\n      unidadeMedida: '${p.unidadeMedida}',\n      qtdeEstoque: '${p.qtdeEstoque}',\n      valorUnitario: '${p.valorUnitario}',\n      valorTotal: '${p.valorTotal}'\n    ],\n`;
  });
  resultado += "  },\n";

  resultado += "  anexos: {\n";
  anexosFormatados.forEach((a) => {
    resultado += `    [ indice: ${a.indice},\n      nomeArquivo: '${a.nomeArquivo}',\n      blobArquivo: '${a.blobArquivo}'\n    ],\n`;
  });
  resultado += "  }\n";

  resultado += "}";

  // Apresenta no console
  console.log(resultado);

  // Baixar fornecedor.json
  const blob = new Blob([resultado], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "fornecedor.json";
  link.click();

  setTimeout(() => {
    $(".modalLoading").addClass("d-none");
  }, 1500);
});
