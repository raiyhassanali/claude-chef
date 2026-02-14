import express from 'express';
const router = express.Router();
import { getRecipes, addRecipe, deleteRecipe } from '../controllers/recipeController.js';

router
    .route('/')
    .get(getRecipes)
    .post(addRecipe);

router
    .route('/:id')
    .delete(deleteRecipe);

export default router;
