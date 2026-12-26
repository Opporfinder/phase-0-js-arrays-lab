// Write your code here
const products = ["Laptop", "Phone", "Headphones", "Monitor"]

let logFirstProduct = products[0]
console.log(logFirstProduct)

function addProduct(product){
    products.push(product)
}

function updateProductname(index, newName){
    products[index] = newName;
}

function removeLastProduct(index){
    products.pop()
}


addProduct("Mouse");
updateProductname(2, "Mathematical set");
removeLastProduct("Mouse");
console.log(products);



// Export the necessary parts for testing
module.exports = {
  logFirstProduct: typeof logFirstProduct !== 'undefined' ? logFirstProduct : undefined,
  addProduct: typeof addProduct !== 'undefined' ? addProduct : undefined,
  updateProductName: typeof updateProductName !== 'undefined' ? updateProductName : undefined,
  removeLastProduct: typeof removeLastProduct !== 'undefined' ? removeLastProduct : undefined,
  products
};
