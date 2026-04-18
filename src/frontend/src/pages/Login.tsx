import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AUTH_CHANGED_EVENT } from "@/hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import { Lock, Mail } from "lucide-react";
import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

interface AuthResponse {
  success?: boolean;
  userId?: string;
  token?: string;
  email?: string;
  error?: string;
  message?: string;
}

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveSession = (data: AuthResponse) => {
    if (!data.token || !data.userId) {
      throw new Error("Login response was missing account details");
    }

    localStorage.setItem("auth_token", data.token);
    localStorage.setItem("user_id", String(data.userId));
    localStorage.setItem("user_email", data.email ?? email);
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
    void navigate({ to: "/" });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await response.json()) as AuthResponse;

      if (!response.ok) {
        setError(data.error || data.message || "Login failed");
        return;
      }

      saveSession(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };
  const handleSignup = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Frontend validation
    if (!email || !password) {
      setError("Please fill in email and password");
      setIsLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setIsLoading(false);
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must include uppercase letters");
      setIsLoading(false);
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must include numbers");
      setIsLoading(false);
      return;
    }

    try {
      console.log("Attempting to register:", email);
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await response.json()) as AuthResponse;
      console.log("Register response:", data);

      if (!response.ok) {
        setError(data.error || data.message || "Signup failed");
        return;
      }

      setError(null);
      setEmail("");
      setPassword("");
      alert(`✅ Account created! Check your email at ${data.email} for verification link.`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Network error";
      setError(errorMsg);
      console.error("Signup error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-lg">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Simran's Vastra</h1>
          <p className="text-muted-foreground text-sm mt-2">Secure customer account</p>
        </div>

        {error && (
          <div className="bg-destructive/10 border border-destructive text-destructive rounded-lg p-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 mb-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold">Email Address</Label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-semibold">Password</Label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-semibold h-10"
            disabled={isLoading || !email || !password}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="px-2 bg-card text-muted-foreground">New here?</span>
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center mb-3">
          Use Create Account once for a new email, then sign in anytime.
        </p>

        <Button
          onClick={handleSignup}
          variant="outline"
          className="w-full border-primary text-primary hover:bg-primary/5 font-semibold h-10"
          disabled={isLoading || !email || !password}
        >
          {isLoading ? "Creating account..." : "Create Account"}
        </Button>
      </div>
    </div>
  );
}
