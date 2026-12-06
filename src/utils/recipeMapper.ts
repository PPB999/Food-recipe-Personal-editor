import type { ApiRecipe } from "../types/recipeApi";
import type { RecipeFormValue } from "../types/recipes";

export const mapApiRecipeToFormValue = (
  apiRecipe: ApiRecipe,
): RecipeFormValue => {
  return {
    name: apiRecipe.name,
    image: "",
    description: apiRecipe.description,
    ingredients: apiRecipe.ingredients.map((ingredient) => ({
      name: ingredient.name,
      amount: `${ingredient.quantity} ${ingredient.unit}`,
    })),
    directions: [...apiRecipe.instructions],
  };
};
