import { useState } from "react";
import { sidebarItems } from "../../constants/sidebarItems";

export default function Sidebar() {
  const [active, setActive] = useState("Feed");

  return (
    // بيظهر من lg بس. على الموبايل العناصر دي في قايمة الـ Navbar
    <div className="hidden w-64 rounded-3xl bg-white p-3 shadow-lg lg:block">
      {sidebarItems.map((item) => (
        <button
          key={item.label}
          onClick={() => setActive(item.label)}
          className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-base font-bold transition ${
            item.label === active
              ? "bg-blue-50 text-blue-500"
              : "text-slate-700 hover:bg-slate-50"
          }`}
        >
          <item.icon size={22} />
          {item.label}
        </button>
      ))}
    </div>
  );
}