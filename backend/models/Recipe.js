import mongoose from 'mongoose';

const RecipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title']
    },
    ingredients: {
        type: [String],
        required: [true, 'Please add ingredients']
    },
    content: {
        type: String,
        required: [true, 'Please add the recipe content']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Recipe', RecipeSchema);
