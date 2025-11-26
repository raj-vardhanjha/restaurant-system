import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";

export default function CustomerLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Outlet />
    </div>
  );
}
