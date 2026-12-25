// Aula 09: Bitcoin Fetch

export default function initFetchBitcoin() {
    fetch('https://blockchain.info/ticker')
    .then(resposne => Response.json())
    .then(json => {
        const btcPreco = document.querySelector('.btc-preco');
        btcPreco.innerText = (100 / initFetchBitcoin.BRL.sell).toFixed(4);
        console.log(json.BRL.sell);
    }).catch(erro => {
        console.log(erro);
    });
}