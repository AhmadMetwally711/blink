import { NavLink } from "react-router-dom";

const tabClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg py-2 text-center text-sm font-extrabold transition ${
    isActive
      ? "bg-white text-[#00298d] shadow-sm"
      : "text-slate-600 hover:text-slate-800"
  }`;

export default function AuthTabs() {
  return (
    <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
      <NavLink to="/login" className={tabClass}>
        Login
      </NavLink>
      <NavLink to="/register" className={tabClass}>
        Register
      </NavLink>
    </div>
  );
}