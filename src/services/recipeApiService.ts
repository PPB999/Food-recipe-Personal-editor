import axios from "axios";
import type { ApiRecipe, RecipeApiResponse } from "../types/recipeApi";

const ApiUrl = "https://recipeapi.io/api/v1/recipes/";

export const getRecipes = async (
  searchRecipes: string,
  limits: number,
): Promise<ApiRecipe[]> => {
  try {
    const response = await axios.get<RecipeApiResponse>(ApiUrl, {
      params: {
        search: searchRecipes,
        per_page: limits,
      },
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch recipes:", error);
    throw error;
  }
};
