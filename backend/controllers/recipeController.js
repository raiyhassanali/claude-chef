import Recipe from '../models/Recipe.js';


export const getRecipes = async (req, res, next) => {
    try {
        const recipes = await Recipe.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: recipes.length,
            data: recipes
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: 'Server Error in getRecipes function'
        });
    }
};

export const addRecipe = async (req, res, next) => {
    try {
        const recipe = await Recipe.create(req.body);
        res.status(201).json({
            success: true,
            data: recipe
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({
                success: false,
                error: messages
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Server Error in addRecipe function'
            });
        }
    }
};

export const deleteRecipe = async (req, res, next) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                success: false,
                error: 'No recipe found'
            });
        }

        await recipe.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: 'Server Error'
        });
    }
};
