let groceryForm = document.getElementById("groceryForm");
let groceryName = document.getElementById("groceryName");
let quantity = document.getElementById("quantity");
let unit = document.getElementById("unit");
let purchaseDate = document.getElementById("purchaseDate");


let groceryList = JSON.parse(localStorage.getItem("groceryList")) || [];
let editIndex = -1;
// let editRow = null;

function displayGroceries() {
    let groceryTable = document.getElementById("groceryList");

    groceryTable.innerHTML = "";

    groceryList.forEach((grocery) => {
        let row = document.createElement("tr");

        let cell1 = document.createElement("td");
        let cell2 = document.createElement("td");
        let cell3 = document.createElement("td");
        let cell4 = document.createElement("td");

        cell1.textContent = grocery.name;
        cell2.textContent = grocery.quantity;
        cell3.textContent = grocery.unit;
        cell4.textContent = grocery.purchaseDate;

        row.append(cell1);
        row.append(cell2);
        row.append(cell3);
        row.append(cell4);

        let actionCell = document.createElement("td");
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        actionCell.append(deleteBtn);



        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        actionCell.append(editBtn);

        editBtn.addEventListener("click", () => {
            let index = groceryList.indexOf(grocery);

            groceryName.value = grocery.name;
            quantity.value = grocery.quantity;
            unit.value = grocery.unit;
            purchaseDate.value = grocery.purchaseDate;

            editIndex = index;
            // editRow = row;
        });

        deleteBtn.addEventListener("click", () => {
            let index = groceryList.indexOf(grocery);

            groceryList.splice(index, 1);

            localStorage.setItem("groceryList", JSON.stringify(groceryList));

            displayGroceries();
        });

        row.append(actionCell);

        groceryTable.append(row);
    });
}
displayGroceries();

groceryForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    let nameValue = groceryName.value;
    let quantityValue = quantity.value;
    let unitValue = unit.value;
    let purchaseDateValue = purchaseDate.value;
    console.log(nameValue);
    console.log(quantityValue);
    console.log(unitValue);
    console.log(purchaseDateValue);

    let grocery={
        name:nameValue,
        quantity:quantityValue,
        unit:unitValue,
        purchaseDate:purchaseDateValue
    }
    console.log(grocery);

    
    // groceryList.push(grocery)
    // console.log(groceryList);

    let groceryTable = document.getElementById("groceryList");
    
    

//     if (editIndex === -1) {
//         groceryList.push(grocery);
//         localStorage.setItem("groceryList", JSON.stringify(groceryList));

//         let row = document.createElement("tr");
//         let cell1 = document.createElement("td");
//         let cell2 = document.createElement("td");
//         let cell3 = document.createElement("td");
//         let cell4 = document.createElement("td");

//         cell1.textContent=nameValue;
//         cell2.textContent=quantityValue;
//         cell3.textContent=unitValue;
//         cell4.textContent=purchaseDateValue;
//         row.append(cell1);
//         row.append(cell2);
//         row.append(cell3);
//         row.append(cell4);

//         let actionCell = document.createElement("td");
//         let deleteBtn = document.createElement("button");
//         deleteBtn.textContent = "Delete";
//         actionCell.append(deleteBtn);

//         deleteBtn.addEventListener("click", () => {
//             let index = groceryList.indexOf(grocery);
//             groceryList.splice(index, 1);
//             localStorage.setItem("groceryList", JSON.stringify(groceryList));

//             row.remove();
//             console.log(groceryList);
//         });

//         let editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         actionCell.append(editBtn);

//         editBtn.addEventListener("click", () => {
//             let index = groceryList.indexOf(grocery);

//             groceryName.value = groceryList[index].name;
//             quantity.value = groceryList[index].quantity;
//             unit.value = groceryList[index].unit;
//             purchaseDate.value = groceryList[index].purchaseDate;

//             editIndex = index;
//             editRow = row;
//         });


//         row.append(actionCell);
//         groceryTable.append(row);


//     } else {
//         Object.assign(groceryList[editIndex], grocery);
//         localStorage.setItem("groceryList", JSON.stringify(groceryList));

//         editRow.cells[0].textContent = nameValue;
//         editRow.cells[1].textContent = quantityValue;
//         editRow.cells[2].textContent = unitValue;
//         editRow.cells[3].textContent = purchaseDateValue;

//         editIndex = -1;
//         editRow = null;
//     }
// groceryForm.reset();
// console.log(groceryList);
// console.log("Form Submitted!");

if (editIndex === -1) {
    groceryList.push(grocery);
} else {
    Object.assign(groceryList[editIndex], grocery);

    editIndex = -1;
    // editRow = null;
}

localStorage.setItem("groceryList", JSON.stringify(groceryList));

displayGroceries();
groceryForm.reset();

})

