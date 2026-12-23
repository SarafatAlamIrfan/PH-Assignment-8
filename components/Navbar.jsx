"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { PiBooksDuotone } from "react-icons/pi";
import { signOut, useSession } from "@/lib/auth-client";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "All Books", path: "/books" },
    { name: "My Profile", path: "/profile" },
  ];

  const links = navLinks.map((link) => (
    <li key={link.path}>
      <Link
        href={link.path}
        className={
          pathname === link.path
            ? "text-mango-dark font-semibold"
            : "text-ink font-medium hover:text-mango-dark"
        }
      >
        {link.name}
      </Link>
    </li>
  ));

  return (
    <nav className="bg-cream/80 backdrop-blur border-b border-mango/20 sticky top-0 z-50">
      <div className="navbar max-w-7xl mx-auto px-4">
        {/* left: logo */}
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm px-1 mr-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu dropdown-content bg-white rounded-box z-10 mt-3 w-52 p-2 shadow">
              {links}
            </ul>
          </div>
          <Link href="/" className="flex items-center gap-2">
            <PiBooksDuotone className="text-3xl text-mango-dark" />
            <span className="font-heading text-2xl font-bold text-ink">
              Book<span className="text-mango-dark">Haven</span>
            </span>
          </Link>
        </div>

        {/* center: links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 text-base">{links}</ul>
        </div>

        {/* right: login or user name + logout */}
        <div className="navbar-end gap-3">
          {isPending ? (
            <span className="loading loading-spinner text-mango-dark"></span>
          ) : user ? (
            <>
              <div className="flex items-center gap-2">
                {user.image ? (
                  <img src={user.image} alt={user.name} className="w-9 h-9 rounded-full object-cover border-2 border-mango" />
                ) : (
                  <span className="w-9 h-9 rounded-full bg-mango text-ink font-bold flex items-center justify-center">
                    {user.name?.charAt(0)}
                  </span>
                )}
                <span className="hidden sm:block font-medium text-ink max-w-32 truncate">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-sm md:btn-md bg-ink hover:bg-ink/90 text-white border-none rounded-full px-5">
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="btn bg-ink hover:bg-ink/90 text-white border-none rounded-full px-6">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
