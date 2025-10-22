function somar()
{
    var v1,v2, r
    v1=document.getElementById("primeiroValor").value
    v2=document.getElementById("segundoValor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1)+parseFloat(v2)
       document.getElementById("resultadoSoma").innerHTML=`O resultado da soma é ${r}`
    }

}

function subtrair()
{
    var v1, v2, r 
    v1=document.getElementById("primeiroValor").value
    v2=document.getElementById("segundoValor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1) - parseFloat(v2)
        document.getElementById("resultadosubtracao").innerHTML="O resultado da subtração é ${r}"
    }
}

function multiplicar()
{
    var v1,v2,r
    v1=document.getElementById("primeiroValor").value
    v2=document.getElementById("segundoValor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1) * parseFloat(v2)
        document.getElementById("resultadomultiplicacao").innerHTML="O resultado da multiplicação é ${r}"
    }
}

function dividir()
{
    var v1, v2,r 
    v1=document.getElementById("primeiroValor").value
    v2=document.getElementById("segundoValor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1) / parseFloat(v2)
        document.getElementById("resultadodivisao").innerHTML="O resultado da divisão é ${r}"
    }
}

function conversao(){
    var dolar, real, conv
    dolar=parseFloat(document.getElementById("dolar").value)
    real=parseFloat(document.getElementById("real").value)

    conv=real/dolar
    document.getElementById("resultadoconversao").innerHTML="Seu dinheiro convertido de Real para Dolar é de: ${conv}"
}

function calcular(){
    var peso, altura, imc
    peso=parseFloat(document.getElementById("peso").value)
    altura=parseFloat(document.getElementById("altura").value)

    imc= peso/(altura*altura)
    if(imc<18.5){
        document.getElementById("resultadoAbaixo").innerHTML="Você está abaixo do peso, IMC:${imc}"
    }
    else if(imc> 18,5 && imc<24.9){
       document.getElementById("resultadoNormal").innerHTML="Você está com o peso normal, IMC:${imc}" 
    }
    else if(imc> 24.9 && imc<29.9){
       document.getElementById("resultadoAcima").innerHTML="Você está acima do peso, IMC:${imc}" 
    }
    else{
       document.getElementById("resultadoObeso").innerHTML="Você está obeso, IMC:${imc}"  
    }
}

    

