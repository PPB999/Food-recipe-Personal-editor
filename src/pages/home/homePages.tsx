import RecipeCard from "../../components/recipe/RecipeCard";
import RecipeCardSearch from "../../components/recipeSearch/RecipeCardSearch";
import SearchForm from "../../components/search/SearchForm";
import { useState } from "react";
import { useRecipes } from "../../context/RecipeContext";
import { getRecipes } from "../../services/recipeApiService";
import type { ApiRecipe } from "../../types/recipeApi";
import RecipeCardApi from "../../components/recipe/RecipeCardApi";

const Home = () => {
  const [apiRecipes, setApiRecipes] = useState<ApiRecipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (searchRecipe: string, limits: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getRecipes(searchRecipe, limits);
      setApiRecipes(data);
    } catch (error) {
      setError("Failed to load recipes, try again.");
    } finally {
      setLoading(false);
    }
  };

  const [recipeSearch, setRecipeSearch] = useState("");
  const { recipes } = useRecipes();

  const filterRecipe = recipes.filter((recipeName) => {
    return recipeName.name.toLowerCase().includes(recipeSearch.toLowerCase());
  });

  return (
    <>
      <div className="relative mx-auto w-full max-w-xl px-4 py-6">
        <SearchForm
          recipeSearch={recipeSearch}
          setRecipeSearch={setRecipeSearch}
          onSearch={handleSearch}
        />
        {recipeSearch.trim() !== "" && (
          <div className="absolute left-4 right-4 mt-3 overflow-hidden rounded-2xl border border-stone-200 bg-white p-2 shadow-lg shadow-stone-900/5">
            <p className="px-3 py-2 text-xs font-semibold tracking-wider text-stone-400">
              SEARCH RESULTS
            </p>

            {filterRecipe.length > 0 ? (
              filterRecipe.map((recipeName) => (
                <RecipeCardSearch key={recipeName.ID} recipe={recipeName} />
              ))
            ) : (
              <p className="px-3 py-5 text-center text-sm text-stone-500">
                No recipe found. Try again.
              </p>
            )}
          </div>
        )}
      </div>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8 xl:grid-cols-4">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.ID} recipe={recipe} />
        ))}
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
