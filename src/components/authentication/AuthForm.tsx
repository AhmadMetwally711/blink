import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

type Mode = "login" | "register";

const tabs: { mode: Mode; label: string }[] = [
  { mode: "login", label: "Login" },
  { mode: "register", label: "Register" },
];

const content: Record<Mode, { title: string; subtitle: string }> = {
  login: {
    title: "Log in to Blink",
    subtitle: "Log in and continue your social journey.",
  },
  register: {
    title: "Create a new account",
    subtitle: "It is quick and easy.",
  },
};

export default function AuthForm() {
  const [mode, setMode] = useState<Mode>("login");

  return (
    <section className="w-full max-w-[430px] rounded-2xl bg-white p-4 sm:p-6">
      <div className="mb-4 text-center lg:hidden">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#00298d]">
          Blink
        </h1>
        <p className="mt-1 text-base font-medium leading-snug text-slate-700">
          Connect with friends and the world around you on Blink.
        </p>
      </div>

      <div
        role="tablist"
        className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1"
      >
        {tabs.map(({ mode: tabMode, label }) => {
          const isActive = mode === tabMode;
          return (
            <button
              key={tabMode}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setMode(tabMode)}
              className={`rounded-lg py-2 text-sm font-extrabold transition ${
                isActive
                  ? "bg-white text-[#00298d] shadow-sm"
                  : "text-slate-600 hover:text-slate-800"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <h2 className="text-2xl font-extrabold text-slate-900">
        {content[mode].title}
      </h2>
      <p className="mt-1 mb-5 text-sm text-slate-500">
        {content[mode].subtitle}
      </p>

      {mode === "login" ? <LoginForm /> : <RegisterForm />}
    </section>
  );
}