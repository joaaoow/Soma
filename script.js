function calcularSomaDaSerie(n) {
    let soma = 0;
    let termo = 0;
    let serieString = "";
  
    for (let i = 1; i <= n; i++) {
      termo = termo * 10 + 1;
      soma += termo;
      serieString += termo;
  
      if (i < n) {
        serieString += " + ";
      }
    }
  
    console.log(serieString);
    console.log(`A soma é: ${soma.toLocaleString('pt-BR')}`);
  }
  
  // Exemplo de uso com 5 termos:
  calcularSomaDaSerie(5); 