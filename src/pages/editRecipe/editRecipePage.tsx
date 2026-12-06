import RecipeForm from "../../components/recipe/RecipeForm";
import type { RecipeFormValue } from "../../types/recipes";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useRecipes } from "../../context/RecipeContext";

const EditRecipeFormPage = () => {
  const navigate = useNavigate();
  const { recipeID } = useParams();
  const { collectionRecipes, updateCollectionRecipe } = useRecipes();
  const collectionItem = collectionRecipes.find(
    (item) => item.collectionID === Number(recipeID),
  );

  if (!collectionItem) {
    return (
      <>
        <p>Recipe doesn't exist</p>;
        <Link
          to="/profile/collectionPage"
          className="mt-6 inline-block text-sm text-[#B85C38] hover:underline"
        >
          Back to Collection
        </Link>
        ;
      </>
    );
  }

  const recipe = collectionItem.recipe;

  const handleEditRecipe = (value: RecipeFormValue) => {
    updateCollectionRecipe(collectionItem.collectionID, value);
    navigate(`/profile/collectionPage/${collectionItem.collectionID}`);
  };

  return (
    <div>
      <RecipeForm
        initialValue={recipe}
        submitLabel="Save changes"
        onSubmit={handleEditRecipe}
      />
    </div>
  );
};

export default EditRecipeFormPage;
