import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

interface UseAuthReturn {
  isAuthenticated: boolean;
  isLoading: boolean;
  userId: string | null;
  principal: string | null;
  email: string | null;
  login: () => void;
  logout: () => void;
}

export const AUTH_CHANGED_EVENT = "shringar-auth-changed";

export function useAuth(): UseAuthReturn {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const syncAuth = () => {
      const token = localStorage.getItem("auth_token");
      const storedUserId = localStorage.getItem("user_id");
      const storedEmail = localStorage.getItem("user_email");
      setIsAuthenticated(!!token && !!storedUserId);
      setUserId(storedUserId);
      setEmail(storedEmail);
      setIsLoading(false);
    };

    syncAuth();
    window.addEventListener(AUTH_CHANGED_EVENT, syncAuth);
    window.addEventListener("storage", syncAuth);

    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const login = () => {
    void navigate({ to: "/login" });
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_email");
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
    setIsAuthenticated(false);
    setUserId(null);
    setEmail(null);
    void navigate({ to: "/" });
  };

  return {
    isAuthenticated,
    isLoading,
    userId,
    principal: userId,
    email,
    login,
    logout,
  };
}
