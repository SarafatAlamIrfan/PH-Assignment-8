import AllBooks from "@/components/AllBooks";
import { getAllBooks } from "@/lib/books";

export const metadata = {
  title: "All Books - BookHaven",
};

export default async function BooksPage({ searchParams }) {
  const { category } = await searchParams;
  const books = getAllBooks();

  return <AllBooks books={books} startCategory={category} />;
}
