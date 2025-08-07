// Adiciona um produto e o numera via DOM
$(document).on("click", ".adicionarProduto", function () {
  let totalProdutos = $(".itemProduto").length;
  let numeroProduto = totalProdutos + 1;

  const itemProduto = `
  <div class="row mb-3 align-items-center itemProduto">
    <div class="col-auto">
      <button class="btn btn-danger btn-sm removerProduto" title="Remover Produto">
        <img src="img/delete_24dp_00000_FILL0_wght400_GRAD0_opsz24.svg" alt="Ícone de embalagem" width="40" height="40">
      </button>
    </div>

    <div class="col">
      <fieldset class="produto-card border rounded p-3">
        <legend class="float-none w-auto px-2">Produto - ${numeroProduto}</legend>

        <div class="row align-items-center">
          <div class="col-auto">
            <div class="p-2">
              <img src="img/box_24dp_00000_FILL0_wght400_GRAD0_opsz24.svg" alt="Ícone de embalagem" width="40" height="40">
            </div>
          </div>

          <div class="col">
            <div class="row mb-3">
              <div class="col-12">
                <label for="descricaoProduto" class="form-label">Descrição</label>
                <textarea class="form-control auto-expand descricaoProduto" rows="1" required></textarea>
              </div>
            </div>

            <div class="row">
              <div class="col-3">
                <label for="unidadeMedida" class="form-label">Unidade de Medida</label>
                <select name="unidadeMedida" class="form-select unidadeMedida" required>
                  <option value="" disabled selected></option>
                  <option value="kg">Kg</option>
                  <option value="l">L</option>
                  <option value="m">Metros</option>
                </select>
              </div>

              <div class="col-3">
                <label for="quantidadeEstoque" class="form-label">Quantidade em Estoque</label>
                <input type="number" class="form-control quantidadeEstoque" required>
              </div>

              <div class="col-3">
                <label for="valorUnitario" class="form-label">Valor Unitário</label>
                <input type="number" step="0.01" min="0" class="form-control valorUnitario" step="0.01" required>
              </div>

              <div class="col-3">
                <label for="valorTotal" class="form-label">Valor Total</label>
                <input type="number" class="form-control bg-light text-muted valorTotal" step="0.01" readonly>
              </div>
            </div>
          </div>
        </div>
      </fieldset>
    </div>
  </div>
`;
  $(".corpoProduto").append(itemProduto);
});
