import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import UpdateForm from "@/components/UpdateForm";

export const metadata = {
  title: "Update Profile - BookHaven",
};

export default async function UpdateProfilePage() {
  // private route: only logged in users
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="bg-cream min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8 md:p-10 flex flex-col gap-6">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-ink">Update Profile</h1>
          <p className="text-muted mt-2">Change your name and profile picture</p>
        </div>
        <UpdateForm user={session.user} />
        <Link href="/profile" className="text-center text-sm text-muted hover:text-mango-dark">
          ← Back to profile
        </Link>
      </div>
    </div>
  );
}
