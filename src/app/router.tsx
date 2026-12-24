import { createBrowserRouter } from "react-router";
import AppLayout from "../components/layout/AppLayout";
import NotFoundPage from "../pages/NotFoundPage";
import WorkoutsPage from "../pages/WorkoutsPage";
import WorkoutFormPage from "../pages/WorkoutFormPage";
import ExercisePage from "../pages/ExercisePage";
import LoginPage from "../pages/LoginPage";
import WorkoutPage from "../pages/WorkoutPage";
import ProtectedRoute from "../components/layout/ProtectedRoute";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    path: "/",
    errorElement: <NotFoundPage />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <WorkoutsPage />,
            path: "/",
          },
          {
            element: <WorkoutFormPage />,
            path: "/workouts/new",
          },
          { path: "/workouts/:id", element: <WorkoutPage /> },
          {
            element: <WorkoutFormPage />,
            path: "/workouts/:id/edit",
          },
          {
            element: <ExercisePage />,
            path: "/exercises/:id",
          },
        ],
      },

      {
        element: <LoginPage />,
        path: "/login",
      },
      {
        element: <NotFoundPage />,
        path: "*",
      },
    ],
  },
]);
