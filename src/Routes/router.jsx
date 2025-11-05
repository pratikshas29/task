import React from "react";
import { createBrowserRouter } from "react-router-dom";

// Layouts
import MainLayout from "../components/layout/MainLayout";
import AdminLayout from "../components/layout/AdminLayout";

// Common
import ErrorPage from "../components/common/ErrorPage";
import ErrorBoundary from "../components/common/ErrorBoundary";




// Data Pages
import Posts from "../pages/user/Posts/Posts";
import PostDetail from "../pages/user/PostDetail/PostDetail";
import Users from "../pages/user/Users/Users";

// Auth Pages
import Login from "../pages/user/Auth/Login";
import Register from "../pages/user/Auth/Register";

// Admin Pages
import Dashboard from "../pages/admin/dashboard/Dashboard";

// Auth Components
import ProtectedRoute from "../components/auth/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ErrorBoundary>
        <MainLayout />
      </ErrorBoundary>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetail /> },
      { path: "users", element: <Users /> },

    ],
  },
 
]);

export default router;
