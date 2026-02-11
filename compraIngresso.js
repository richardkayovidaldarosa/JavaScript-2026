let saldoConta = 500;
let precoIngresso = 900;

console.log("Tentando comprar o ingresso...")

if (saldoConta >= precoIngresso){
    let troco = saldoConta - precoIngresso;
    console.log("Compra realizado, bom show)");
    console.log("Seu troco é RS: " + troco)
} else {
    console.log("Saldo Insuficiente. Faltam RS: " + precoIngresso + saldoConta)
}
