import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { recipeApi } from '../api/recipe-api';

export const RecipeDetailsPage = (): JSX.Element => {
  const { recipeId } = useParams();
  const [title, setTitle] = useState<string>('Loading...');

  useEffect(() => {
    if (!recipeId) return;
    recipeApi
      .getRecipeById(recipeId)
      .then((recipe) => setTitle(recipe.title))
      .catch(() => setTitle('Unable to load recipe'));
  }, [recipeId]);

  return (
    <section>
      <h1>Recipe details</h1>
      <p>Recipe ID: {recipeId}</p>
      <p>Title: {title}</p>
    </section>
  );
};
