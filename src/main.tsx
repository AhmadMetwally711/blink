import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./router.tsx";
import AuthContextProvider from "./context/AuthContext.tsx";
import  { Toaster } from 'react-hot-toast';
import { UserContextProvider } from "./context/UserContext.tsx";


createRoot(document.getElementById("root")!).render(
  <AuthContextProvider>
  <UserContextProvider>
    <>
    <RouterProvider router={router} />
    <Toaster position="top-center"
    reverseOrder={false}/>
  </>
    </UserContextProvider>
      </AuthContextProvider>

);
