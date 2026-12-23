import Link from "next/link";
import BookCard from "./BookCard";
import { getAllBooks } from "@/lib/books";

const FeaturedBooks = () => {
  // top 4 books for the home page
  const books = getAllBooks().slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-mango-dark font-medium">Handpicked for you</p>
          <h2 className="font-heading text-4xl font-bold text-ink">Featured Books</h2>
        </div>
        <Link href="/books" className="text-ink font-medium underline underline-offset-4 hover:text-mango-dark">
          See all books →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} buttonText="View Details" />
        ))}
      </div>
    </section>
  );
};

export default FeaturedBooks;
