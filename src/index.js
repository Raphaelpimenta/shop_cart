import * as cartServices from "./services/cart.js"
import createItem from "./services/item.js";

//Array vazio do carrinho
const myCart = [];

console.log('Welcome to the your shop cart!')


//Criação do Item
const item1 = await createItem('Caixa de ferramentas', 53.99, 2)
const item2 = await createItem('Jogo de copo', 19.95, 5)

//Adicionando Item
await cartServices.addItem(myCart, item1)
await cartServices.addItem(myCart, item2)

//Removendo a quantidade de Item
await cartServices.removeItem(myCart, item2)
await cartServices.removeItem(myCart, item2)
await cartServices.removeItem(myCart, item2)

// deletando itens do carrinho
//await cartServices.deleteItem(myCart, item2.name)
//await cartServices.deleteItem(myCart, item1.name)

await cartServices.displayCart(myCart)

await cartServices.calculateTotal(myCart)