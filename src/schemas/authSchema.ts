import * as z from "zod";


export const registerSchema = z
  .object({
    name: z.string().trim().min(3, "Name must be at least 3 characters"),
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Only letters, numbers and underscores are allowed"
      ),
    email: z.string().trim().min(1, "Email is required").email("Invalid email"),
    dateOfBirth: z
      .string()
      .nonempty( "Date of birth is required")
      .refine((value) => {
        const currentDate = new Date();
        const selectedDate = new Date(value);
        const userAge = currentDate.getFullYear() - selectedDate.getFullYear();
        return userAge >= 18;
      }, {
        message: "Age must be at least 18 years old",
      }),
    gender: z.enum(["male", "female"], { message: "Please select your gender" }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Must contain a lowercase letter")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/[0-9]/, "Must contain a number")
      .regex(/[^a-zA-Z0-9]/, "Must contain a special character"),
    rePassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });

  export const loginSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export type RegisterFormValues = z.infer<typeof registerSchema>;