let nutritionForm = document.getElementById("nutritionForm");
let vegetableName = document.getElementById("vegetableName");
let nutritionResult = document.getElementById("nutritionResult");

nutritionForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    let name = vegetableName.value.trim();

    if (name === "") {
        alert("Please enter vegetable name!");
        return;
    }

    nutritionResult.textContent = "Loading nutrition information...";

    let submitButton = nutritionForm.querySelector("button");
    submitButton.disabled = true;

    try {
        let response = await fetch("/api/nutrition", {
             method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                vegetableName: name
            })
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        nutritionResult.textContent = data.result;
        vegetableName.value = "";

    } catch (error) {
        nutritionResult.textContent = error.message;
        console.log(error);

    } finally {
        submitButton.disabled = false;
    }
});