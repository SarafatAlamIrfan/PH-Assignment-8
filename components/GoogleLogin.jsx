"use client";

import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "@/lib/auth-client";

const GoogleLogin = () => {
  const handleGoogleLogin = async () => {
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message || "Google login failed");
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      className="btn bg-white hover:bg-cream border border-ink/20 rounded-full w-full h-12 text-base font-medium"
    >
      <FcGoogle className="text-2xl" />
      Continue with Google
    </button>
  );
};

export default GoogleLogin;
