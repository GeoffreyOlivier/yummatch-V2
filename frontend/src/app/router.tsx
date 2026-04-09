import { createBrowserRouter } from 'react-router-dom';
import { App } from './App';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { RecipeDetailsPage } from '../features/recipe-details/pages/RecipeDetailsPage';
import { RecipeSearchPage } from '../features/recipe-search/pages/RecipeSearchPage';
import { UserProfilePage } from '../features/user-profile/pages/UserProfilePage';
import { ProtectedRoute } from '../shared/ui/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <RecipeSearchPage />
          </ProtectedRoute>
        ),
      },
      {
        path: '/recipes/:recipeId',
        element: (
          <ProtectedRoute>
            <RecipeDetailsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: '/profile',
        element: (
          <ProtectedRoute>
            <UserProfilePage />
          </ProtectedRoute>
        ),
      },
      { path: '/login', element: <LoginPage /> },
    ],
  },
]);
