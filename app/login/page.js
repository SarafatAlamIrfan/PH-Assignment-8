"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth-client";
import GoogleLogin from "@/components/GoogleLogin";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    setErrorMessage("");
    setLoading(true);
    const { error } = await signIn.email({
      email: email,
      password: password,
    });
    setLoading(false);

    if (error) {
      setErrorMessage(error.message || "Invalid email or password");
      toast.error(error.message || "Invalid email or password");
      return;
    }

    toast.success("Login successful!");
    router.push("/");
    router.refresh();
  };

  return (
    <div className="bg-cream min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8 md:p-10 flex flex-col gap-6">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-ink">Welcome Back</h1>
          <p className="text-muted mt-2">Login to continue borrowing books</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-medium text-sm">Email</span>
            <input type="email" name="email" required placeholder="you@example.com" className="input w-full rounded-xl" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-medium text-sm">Password</span>
            <input type="password" name="password" required placeholder="Your password" className="input w-full rounded-xl" />
          </label>

          {errorMessage && <p className="text-error text-sm">{errorMessage}</p>}

          <button type="submit" disabled={loading} className="btn bg-mango hover:bg-mango-dark text-ink border-none rounded-full h-12 text-base mt-2">
            {loading ? <span className="loading loading-spinner"></span> : "Login"}
          </button>
        </form>

        <div className="divider text-muted text-sm my-0">OR</div>
        <GoogleLogin />

        <p className="text-center text-sm text-muted">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-mango-dark font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
