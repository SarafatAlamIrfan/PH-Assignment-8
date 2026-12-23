import Link from "next/link";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getBookById } from "@/lib/books";
import BorrowButton from "@/components/BorrowButton";

export default async function BookDetailsPage({ params }) {
  // private route: only logged in users
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const { id } = await params;
  const book = getBookById(id);

  if (!book) {
    notFound();
  }

  const { title, author, description, category, image_url } = book;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
      <Link href="/books" className="text-muted hover:text-mango-dark">
        ← Back to all books
      </Link>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
        {/* large cover on the left */}
        <div className="md:col-span-2 bg-cream rounded-3xl p-8 flex justify-center">
          <img src={image_url} alt={title} className="w-full max-w-xs rounded-xl shadow-2xl" />
        </div>

        {/* details on the right */}
        <div className="md:col-span-3 flex flex-col gap-5">
          <span className="w-fit text-sm font-medium text-leaf bg-leaf/10 rounded-full px-4 py-1">{category}</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-ink leading-tight">{title}</h1>
          <p className="text-lg text-muted">
            by <span className="text-ink font-semibold">{author}</span>
          </p>
          <p className="text-ink/80 leading-8">{description}</p>
          <div className="border-t border-mango/20 pt-5">
            <BorrowButton book={book} />
          </div>
        </div>
      </div>
    </div>
  );
}
