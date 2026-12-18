let groceryList = JSON.parse(localStorage.getItem("groceryList")) || [];

let totalGroceries = document.getElementById("totalGroceries");
totalGroceries.textContent = groceryList.length;

let lowStock = document.getElementById("lowStock");
let outOfStock = document.getElementById("outOfStock");

let lowStockCount = groceryList.filter((grocery) => {
    return Number(grocery.quantity) > 0 && Number(grocery.quantity) <= 5;
}).length;

let outOfStockCount = groceryList.filter((grocery) => {
    return Number(grocery.quantity) === 0;
}).length;

lowStock.textContent = lowStockCount;
outOfStock.textContent = outOfStockCount;

let stockAlert = document.getElementById("stockAlert");

if (outOfStockCount > 0) {
    stockAlert.textContent = "Some groceries are out of stock!";
} else if (lowStockCount > 0) {
    stockAlert.textContent = "Some groceries are running low!";
} else {
    stockAlert.textContent = "All grocery stocks are sufficient!";
}

let groceryTable = document.getElementById("groceryTable");

groceryList.forEach((grocery) => {
    let row = document.createElement("tr");

    let cell1 = document.createElement("td");
    let cell2 = document.createElement("td");
    let cell3 = document.createElement("td");
    let cell4 = document.createElement("td");
    let cell5 = document.createElement("td");

    cell1.textContent = grocery.name;
    cell2.textContent = grocery.quantity;
    cell3.textContent = grocery.unit;
    cell4.textContent = grocery.purchaseDate;

    let stock = Number(grocery.quantity);

    if (stock === 0) {
        cell5.textContent = "Out of Stock";
    } else if (stock <= 5) {
        cell5.textContent = "Low Stock";
    } else {
        cell5.textContent = "Available";
    }

    row.append(cell1, cell2, cell3, cell4, cell5);
    groceryTable.append(row);
});