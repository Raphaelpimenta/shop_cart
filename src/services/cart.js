//Ações do carrinho

//Caso de uso

// Adicionar item no carrinho
async function addItem(userCart, item) {
    userCart.push(item)
}

//remover um item - diminui um item
async function removeItem(userCart, item) {

    //1 - Encontrar o indice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name);

    //2 - Caso não encontre o item
    if(indexFound == -1) {
        console.log('Item não encontrado')
        return;
    }

    //3 - item > 1 subtrair um item
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1;
        return;
    }

    //4 - caso -> item = 1 deletar o item
    if(userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
        return
    }

}

// Mostra todos os items do carrinho
async function displayCart(userCart) {
    console.log('\nShop car list: ')
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - Valor: R$${item.price} | Quant: ${item.quantity}x | Subtotal = R$${item.subtotal()}`)
    })
    
}

// Deletar item do carrinho
async function deleteItem(userCart, name){
    const index = userCart.findIndex((item) => item.name === name)

    if(index !== -1){
        userCart.splice(index, 1)
    }
}

// Calcular o total do carrinho
async function calculateTotal(userCart) {

    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`\nTotal a pagar: R$${result}`)
    
}

export {addItem, deleteItem, removeItem, displayCart, calculateTotal}