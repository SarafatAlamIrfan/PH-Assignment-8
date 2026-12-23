import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "My Profile - BookHaven",
};

export default async function ProfilePage() {
  // private route: only logged in users
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const user = session.user;
  const joined = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="bg-cream min-h-[calc(100vh-64px)] px-4 py-16">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="h-32 bg-ink"></div>

        <div className="px-6 md:px-10 pb-10 -mt-16 flex flex-col items-center text-center gap-4">
          {user.image ? (
            <img src={user.image} alt={user.name} className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg" />
          ) : (
            <span className="w-32 h-32 rounded-full bg-mango text-ink text-5xl font-bold border-4 border-white shadow-lg flex items-center justify-center">
              {user.name?.charAt(0)}
            </span>
          )}

          <div>
            <h1 className="font-heading text-3xl font-bold text-ink">{user.name}</h1>
            <p className="text-muted">{user.email}</p>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mt-4">
            <div className="bg-cream rounded-2xl p-4">
              <p className="text-sm text-muted">Full Name</p>
              <p className="font-semibold text-ink">{user.name}</p>
            </div>
            <div className="bg-cream rounded-2xl p-4">
              <p className="text-sm text-muted">Email</p>
              <p className="font-semibold text-ink break-all">{user.email}</p>
            </div>
            <div className="bg-cream rounded-2xl p-4">
              <p className="text-sm text-muted">Member Since</p>
              <p className="font-semibold text-ink">{joined}</p>
            </div>
            <div className="bg-cream rounded-2xl p-4">
              <p className="text-sm text-muted">Email Verified</p>
              <p className="font-semibold text-ink">{user.emailVerified ? "Yes" : "No"}</p>
            </div>
            <div className="bg-cream rounded-2xl p-4 sm:col-span-2">
              <p className="text-sm text-muted">Photo URL</p>
              <p className="font-semibold text-ink break-all">{user.image || "No photo added"}</p>
            </div>
          </div>

          <Link href="/profile/update" className="btn bg-mango hover:bg-mango-dark text-ink border-none rounded-full h-12 px-8 text-base mt-4">
            Update Information
          </Link>
        </div>
      </div>
    </div>
  );
}
