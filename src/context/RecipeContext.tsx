import { createContext, useContext, useState, type ReactNode } from "react";
import { mockRecipes } from "../data/mockRecipes";
import type { RecipeFormValue } from "../types/recipes";
import type { ApiRecipe } from "../types/recipeApi";
import { mapApiRecipeToFormValue } from "../utils/recipeMapper";

type Recipe = RecipeFormValue & {
  ID: number;
};

interface RecipeContextValue {
  recipes: Recipe[];
  collectionRecipes: CollectionRecipeValue[];
  addRecipe: (values: RecipeFormValue) => void;
  saveCollectionRecipe: (recipe: Recipe) => void;
  saveApiCollectionRecipe: (apiRecipe: ApiRecipe) => void;
  updateCollectionRecipe: (
    collectionID: number,
    values: RecipeFormValue,
  ) => void;
  deleteCollectionRecipe: (collectionID: number) => void;
}

type RecipeSourceType = "local" | "api";

interface CollectionRecipeValue {
  collectionID: number;
  sourceType: RecipeSourceType;
  sourceRecipeID: number;
  recipe: Recipe;
}

const RecipeContext = createContext<RecipeContextValue | undefined>(undefined);

interface RecipeProviderProps {
  children: ReactNode;
}

export const RecipeProvider = ({ children }: RecipeProviderProps) => {
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes);

  const [collectionRecipes, setCollectionRecipes] = useState<
    CollectionRecipeValue[]
  >([]);

  const addRecipe = (values: RecipeFormValue) => {
    const newRecipe: Recipe = {
      ...values,
      ID: Date.now(),
    };
    setRecipes((prevRecipes) => [...prevRecipes, newRecipe]);
  };

  const saveCollectionRecipe = (recipe: Recipe) => {
    setCollectionRecipes((prevRecipes) => {
      const alreadySaved = prevRecipes.some(
        (item) =>
          item.sourceType === "local" && item.sourceRecipeID === recipe.ID,
      );
      if (alreadySaved) {
        console.log("Recipe already saved");
        return prevRecipes;
      }
      const newCollectionRecipe: CollectionRecipeValue = {
        collectionID: Date.now(),
        sourceType: "local",
        sourceRecipeID: recipe.ID,
        recipe: {
          ...recipe,
          ingredients: recipe.ingredients.map((ingredient) => ({
            ...ingredient,
          })),
          directions: [...recipe.directions],
        },
      };
      return [...prevRecipes, newCollectionRecipe];
    });
  };

  const saveApiCollectionRecipe = (apiRecipe: ApiRecipe) => {
    setCollectionRecipes((prevRecipes) => {
      const alreadySaved = prevRecipes.some(
        (item) =>
          item.sourceType === "api" && item.sourceRecipeID === apiRecipe.id,
      );
      if (alreadySaved) {
        console.log("Recipe already saved");
        return prevRecipes;
      }
      const formValue = mapApiRecipeToFormValue(apiRecipe);

      const newRecipe: Recipe = {
        ...formValue,
        ID: apiRecipe.id,
      };

      const newCollectionRecipe: CollectionRecipeValue = {
        collectionID: Date.now(),
        sourceType: "api",
        sourceRecipeID: apiRecipe.id,
        recipe: newRecipe,
      };
      return [...prevRecipes, newCollectionRecipe];
    });
  };

  const updateCollectionRecipe = (
    collectionID: number,
    values: RecipeFormValue,
  ) => {
    setCollectionRecipes((prevRecipes) =>
      prevRecipes.map((item) =>
        item.collectionID === collectionID
          ? {
              ...item,
              recipe: {
                ...item.recipe,
                ...values,
                ingredients: values.ingredients.map((ingredient) => ({
                  ...ingredient,
                })),
                directions: [...values.directions],
              },
            }
          : item,
      ),
    );
  };

  const deleteCollectionRecipe = (collectionID: number) => {
    setCollectionRecipes((prevRecipes) =>
      prevRecipes.filter((item) => item.collectionID !== collectionID),
    );
  };

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        collectionRecipes,
        addRecipe,
        saveCollectionRecipe,
        saveApiCollectionRecipe,
        updateCollectionRecipe,
        deleteCollectionRecipe,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error("useRecipes must be used within RecipeProvider");
  }
  return context;
};
