// ai.js

const SYSTEM_PROMPT = `
You are a professional chef assistant.

You receive a list of ingredients from the user and suggest a recipe they can make.

Rules:
- You don't need to use all ingredients.
- You may add a few extra ingredients, but keep it minimal.
- Respond in clean markdown.
- Format with:
  - Recipe Title (H2)
  - Short description
  - Ingredients (bullet list)
  - Step-by-step instructions (numbered list)
`;

const OPENROUTER_API_KEY = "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"


export async function getRecipeFromGemini(ingredientsArr) {
  const ingredientsString = ingredientsArr.join(", ");

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "Chef Gemini"
      },
      body: JSON.stringify({
        model: "google/gemini-2.0-flash-001",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `I have ${ingredientsString}. Suggest a recipe I can cook.`
          }
        ],
        temperature: 0.7,
        max_tokens: 800
      })
    });

    if (!response.ok) {
      throw new Error("Failed to fetch recipe");
    }

    const data = await response.json();
    return data.choices[0].message.content;

  } catch (error) {
    console.error("Gemini API error:", error);
    return "⚠️ Sorry, something went wrong while generating the recipe.";
  }
}
