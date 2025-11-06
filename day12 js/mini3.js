const inventory = [
  { 
    productId: 1, 
    name: "Laptop", 
    category: "Electronics", 
    quantity: 10, 
    price: 50000 
},
  { 
    productId: 2, 
    name: "Mobile", 
    category: "Electronics", 
    quantity: 25, 
    price: 20000 
},
  { 
    productId: 3, 
    name: "Chair", 
    category: "Furniture", 
    quantity: 15, 
    price: 2500 
}
];

function checkStock(searchKey) {
  const product = inventory.find(p =>
    p.productId == searchKey || p.name.toLowerCase() === searchKey.toLowerCase()
  );

  if (product) {
    console.log(`${product.name} - Quantity: ${product.quantity > 0 ? product.quantity : "Out of Stock"}`);
  } else {
    console.log("Product not found!");
  }
}

checkStock("Laptop");

function updateStock(productId, change) {
  const product = inventory.find(p => p.productId === productId);
  if (product) {
    product.quantity += change;
    if (product.quantity < 0) product.quantity = 0;
    console.log(`${product.name} updated. New Quantity: ${product.quantity}`);
  } else {
    console.log("Product not found!");
  }
}

updateStock(1, 5);  
updateStock(2, -3);  

function calculateTotalValue() {
  const totalValue = inventory.reduce((sum, product) => sum + (product.quantity * product.price), 0);
  console.log("Total Inventory Value: ₹" + totalValue);
}

calculateTotalValue();

