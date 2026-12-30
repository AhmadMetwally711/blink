import axios from "axios";
import type { LoginFormValues, RegisterFormValues } from "../schemas/authSchema";

export async function registerUser(userData: RegisterFormValues) {
  try {
    const { data } = await axios.post(
      "https://route-posts.routemisr.com/users/signup",
      userData
    );
    if (!data.success) {
     throw new Error(data.message);
}
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message ?? "Something went wrong");
    }
    throw error;
  }
}
export async function loginUser(userData: LoginFormValues) {
  try {
    const { data } = await axios.post(
      "https://route-posts.routemisr.com/users/signin",
      userData
    );
    if (!data.success) {
      throw new Error("Wrong email or password");
    }
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;

      if (status && status >= 400 && status < 500) {
        throw new Error("Wrong email or password");
      }
      throw new Error("Something went wrong, please try again");
    }
    throw error;
  }
}