"use client";

import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 pl-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20";
const labelClass = "text-sm font-semibold text-foreground";

const RegisterPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [registering, setRegistering] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const user = Object.fromEntries(formData.entries()) as {
      name: string;
      email: string;
      password: string;
      image: string;
    };

    if (
      user.password.length < 6 ||
      !/[A-Z]/.test(user.password) ||
      !/[a-z]/.test(user.password)
    ) {
      setPasswordError(
        "Use at least 6 characters, including an uppercase and a lowercase letter.",
      );
      toast.add({
        type: "error",
        title: "Password does not meet the requirements",
        description:
          "Use at least 6 characters, including an uppercase and a lowercase letter.",
      });
      return;
    }

    setPasswordError("");
    setRegistering(true);
    try {
      const { data, error } = await authClient.signUp.email({
        name: user.name,
        email: user.email,
        password: user.password,
        image: user.image || undefined,
      });

      if (error) throw new Error(error.message || "Please try again.");
      if (!data) throw new Error("The account could not be created.");

      toast.add({
        type: "success",
        title: "Account created!",
        description: "Sign in to start using StudioSpace.",
      });
      router.push("/sign-in");
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not create account",
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setRegistering(false);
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
          Creator Register
        </h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Create your account to publish studios and manage your listings
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleRegister}>
          <div>
            <label htmlFor="register-name" className={labelClass}>
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
              <input
                id="register-name"
                name="name"
                type="text"
                required
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-email" className={labelClass}>
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
              <input
                id="register-email"
                name="email"
                type="email"
                required
                placeholder="creator@studiospace.io"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-image" className={labelClass}>
              Profile Photo URL{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <input
              id="register-image"
              name="image"
              type="url"
              placeholder="https://example.com/photo.jpg"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="register-password" className={labelClass}>
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
              <input
                id="register-password"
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
            <p className="mt-1.5 text-xs text-muted-foreground">
              At least 6 characters, with uppercase and lowercase letters.
            </p>
            {passwordError && (
              <p
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {passwordError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={registering}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#7c3aed] text-sm font-bold text-white shadow-md transition-colors hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {registering ? "Creating account..." : "Create Account"}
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
          Sign up with Google
        </button>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have a creator account?{" "}
          <Link
            href="/sign-in"
            className="font-bold text-[#7c3aed] underline transition-colors hover:text-[#6d28d9] dark:text-[#a78bfa]"
          >
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
