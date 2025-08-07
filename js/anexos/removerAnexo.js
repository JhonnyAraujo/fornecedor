// Função para renumerar todos os Anexos
function atualizarNumeracaoAnexos() {
  $(".itemAnexo").each(function (index) {
    const numeroAtual = index + 1;
    $(this).find(".numeroDocumento").text(`Documento anexo ${numeroAtual}`);
  });
}

// Remove o Anexo e também da memória
$(document).on("click", ".removerAnexo", function (e) {
  e.preventDefault();

  const nomeRemovido = $(this).data("nome");
  let anexos = JSON.parse(sessionStorage.getItem("anexos"));

  anexos = anexos.filter((a) => a.nomeArquivo !== nomeRemovido);
  sessionStorage.setItem("anexos", JSON.stringify(anexos));

  $(this)
    .closest(".itemAnexo")
    .fadeOut(300, function () {
      $(this).remove();
      atualizarNumeracaoAnexos();

      // Verifica a quantidade de itens e retira a borda itens
      if ($(".itemAnexo").length === 0) {
        $(".corpoAnexo").addClass("d-none");
      }
    });
});
