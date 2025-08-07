let anexos = [];
// Adiciona Anexo via DOM, função de clickar no botão incluir anexo e ao mesmo no input file
$(document).on("click", ".incluirAnexo", function () {
  $(".inputAnexo").val("");
  $(".inputAnexo").click();
});

$(document).on("change", ".inputAnexo", function () {
  const file = this.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      anexos.push({
        nomeArquivo: file.name,
        blobArquivo: e.target.result,
      });

      let totalAnexo = $(".itemAnexo").length;
      let numeroAnexo = totalAnexo + 1;

      const itemAnexo = `
        <div class="row p-3 align-items-center itemAnexo">
          <div class="col-auto">
            <button class="btn btn-danger btn-sm removerAnexo" title="Remover Anexo" data-nome="${file.name}">
              <img src="img/delete_24dp_00000_FILL0_wght400_GRAD0_opsz24.svg" alt="Ícone de embalagem" width="40" height="40">
            </button>
          </div>

          <div class="col-auto">
            <button class="btn btn-primary btn-sm visualizarAnexo" title="Baixar Documento" data-nome="${file.name}">
              <img src="img/visibility_24dp_00000_FILL0_wght400_GRAD0_opsz24.svg" alt="Ícone de embalagem" width="40" height="40">
            </button>
          </div>

          <div class="col numeroDocumento">
            Documento anexo ${numeroAnexo}
          </div>
        </div>
      `;

      $(".corpoAnexo").append(itemAnexo);

      if ($(".corpoAnexo").hasClass("d-none")) {
        $(".corpoAnexo").removeClass("d-none");
      }

      // Guarda em memória
      sessionStorage.setItem("anexos", JSON.stringify(anexos));
    };
    reader.readAsDataURL(file);
  }
});
