function calcularDesconto (valor,desconto) {
    const valorComDesconto = valor - desconto;

    return valorComDesconto;
}

module.exports = {calcularDesconto}