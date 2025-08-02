import React, { useState } from 'react';
import axios from 'axios';

// Component to render list of recipes
function RecipeList({ recipes }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      {recipes.map(recipe => (
        <div key={recipe.id} className="card" style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
          <h3>{recipe.name}</h3>
          <img src={recipe.image} alt={recipe.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
          <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
          <p><strong>First Ingredient:</strong> {recipe.ingredients[0]}</p>
        </div>
      ))}
    </div>
  );
}

export default function RecipeCard() {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadRecipes() {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get("https://dummyjson.com/recipes");
      setRecipes(response.data.recipes)
    } catch (err) {
      setError("Something went wrong while fetching data.");
      console.log(err.message);
    }
    setLoading(false);
  }

  return (
    <div>
      <h1>Recipe List</h1>
      <button onClick={loadRecipes}>Fetch Recipes</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && recipes.length > 0 && <RecipeList recipes={recipes} />}
    </div>
  );
}
