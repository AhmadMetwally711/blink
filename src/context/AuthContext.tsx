import React, { useContext } from "react";
import { getProfile } from "../services/userService";

export type User = {
  _id: string;
  name: string;
  username: string;
  email: string;
  photo?: string;
};

type AuthContextType = {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  isLoggedIn: boolean;
  login: (token: string, user?: User) => void;
  logout: () => void;
};

export const AuthContext = React.createContext<AuthContextType | undefined>(
  undefined
);

export default function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(false);

  const [isLoggedIn, setIsLoggedIn] = React.useState(() =>
    Boolean(localStorage.getItem("token"))
  );

  const login = (token: string, userData?: User) => {
    localStorage.setItem("token", token);
    if (userData) setUser(userData);
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setIsLoggedIn(false);
  };

  React.useEffect(() => {
    if (!isLoggedIn) return;

    getProfile()
      .then(setUser)
      .catch((error) => console.error("Error fetching profile:", error));
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, setLoading, isLoggedIn, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthContextProvider");
  }
  return context;
};