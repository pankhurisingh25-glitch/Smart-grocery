
const API_URL = "/api";
export async function getAllData() {
    const response = await fetch(`${API_URL}/sheets`);

    if (!response.ok) {
        throw new Error("Unable to get Google Sheets data");
    }

    return await response.json();
}
 export async function addGrocery(grocery) {
    const response = await fetch(`${API_URL}/groceries`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(grocery)
    });

    const result = await response.json();

    if (!response.ok || result.success === false) {
        throw new Error(result.error || "Grocery not saved");
    }
    return result;
}
