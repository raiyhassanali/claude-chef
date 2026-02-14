import React from 'react';
import ClaudeRecipe from './ClaudeRecipe';

export default function History() {
    const [savedRecipes, setSavedRecipes] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [selectedRecipe, setSelectedRecipe] = React.useState(null);

    React.useEffect(() => {
        fetchRecipes();
    }, []);

    async function fetchRecipes() {
        setIsLoading(true);
        try {
            const response = await fetch("http://localhost:5000/api/recipes");
            const data = await response.json();
            if (data.success) {
                setSavedRecipes(data.data);
            }
        } catch (err) {
            console.error("Error fetching recipes:", err);
        } finally {
            setIsLoading(false);
        }
    }

    async function deleteRecipe(id) {
        if (!confirm("Are you sure you want to delete this recipe?")) return;

        try {
            const response = await fetch(`http://localhost:5000/api/recipes/${id}`, {
                method: "DELETE"
            });
            if (response.ok) {
                setSavedRecipes(prev => prev.filter(r => r._id !== id));
                if (selectedRecipe && selectedRecipe._id === id) {
                    setSelectedRecipe(null);
                }
            }
        } catch (err) {
            console.error("Error deleting recipe:", err);
        }
    }

    if (isLoading) return <div className="loading-container"><p>Fetching your recipe history...</p></div>;

    return (
        <div className="history-container">
            {selectedRecipe ? (
                <div>
                    <button className="nav-btn" onClick={() => setSelectedRecipe(null)}>← Back to List</button>
                    <ClaudeRecipe recipe={selectedRecipe.content} />
                </div>
            ) : (
                <>
                    <h2>Saved Recipes</h2>
                    {savedRecipes.length === 0 ? (
                        <p>No saved recipes yet. Start cooking!</p>
                    ) : (
                        savedRecipes.map(recipe => (
                            <div key={recipe._id} className="history-item">
                                <h3 onClick={() => setSelectedRecipe(recipe)} style={{ cursor: 'pointer' }}>
                                    {recipe.title}
                                </h3>
                                <p>{recipe.ingredients.join(", ").slice(0, 100)}...</p>
                                <button className="delete-button" onClick={() => deleteRecipe(recipe._id)}>
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </>
            )}
        </div>
    );
}
