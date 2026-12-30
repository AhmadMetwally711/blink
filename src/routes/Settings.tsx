import { useState } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { Spinner } from "@heroui/react";
import toast from "react-hot-toast";
import axios from "axios";
import { changePassword } from "../services/userService";
import { useNavigate } from "react-router-dom";

const passwordRule =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const fields = [
  { name: "password", label: "Current password", autoComplete: "current-password" },
  { name: "newPassword", label: "New password", autoComplete: "new-password" },
  { name: "confirmPassword", label: "Confirm new password", autoComplete: "new-password" },
] as const;

const emptyValues = { password: "", newPassword: "", confirmPassword: "" };

export default function Settings() {
  const [values, setValues] = useState(emptyValues);
  const [showPasswords, setShowPasswords] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  function validate() {
    if (!values.password) return "Enter your current password.";
    if (!passwordRule.test(values.newPassword))
      return "New password needs 8+ characters with uppercase, lowercase, a number and a symbol.";
    if (values.newPassword === values.password)
      return "New password must be different from the current one.";
    if (values.newPassword !== values.confirmPassword)
      return "Passwords don't match.";
    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = validate();
    setError(message);
    if (message) return;

    setIsLoading(true);
    try {
      const data = await changePassword(values.password, values.newPassword);
      const token = data?.data?.token ?? data?.token;
      if (token) localStorage.setItem("token", token);

      setValues(emptyValues);
      toast.success("Password changed successfully");
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Error changing password:", err);
      setError(
        (axios.isAxiosError(err) && err.response?.data?.message) ||
          "Failed to change password.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md p-4 sm:p-6">
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Settings</h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4 rounded-3xl bg-white p-6 shadow-lg"
      >
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <KeyRound size={20} className="text-blue-500" />
          Change password
        </h2>

        {fields.map((field) => (
          <label key={field.name} className="block text-sm font-semibold text-slate-700">
            {field.label}
            <input
              type={showPasswords ? "text" : "password"}
              autoComplete={field.autoComplete}
              value={values[field.name]}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
              }
              className="mt-1 w-full rounded-xl bg-slate-100 px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>
        ))}

        <button
          type="button"
          onClick={() => setShowPasswords((prev) => !prev)}
          className="flex cursor-pointer items-center gap-2 text-sm text-slate-500"
        >
          {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
          {showPasswords ? "Hide passwords" : "Show passwords"}
        </button>

        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full cursor-pointer justify-center rounded-xl bg-blue-500 py-2.5 text-sm font-bold text-white hover:bg-blue-600 disabled:opacity-50"
        >
          {isLoading ? <Spinner size="sm" color="current" /> : "Update password"}
        </button>
      </form>
    </main>
  );
}