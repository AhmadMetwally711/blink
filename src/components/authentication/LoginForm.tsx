import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField, FieldError, Spinner } from "@heroui/react";
import { KeyRound, User } from "lucide-react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import InputField from "./InputField";
import { loginSchema, type LoginFormValues } from "../../schemas/authSchema";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import { Eye, EyeOff} from "lucide-react";


export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [apiError, setApiError] = useState<string | null>("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, touchedFields, isSubmitted },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function signIn(userData: LoginFormValues) {
  try {
    setApiError(null);
    const data = await loginUser(userData);
    console.log(data); 
    login(data.data.token); 
    toast.success(data.message);
    navigate("/feed");
  } catch (err) {
    setApiError((err as Error).message);
    toast.error((err as Error).message);
  }
}

  return (
    <form
      onSubmit={handleSubmit(signIn)}
      noValidate
      className="flex flex-col gap-y-4"
    >
      <TextField
        aria-label="Email"
        isInvalid={Boolean(
          errors?.email && (touchedFields?.email || isSubmitted)
        )}
      >
        <InputField
          icon={User}
          type="email"
          placeholder="Enter Logged Email"
          {...register("email")}
        />
        <FieldError>{errors.email?.message}</FieldError>
      </TextField>

      <TextField
        aria-label="Password"
        isInvalid={Boolean(
          errors?.password && (touchedFields?.password || isSubmitted)
        )}
      >
        <InputField
          icon={KeyRound}
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          {...register("password")}
        />
        <FieldError>{errors.password?.message}</FieldError>
      </TextField>
      <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="flex cursor-pointer items-center gap-2 text-sm text-slate-500"
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          {showPassword ? "Hide password" : "Show password"}
        </button>
      {apiError && (
        <p className="text-center text-sm font-medium text-red-600">
          {apiError}
        </p>
      )}


      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00298d] py-3 text-base font-extrabold text-white transition hover:bg-[#001f6b] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Spinner size="sm" color="current" />
            Logging in...
          </>
        ) : (
          "Log in"
        )}
      </button>
    </form>
  );
}