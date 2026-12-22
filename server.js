const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

app.use(express.json());

// Website files serve karna
app.use(express.static(__dirname));

// Gemini AI API
app.post("/api/nutrition", async (req, res) => {
    try {
        const { vegetableName } = req.body;

        if (!vegetableName || !vegetableName.trim()) {
            return res.status(400).json({
                error: "Please enter a vegetable name."
            });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("Gemini API key is missing.");
        }

        const prompt = `
            Give nutrition information for ${vegetableName} per 100g.

            Include:
            1. Calories
            2. Protein
            3. Carbohydrates
            4. Fibre
            5. Vitamins and minerals
            6. Health benefits
            7. Storage suggestions

            Keep the answer simple and mention that values are approximate.
            If the input is not a vegetable, say so.
        `;

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                { text: prompt }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error?.message || "Gemini API request failed."
            );
        }

        const result = data.candidates?.[0]?.content?.parts
            ?.map(part => part.text || "")
            .join("");

        if (!result) {
            throw new Error("No nutrition information received.");
        }

        res.json({ result });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: error.message
        });
    }
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});