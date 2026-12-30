import { Outlet } from "react-router-dom";
import Navbar from "../components/posts/Navbar";

const AppLayout = () => {
 
   

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f0f2f5]">
        <Outlet />
      </main>
    </>
  );
};

export default AppLayout;