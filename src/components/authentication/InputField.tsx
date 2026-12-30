import type { LucideIcon } from "lucide-react";
import type { InputHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  icon: LucideIcon;
}

export default function InputField({ icon: Icon, ...props }: InputFieldProps) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
        <Icon size={18} aria-hidden="true" />
      </span>
      <input
        {...props}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-[#00298d] focus:bg-white"
      />
    </div>
  );
}
