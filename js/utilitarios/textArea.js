// Expande o textarea Descrição de Produtos automaticamente quanto mais introduz caracteres
$(document).on("input", "textarea.auto-expand", function () {
  this.style.height = "auto";
  this.style.height = this.scrollHeight + "px";
});
