import { createBrowserRouter, Navigate } from "react-router-dom";
import AuthProtectedRoute from "./routes/AuthProtectedRoute";
import GuestProtectedRoute from "./routes/GuestProtectedRoute";
import AppLayout from "./layouts/AppLayout";
import Auth from "./routes/Auth";
import Feed from "./routes/Feed";
import PostDetails from "./components/posts/PostDetails";
import Profile from "./routes/Profile";
import Settings from "./routes/Settings";

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/feed" replace /> },
  {
    element: <GuestProtectedRoute />,
    children: [{ path: "/auth", element: <Auth /> }
                   
    ],
  },
  {
    element: <AuthProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: "/feed", element: <Feed /> },
          {path: "/postDetails/:postId", element: <PostDetails />},
          {path: "/profile", element: <Profile /> },
          { path: "/profile/:userId", element: <Profile /> },
          { path: "/settings", element: <Settings/> }
        ],
      },
    ],
  },
]);