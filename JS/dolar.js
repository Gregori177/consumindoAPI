async function consumirAPI() {

    const code = document.getElementById('code').value;


    if (code.length > 8) {
        alert("Informe no máximo 8 caracteres");
        return;
    }

    try {


        const response = await fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL`);

        const dados = await response.json();


        const dolar = dados.USDBRL;


        if (!dolar) {
            alert("Moeda não encontrada");
            return;
        }


        document.getElementById('code').value = dolar.code;
        document.getElementById('codein').value = dolar.codein;
        document.getElementById('name').value = dolar.name;
        document.getElementById('high').value = dolar.high;
        document.getElementById('low').value = dolar.low;
        document.getElementById('varBid').value = dolar.varBid;
        document.getElementById('pctChange').value = dolar.pctChange;
        document.getElementById('bid').value = dolar.bid;
        document.getElementById('ask').value = dolar.ask;


        document.getElementById('timestamp').value = dolar.timestamp;

        document.getElementById('create_date').value = dolar.create_date;

    } catch (error) {

        console.error(error);
        alert("Erro ao consumir API");

    }
    
    
    async function realParaDolar() {

        const real = document.getElementById("real").value;

        const response = await fetch(`https://economia.awesomeapi.com.br/json/last/${USDBRL}-BRL`);

        const dados = await response.json();

        const cotacao = dados.USDBRL.bid;

        const resultado = real / cotacao;

        document.getElementById("resultadoDolar").value =
            resultado.toFixed(2);

    }

    async function dolarParaReal() {

        const dolar = document.getElementById("dolar").value;

        const response = await fetch(`https://economia.awesomeapi.com.br/json/last/${USDBRL}-BRL`);

        const dados = await response.json();

        const cotacao = dados.USDBRL.bid;

        const resultado = dolar * cotacao;

        document.getElementById("resultadoReal").value =
            resultado.toFixed(2);
    }
}