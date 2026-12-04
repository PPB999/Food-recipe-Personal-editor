import type { ApiRecipe } from "../../types/recipeApi";
import { Link } from "react-router-dom";

interface RecipeCardApiProps {
  recipe: ApiRecipe;
}

const RecipeCardApi = ({ recipe }: RecipeCardApiProps) => {
  return (
    <Link to={`/api-recipe/${recipe.id}`} className="block h-full">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-lg shadow-lg">
        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-2 min-h-12 font-bold text-lg leading-6">
            {recipe.name}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-500">
            {recipe.description}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCardApi;
