const orders = [
  { 
    orderId: 101, 
    customerName: "Riya", 
    items: ["Pizza", "Coke"], 
    totalAmount: 550 
},
  { 
    orderId: 102, 
    customerName: "Arun", 
    items: ["Burger", "Fries"], 
    totalAmount: 300 
},
  { 
    orderId: 103,
    customerName: "Riya", 
    items: ["Pasta"], 
    totalAmount: 250 
}
];

function getOrder(searchKey) {
  return orders.filter(order =>
    order.orderId == searchKey || order.customerName.toLowerCase() === searchKey.toLowerCase()
  );
}

console.log(getOrder("Riya"));

function calculateTotalRevenue() {
  return orders.reduce((sum, order) => sum + order.totalAmount, 0);
}

console.log("Total Revenue: ₹" + calculateTotalRevenue());

function filterOrdersByCustomer(name) {
  return orders.filter(order => order.customerName.toLowerCase() === name.toLowerCase());
}

console.log(filterOrdersByCustomer("Riya"));
