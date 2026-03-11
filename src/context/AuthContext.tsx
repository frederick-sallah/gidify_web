// src/context/AuthContext.tsx
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useEffect,
} from "react";
import { persistor } from "../store/store";
import { post } from "../services/api";

interface AuthContextType {
  //user: User | null;
  //token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  //login: (credentials: LoginCredentials) => Promise<void>;
  checkCode: (data: ValidationInfos) => Promise<void>;
  logout: () => void;
}

/* interface LoginCredentials {
  email: string;
  password: string;
} */

interface ValidationInfos {
  code: number;
  email: any;
}

/* interface User {
  id: number;
  username: string;
  email: string;
} */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  //const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  //const isAuthenticated = !!token;

  /* const login = async (credentials: LoginCredentials) => {
    //console.log(credentials);
    try {
      const response = await post("/auth/login", credentials);
      console.log(response);
      return response.data;
    } catch (err) {
      console.error("Login failed:", err);
      throw new Error("Invalid email or password");
    }
  }; */

  useEffect(() => {
    // Example logic to check auth status from localStorage or an API
    const token = localStorage.getItem("accessToken");
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const checkCode = async (data: ValidationInfos) => {
    //console.log(data);
    try {
      const response = await post("/auth/validation", data);
      console.log(response.data.access_token);
      setToken(response.data.access_token);
      localStorage.setItem("accessToken", response.data.access_token);
      setIsAuthenticated(true);
    } catch (err) {
      console.log(err);
    }
  };

  const logout = async () => {
    setToken(null);
    localStorage.removeItem("accessToken");
    await persistor.purge();
    setIsAuthenticated(false);
  };

  // Optional: Add logic to decode token and check expiration

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, isLoading, logout, checkCode }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
