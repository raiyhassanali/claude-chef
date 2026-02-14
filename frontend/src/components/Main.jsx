import React from "react";
import "../App.css";
import IngredientsList from "./IngredientsList";
import ClaudeRecipe from "./ClaudeRecipe";
import { getRecipeFromGemini } from "../ai";

export default function Main() {
    const [ingredients, setIngredients] = React.useState(
        []
    )
    const [recipe, setRecipe] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)

    async function getRecipe() {
        setIsLoading(true)
        try {
            const recipeMarkdown = await getRecipeFromGemini(ingredients)
            setRecipe(recipeMarkdown)
        } catch (err) {
            console.error("Failed to get recipe", err)
        } finally {
            setIsLoading(false)
        }
    }

    async function saveRecipe() {
        const titleMatch = recipe.match(/^##\s+(.*)$/m)
        const title = titleMatch ? titleMatch[1] : "New Recipe"

        try {
            const response = await fetch("http://localhost:5000/api/recipes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    ingredients,
                    content: recipe
                })
            })

            if (response.ok) {
                alert("Recipe saved successfully!")
            } else {
                alert("Failed to save recipe.")
            }
        } catch (err) {
            console.error("Error saving recipe:", err)
            alert("Error connecting to server.")
        }
    }

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                    autoComplete="off"
                />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 &&
                <IngredientsList
                    ingredients={ingredients}
                    getRecipe={getRecipe}
                />
            }

            {isLoading && (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="loading-text">🍳 Chef Claude is thinking... </p>
                </div>
            )}

            {recipe && !isLoading && (
                <section>
                    <ClaudeRecipe recipe={recipe} />
                    <div className="save-container">
                        <button className="save-button" onClick={saveRecipe}>
                            💾 Save Recipe to History
                        </button>
                    </div>
                </section>
            )}
        </main>
    )
}