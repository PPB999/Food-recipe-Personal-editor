export interface Recipe {
  ID: number;
  name: string;
  image?: string;
  description?: string;
  // owner: string;
}

export interface RecipeIngredientFormValue {
  name: string;
  amount: string;
}

export interface RecipeFormValue {
  name: string;
  image?: string;
  description: string;
  ingredients: RecipeIngredientFormValue[];
  directions: string[];
}
