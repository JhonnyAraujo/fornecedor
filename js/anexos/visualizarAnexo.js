// Faz o download do documento aenxo
$(document).on("click", ".visualizarAnexo", function (e) {
  e.preventDefault();

  const nome = $(this).data("nome");
  const anexos = JSON.parse(sessionStorage.getItem("anexos"));
  const doc = anexos.find((d) => d.nomeArquivo === nome);

  if (doc) {
    const link = document.createElement("a");
    link.href = doc.blobArquivo;
    link.download = doc.nomeArquivo;
    link.click();
  }
});
