let consumptionForm = document.getElementById("consumptionForm");
let grocerySelect = document.getElementById("grocerySelect");
let consumedQuantity = document.getElementById("consumedQuantity");
let consumedUnit = document.getElementById("consumedUnit");
let consumptionDate = document.getElementById("consumptionDate");

let groceryList = JSON.parse(localStorage.getItem("groceryList")) || [];


groceryList.forEach((grocery) => {
    let option = document.createElement("option");

    option.value = grocery.name;
    option.textContent = grocery.name;

    grocerySelect.append(option);
});

let consumptionHistory = JSON.parse(localStorage.getItem("consumptionHistory")) || [];

consumptionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let selectedGrocery = grocerySelect.value;
    let consumedValue = Number(consumedQuantity.value);
    let dateValue = consumptionDate.value;

    let selectedItem = groceryList.find((grocery) => {
        return grocery.name === selectedGrocery;
    });

    if (!selectedItem) {
        alert("Please select a grocery item!");
        return;
    }

    // let alreadyConsumed = consumptionHistory.some((record) => {
    //     return record.groceryName === selectedGrocery && record.date === dateValue;
    // });

    // if (alreadyConsumed) {
    //     alert("Consumption already recorded for this grocery today!");
    //     return;
    // }

    let availableStock = Number(selectedItem.quantity);
    let consumedUnitValue = consumedUnit.value;
    if (consumedValue <= 0) {
        alert("Please enter a valid quantity!");
        return;
    }
    if (consumedUnitValue !== selectedItem.unit) {
        alert("Please select the correct unit!");
        return;
    }
    if (consumedValue > availableStock) {
        alert("Not enough stock available!");
        return;
    }
    selectedItem.quantity = availableStock - consumedValue;
    localStorage.setItem("groceryList", JSON.stringify(groceryList));
    let record = {
        groceryName: selectedGrocery,
        quantity: consumedValue,
        unit: consumedUnitValue,
        date: dateValue
    };
    consumptionHistory.push(record);
    localStorage.setItem("consumptionHistory", JSON.stringify(consumptionHistory));
    displayHistory();
    consumptionForm.reset();
});

let historyTable = document.getElementById("consumptionHistory");
function displayHistory() {
        historyTable.innerHTML = "";

        consumptionHistory.forEach((record) => {
            let row = document.createElement("tr");

            let cell1 = document.createElement("td");
            let cell2 = document.createElement("td");
            let cell3 = document.createElement("td");
            let cell4 = document.createElement("td");

            cell1.textContent = record.groceryName;
            cell2.textContent = record.quantity;
            cell3.textContent = record.unit;
            cell4.textContent = record.date;

            row.append(cell1, cell2, cell3, cell4);
            historyTable.append(row);
        });
}
displayHistory();

