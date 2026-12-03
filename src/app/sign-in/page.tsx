"use client";

import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 pl-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20";
const labelClass = "text-sm font-semibold text-foreground";

const SignInPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const user = Object.fromEntries(formData.entries()) as {
      email: string;
      password: string;
    };
    try {
      const { data, error } = await authClient.signIn.email({
        ...user,
      });
      if (error)
        throw new Error(error.message || "Check your email and password.");
      if (!data) throw new Error("Sign-in could not be completed.");

      try {
        localStorage.setItem("user", user.email.split("@")[0]);
      } catch {
        // ignore storage errors
      }
      const next = new URLSearchParams(window.location.search).get("next");
      window.location.href =
        next?.startsWith("/") && !next.startsWith("//") ? next : "/";
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not sign in",
        description:
          error instanceof Error
            ? error.message
            : "Check your email and password.",
      });
    }
  };
  const handleGoogleSignIn = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
      });
    } catch {
      toast.add({
        type: "error",
        title: "Google sign-in failed",
        description: "Please try again.",
      });
    }
  };
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#f9fafb] px-4 py-12 dark:bg-[#101012]">
      <div className="w-full max-w-md rounded-3xl border border-border bg-white p-8 shadow-sm dark:bg-card">
        {/* Logo */}
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#7c3aed]/10">
          <Sparkles className="size-6 text-[#7c3aed]" />
        </div>

        <h1 className="mt-5 text-center text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Creator Login
        </h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Access your studio listings, reservations, and creator settings
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSignIn}>
          <div>
            <label htmlFor="signin-email" className={labelClass}>
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
              <input
                id="signin-email"
                name="email"
                type="email"
                required
                placeholder="creator@studiospace.io"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="signin-password" className={labelClass}>
                Password
              </label>
              <button
                type="button"
                className="text-sm font-semibold text-[#7c3aed] transition-colors hover:text-[#6d28d9] dark:text-[#a78bfa]"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
              <input
                id="signin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((value) => !value)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#7c3aed] text-sm font-bold text-white shadow-md transition-colors hover:bg-[#6d28d9]"
          >
            Sign In
            <ArrowRight className="size-4" />
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            Or continue with
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <button
          onClick={handleGoogleSignIn}
          type="button"
          className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-background text-sm font-bold text-foreground transition-colors hover:bg-[#f9fafb] dark:hover:bg-[#101012]"
        >
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.81z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.09A12 12 0 0 0 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29V6.62H1.28A12 12 0 0 0 0 12c0 1.93.46 3.75 1.28 5.38l4.01-3.09z"
            />
            <path
              fill="#EA4335"
              d="M12 4.77c1.77 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0 7.7 0 3.99 2.47 1.28 6.62l4.01 3.09C6.23 6.88 8.88 4.77 12 4.77z"
            />
          </svg>
          Sign in with Google
        </button>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have a creator account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#7c3aed] underline transition-colors hover:text-[#6d28d9] dark:text-[#a78bfa]"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
