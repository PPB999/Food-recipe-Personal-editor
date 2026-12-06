import SearchForm from "../../components/search/SearchForm";
import { useState } from "react";
import { getRecipes } from "../../services/recipeApiService";
import type { ApiRecipe } from "../../types/recipeApi";
import RecipeCardApi from "../../components/recipe/RecipeCardApi";

const Home = () => {
  const [apiRecipes, setApiRecipes] = useState<ApiRecipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recipeSearch, setRecipeSearch] = useState("");

  const handleSearch = async (searchRecipe: string, limits: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getRecipes(searchRecipe, limits);
      setApiRecipes(data);
    } catch (error) {
      setError("Failed to load recipes, try again.");
      setApiRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="relative mx-auto w-full max-w-xl px-4 py-6">
        <SearchForm
          recipeSearch={recipeSearch}
          setRecipeSearch={setRecipeSearch}
          onSearch={handleSearch}
        />
      </div>

      <div>
        {loading && <p>Loading recipes</p>}

        {error && <p>{error}</p>}

        {!loading && !error && apiRecipes.length > 0 && (
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {apiRecipes.map((recipe) => (
              <RecipeCardApi key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
