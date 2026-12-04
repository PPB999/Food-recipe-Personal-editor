import axios from "axios";
import type {
  ApiRecipe,
  RecipeApiDetailResponse,
  RecipeApiListResponse,
} from "../types/recipeApi";

const ApiUrl = "https://recipeapi.io/api/v1/recipes/";
const KEY = import.meta.env.VITE_RECIPE_API_KEY;

export const getRecipes = async (
  searchRecipes: string,
  limits: number,
): Promise<ApiRecipe[]> => {
  try {
    const response = await axios.get<RecipeApiListResponse>(ApiUrl, {
      params: {
        search: searchRecipes,
        per_page: limits,
      },
      headers: {
        Authorization: `Bearer ${KEY}`,
      },
    });
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch recipes:", error);
    throw error;
  }
};

export const getRecipesById = async (
  id: string | number,
): Promise<ApiRecipe> => {
  try {
    const response = await axios.get<RecipeApiDetailResponse>(
      `${ApiUrl}${id}`,
      {
        headers: {
          Authorization: `Bearer ${KEY}`,
        },
      },
    );
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch recipe detail", error);
    throw error;
  }
};
