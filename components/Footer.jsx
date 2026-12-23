import Link from "next/link";
import { PiBooksDuotone } from "react-icons/pi";
import { FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { MdOutlineEmail, MdOutlinePhone, MdOutlineLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-ink text-white/80">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* about */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <PiBooksDuotone className="text-3xl text-mango" />
            <span className="font-heading text-2xl font-bold text-white">
              Book<span className="text-mango">Haven</span>
            </span>
          </Link>
          <p className="text-sm leading-6">
            Your digital library. Explore stories, tech guides and science books, and borrow them anytime from anywhere.
          </p>
        </div>

        {/* quick links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-heading text-lg text-white">Quick Links</h4>
          <Link href="/" className="hover:text-mango">Home</Link>
          <Link href="/books" className="hover:text-mango">All Books</Link>
          <Link href="/profile" className="hover:text-mango">My Profile</Link>
        </div>

        {/* contact us */}
        <div className="flex flex-col gap-3">
          <h4 className="font-heading text-lg text-white">Contact Us</h4>
          <p className="flex items-center gap-2">
            <MdOutlineEmail className="text-mango text-lg" /> support@bookhaven.com
          </p>
          <p className="flex items-center gap-2">
            <MdOutlinePhone className="text-mango text-lg" /> +880 1712-345678
          </p>
          <p className="flex items-center gap-2">
            <MdOutlineLocationOn className="text-mango text-lg" /> Dhanmondi, Dhaka, Bangladesh
          </p>
        </div>

        {/* social links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-heading text-lg text-white">Follow Us</h4>
          <p className="text-sm">Get new arrivals and reading tips every week.</p>
          <div className="flex gap-3">
            <a href="https://www.facebook.com" target="_blank" className="w-10 h-10 rounded-full bg-white/10 hover:bg-mango hover:text-ink flex items-center justify-center">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com" target="_blank" className="w-10 h-10 rounded-full bg-white/10 hover:bg-mango hover:text-ink flex items-center justify-center">
              <FaInstagram />
            </a>
            <a href="https://x.com" target="_blank" className="w-10 h-10 rounded-full bg-white/10 hover:bg-mango hover:text-ink flex items-center justify-center">
              <FaXTwitter />
            </a>
            <a href="https://www.linkedin.com" target="_blank" className="w-10 h-10 rounded-full bg-white/10 hover:bg-mango hover:text-ink flex items-center justify-center">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm">
        © 2026 BookHaven. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
