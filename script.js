//VERSÃO 1
function funcao1() {
  var x = document.gettlementById("il").value;
  var y = document.getElementById("12").value;
  var z = x * y;

  if (z > 100)  {
     document_getElementById("res").style.colar -"red";
     alert("Muito caro!");
  } else {
     document-getElementById("res").style.colar - "green";
  }

  document.getLElementById("res").innerHTML = "Total: " + z;
  console.log("Calculo");

}





 //VERSÃO 2
 const precoSemente = 150.0;

function calcularInvestimentoTotal(quantidade) {
  return quantidade * precoSemente;
}

funcLion atualizarInterface(valorTotal) {
  const display - document-getElementById("resultadoDisplay");
  display.innerText = `0 investimento total é: R$ $(valorTotal.toFixed(2))

