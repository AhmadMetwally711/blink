import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField, Input, FieldError ,Spinner } from "@heroui/react";
import { registerSchema, type RegisterFormValues } from "../../schemas/authSchema";
import { registerUser } from "../../services/authService";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Eye, EyeOff} from "lucide-react";




const selectClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#00298d] focus:ring-2 focus:ring-[#00298d]/20";

export default function RegisterForm() {
const navigate = useNavigate();
const [apiError, setApiError] = useState<string | null>('');
  const[showPasswords, setShowPasswords] = useState(false);



  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting , touchedFields },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "" as RegisterFormValues["gender"],
      password: "",
      rePassword: "",
    },
  });

 
async function signUp(userData: RegisterFormValues) {
  try {
    const data = await registerUser(userData);
    toast.success(data.message);
    navigate("/feed");
  } catch (err) {
    setApiError((err as Error).message);
    toast.error((err as Error).message);
  }
}

  return (
    <form onSubmit={handleSubmit(signUp)} noValidate className="space-y-3">
      <TextField aria-label="Full name" isInvalid={Boolean(errors?.name && touchedFields?.name)}>
        <Input
          {...register("name")}
          type="text"
          placeholder="Full name"
          className="w-full"
          variant="secondary"
        />
        <FieldError>{errors.name?.message}</FieldError>
      </TextField>

      <TextField aria-label="Username" isInvalid={Boolean(errors?.username && touchedFields?.username)}>
        <Input
          {...register("username")}
          type="text"
          placeholder="Username"
          className="w-full"
          variant="secondary"
        />
        <FieldError>{errors.username?.message}</FieldError>
      </TextField>

      <TextField aria-label="Email address" isInvalid={Boolean(errors?.email && touchedFields?.email)}>
        <Input
          {...register("email")}
          type="email"
          placeholder="Email address"
          className="w-full"
          variant="secondary"
        />
        <FieldError>{errors.email?.message}</FieldError>
      </TextField>

      <div className="grid grid-cols-2 gap-3">
        <TextField
          aria-label="Date of birth"
          isInvalid={Boolean(errors?.dateOfBirth && touchedFields?.dateOfBirth)}
        >
          <Input
            {...register("dateOfBirth")}
            type="date"
            className="w-full"
            variant="secondary"
          />
          <FieldError>{errors.dateOfBirth?.message}</FieldError>
        </TextField>

        <TextField aria-label="Gender" isInvalid={Boolean(errors?.gender && touchedFields?.gender)}>
          <select
            {...register("gender")}
            aria-label="Gender"
            aria-invalid={Boolean(errors?.gender && touchedFields?.gender)}
            className={selectClass}
          >
            <option value="">Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <FieldError>{errors.gender?.message}</FieldError>
        </TextField>
      </div>

      <TextField aria-label="Password" isInvalid={Boolean(errors?.password && touchedFields?.password)}>
        <Input
          {...register("password")}
          type={showPasswords ? "text" : "password"}
          placeholder="Password"
          className="w-full"
          variant="secondary"
        />
        <FieldError>{errors.password?.message}</FieldError>
      </TextField>

      <TextField
        aria-label="Confirm password"
        isInvalid={Boolean(errors?.rePassword && touchedFields?.rePassword)}
      >
        <Input
          {...register("rePassword")}
          type={showPasswords ? "text" : "password"}
          placeholder="Confirm password"
          className="w-full"
          variant="secondary"
        />
        <FieldError>{errors.rePassword?.message}</FieldError>
      </TextField>
      <button
          type="button"
          onClick={() => setShowPasswords((prev) => !prev)}
          className="flex cursor-pointer items-center gap-2 text-sm text-slate-500"
        >
          {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
          {showPasswords ? "Hide passwords" : "Show passwords"}
        </button>
{apiError && (
  <p className="text-sm font-medium text-center text-red-600">{apiError}</p>
)}
      <button
  type="submit"
  disabled={isSubmitting}
  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#00298d] py-2.5 text-sm font-extrabold text-white transition hover:bg-[#001f6b] disabled:cursor-not-allowed disabled:opacity-60"
>
  {isSubmitting ? (
    <>
      <Spinner size="sm" color="current" />
      Creating account...
    </>
  ) : (
    "Create account"
  )}
</button>
    </form>
  );
}