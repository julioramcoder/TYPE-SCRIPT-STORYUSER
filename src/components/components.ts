// implment a array of products in this folder 

import { stock } from "../data/productsData.js"
import type { product } from "../interface/products.js"


export const productsMaps = stock.map(( product ) => {
    return product.name 
})

console.log(productsMaps)



function renderizarr(product: product[]) {
    return  product.map( product => ({
        name: product.name,
        price: product.price,
        category: product.category,
        image: product.imageURL
    }))

}
console.log(renderizarr(stock));

// renderizar is a way so say, you should show the result in a screem such as html 

export function renderizar (product: product[]): void {
    const container = document.getElementById("products");
    if (!container) {
    console.error("container not found")
    return;
}

container.innerHTML = product.map(product => `
    <div class="product">
        <h2>${product.name}</h2>
        <img src ="${product.imageURL}" alt="${product.name}" width="150"/>
        <p>price: ${product.price}</p>
        <p>Category: ${product.category}</p>
    </div>
    `).join("");
}

renderizar(stock)


