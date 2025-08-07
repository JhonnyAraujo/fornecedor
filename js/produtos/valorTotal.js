// Ao atribuir valores nos campos Quantidade em Estoque Valor Unitário faz a multiplicação para se obter o Valor Total
$(document).on("input", ".quantidadeEstoque, .valorUnitario", function () {
  const item = $(this).closest(".itemProduto");
  const qtd = parseFloat(item.find(".quantidadeEstoque").val());
  const unit = parseFloat(item.find(".valorUnitario").val());
  const total = (qtd * unit).toFixed(2);
  item.find(".valorTotal").val(total);
});
