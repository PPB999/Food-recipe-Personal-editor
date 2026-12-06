export interface ApiIngredient {
  id: number;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  optional: boolean;
}

export interface ApiRecipe {
  id: number;
  image?: string;
  name: string;
  description: string;
  difficulty: string;
  meal_type: string;
  cuisine: string;
  dietary_tags: string[];
  servings: number;
  prep_time: number;
  cook_time: number;
  calories_per_serving: number;
  protein: number;
  instructions: string[];
  ingredients: ApiIngredient[];
}

export interface RecipeApiListResponse {
  data: ApiRecipe[];
}

export interface RecipeApiDetailResponse {
  data: ApiRecipe;
  meta: {
    language: string;
  };
}
