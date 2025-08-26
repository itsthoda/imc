function calcularIMC(){
    const peso = parseFloat (document.getElementById ("peso").value);
    const  altura = parseFloat (document.getElementById ("altura").value);
     const pIMC = document.getElementById("valor-imc");
    const pclassificacao = document.getElementById("classificacao");

    const imc = peso / (altura * altura);
    let  classificacao = "";



    if (imc < 18.5){
        classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
        classificacao = "Peso normal";
    } else if (imc < 29.9) {
        classificacao = "sobrepeso";
    } else if (imc < 34.9) {
        classificacao ="obesidade";
    } else if (imc < 39.9) {
        classificacao = "obesidade grau 2";
    } else {
        classificacao = "obesidade morbida";
    }



    pIMC.textContent = "Seu IMC é: " + imc;
  pclassificacao.textContent = "Classificação: " + classificacao;

    
        

    }

     


