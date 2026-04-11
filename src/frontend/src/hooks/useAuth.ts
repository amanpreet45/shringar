import { useInternetIdentity } from "@caffeineai/core-infrastructure";

interface UseAuthReturn {
  isAuthenticated: boolean;
  isLoading: boolean;
  principal: string | null;
  login: () => void;
  logout: () => void;
}

export function useAuth(): UseAuthReturn {
  const { login, clear, loginStatus, identity } = useInternetIdentity();

  const isAuthenticated = loginStatus === "success";
  const isLoading = loginStatus === "logging-in";
  const principal = identity?.getPrincipal().toText() ?? null;

  const logout = () => {
    clear();
  };

  return { isAuthenticated, isLoading, principal, login, logout };
}
