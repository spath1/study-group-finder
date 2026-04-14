"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GraduationCap, Mail, Lock } from "lucide-react";
import Link from "next/link";

export function LoginForm(props: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setError(null);
    const normalizedEmail = email.trim().toLowerCase();

    // Validate GMU email
    if (!normalizedEmail.endsWith("@gmu.edu")) {
      setError("Email must be a valid GMU email (ex: student@gmu.edu)");
      return; // stop login if invalid
    }

    setIsLoading(true);


    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      if (error) throw error;
      router.push("/sessions");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    const supabase = createClient();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail.endsWith("@gmu.edu")) {
      setError("Enter your GMU email before resetting your password.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(
      normalizedEmail,
      {
        redirectTo: `${window.location.origin}/auth/profile`,
      }
    );

    setError(
      error
        ? error.message
        : "Password reset instructions have been sent to your email."
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-primary-10"
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }} {...props}>
      <div className="w-full max-w-md">

        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Patriot Study</h1>
          <p className="text-muted-foreground">Connect, learn, and grow together</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-border">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Sign In</h2>

          <form onSubmit={handleLogin} className="space-y-5 mb-4">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                University Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@gmu.edu"
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>
            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end mb-4">
              <button
                type="button"
                onClick={handlePasswordReset}
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-xl shadow-md transition-colors ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/auth/sign-up" className="text-primary hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
