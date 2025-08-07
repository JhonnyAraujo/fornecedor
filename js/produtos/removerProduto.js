// Função para renumerar todos os Produtos
function atualizarNumeracaoProdutos() {
  $(".itemProduto").each(function (index) {
    const numeroAtual = index + 1;
    $(this).find("legend").text(`Produto ${numeroAtual}`);
  });
}
// Remove o Produto
$(document).on("click", ".removerProduto", function (e) {
  e.preventDefault();
  $(this)
    .closest(".itemProduto")
    .fadeOut(300, function () {
      $(this).remove();
      atualizarNumeracaoProdutos();
    });
});
