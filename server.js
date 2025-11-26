// create a Advanced recipe sharing Api with endpoints post/api/recipes with title,ingredients,instructions,cookietime  //get/api/recipies read all recipies from recipie.json    //PUTapi/recipies/:id include ingredients,instructions,cookietime,tags,difficulty //Delete/api/recipies/:id remove the recipe from the recipie.json file
const express = require ('express');
const fs = require ('fs');
const bodyParser = require ('body-parser');
const app = express();
const PORT = 3000;
app.use(bodyParser.json());

const DATA_FILE = 'recipes.json';
let recipes = [];

// Load recipes from file
if (fs.existsSync(DATA_FILE)) {
    const data = fs.readFileSync (DATA_FILE);
    recipes = JSON.parse (data);
}
// Save recipes to file
const saveRecipes = () => {
    fs.writeFileSync (DATA_FILE, JSON.stringify (recipes, null, 2));
};
// Create a new recipe
app.post ('/api/recipes', (req, res) => {
    const { title, ingredients, instructions, cookietime } = req.body;
    const newRecipe = {
        id: recipes.length + 1,
        title,
        ingredients,
        instructions,
        cookietime,
        tags: [],
        difficulty: 'medium'
    };
    recipes.push (newRecipe);
    saveRecipes ();
    res.status (201).json (newRecipe);
});
// Get all recipes
app.get ('/api/recipes', (req, res) => {
    res.json (recipes);
});
// Update a recipe
app.put ('/api/recipes/:id', (req, res) => {
    const recipeId = parseInt (req.params.id);
    const { ingredients, instructions, cookietime, tags, difficulty } = req.body;
    const recipe = recipes.find (r => r.id === recipeId);
    if (recipe) {
        recipe.ingredients = ingredients || recipe.ingredients;
        recipe.instructions = instructions || recipe.instructions;
        recipe.cookietime = cookietime || recipe.cookietime;
        recipe.tags = tags || recipe.tags;
        recipe.difficulty = difficulty || recipe.difficulty;
        saveRecipes ();
        res.json (recipe);
    } else {
        res.status (404).json ({ message: 'Recipe not found' });
    }
});
// Delete a recipe
app.delete ('/api/recipes/:id', (req, res) => {
    const recipeId = parseInt (req.params.id);
    const index = recipes.findIndex (r => r.id === recipeId);
    if (index !== -1) {
        recipes.splice (index, 1);
        saveRecipes ();
        res.json ({ message: 'Recipe deleted' });
    } else {
        res.status (404).json ({ message: 'Recipe not found' });
    }
});
app.listen (PORT, () => {
    console.log (`Server is running on http://localhost:${PORT}`);
}); 