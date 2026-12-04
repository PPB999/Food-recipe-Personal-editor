import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRecipesById } from "../../services/recipeApiService";
import type { ApiRecipe } from "../../types/recipeApi";

const ApiRecipeDetail = () => {
  const { recipeID } = useParams();
  const [recipe, setRecipe] = useState<ApiRecipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!recipeID) return;
    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getRecipesById(recipeID);
        setRecipe(data);
      } catch {
        setError("Failde to load recipe");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [recipeID]);
  if (loading) return <p>Loading recipe</p>;
  if (error) return <p>{error}</p>;
  if (!recipe) return <p>Recipe not found</p>;
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold text-[#302A25]">{recipe.name}</h1>
      <p className="mt-3 text-stone-600">{recipe.description}</p>
      <section className="mt-8">
        <h2 className="text-xl font-bold text-[#302A25]">Ingredients</h2>
        <ul className="mt-3 space-y-2">
          {recipe.ingredients.map((ingredient) => (
            <li
              key={ingredient.id}
              className="flex items-center justify-between gap-4 border-b border-stone-200 py-2"
            >
              <span>{ingredient.name}</span>
              <span className="shrink-0 text-stone-600">
                {ingredient.quantity} {ingredient.unit}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold text-[#302A25]">Directions</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5">
          {recipe.instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>
      </section>
    </main>
  );
};

export default ApiRecipeDetail;
