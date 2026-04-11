import { useState, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";

interface UseAuthReturn {
  isAuthenticated: boolean;
  isLoading: boolean;
  userId: string | null;
  login: () => void;
  logout: () => void;
}

export function useAuth(): UseAuthReturn {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const storedUserId = localStorage.getItem("user_id");
    setIsAuthenticated(!!token);
    setUserId(storedUserId);
    setIsLoading(false);
  }, []);

  const login = () => {
    void navigate({ to: "/login" });
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_id");
    setIsAuthenticated(false);
    setUserId(null);
    void navigate({ to: "/" });
  };

  return { isAuthenticated, isLoading, userId, login, logout };
}
