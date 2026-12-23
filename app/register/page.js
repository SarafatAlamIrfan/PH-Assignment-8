"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { signUp } from "@/lib/auth-client";
import GoogleLogin from "@/components/GoogleLogin";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;

    setLoading(true);
    const { error } = await signUp.email({
      name: name,
      email: email,
      image: photo,
      password: password,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Registration failed");
      return;
    }

    toast.success("Registration successful! Please login.");
    router.push("/login");
  };

  return (
    <div className="bg-cream min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8 md:p-10 flex flex-col gap-6">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-ink">Create Account</h1>
          <p className="text-muted mt-2">Join BookHaven and start borrowing books</p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-medium text-sm">Name</span>
            <input type="text" name="name" required placeholder="Your full name" className="input w-full rounded-xl" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-medium text-sm">Email</span>
            <input type="email" name="email" required placeholder="you@example.com" className="input w-full rounded-xl" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-medium text-sm">Photo URL</span>
            <input type="url" name="photo" placeholder="https://example.com/photo.jpg" className="input w-full rounded-xl" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-medium text-sm">Password</span>
            <input type="password" name="password" required placeholder="At least 8 characters" className="input w-full rounded-xl" />
          </label>

          <button type="submit" disabled={loading} className="btn bg-mango hover:bg-mango-dark text-ink border-none rounded-full h-12 text-base mt-2">
            {loading ? <span className="loading loading-spinner"></span> : "Register"}
          </button>
        </form>

        <div className="divider text-muted text-sm my-0">OR</div>
        <GoogleLogin />

        <p className="text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="text-mango-dark font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
