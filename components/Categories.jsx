import Link from "next/link";
import { PiBookOpenTextDuotone, PiCodeDuotone, PiAtomDuotone } from "react-icons/pi";
import { getAllBooks } from "@/lib/books";

const Categories = () => {
  const books = getAllBooks();

  const categories = [
    {
      name: "Story",
      text: "Novels and classics that take you to new places.",
      icon: <PiBookOpenTextDuotone />,
    },
    {
      name: "Tech",
      text: "Guides to help you write better code and build apps.",
      icon: <PiCodeDuotone />,
    },
    {
      name: "Science",
      text: "Big ideas about the universe, life and humans.",
      icon: <PiAtomDuotone />,
    },
  ];

  return (
    <section className="bg-cream">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-10">
          <p className="text-mango-dark font-medium">What do you feel like reading?</p>
          <h2 className="font-heading text-4xl font-bold text-ink">Browse by Category</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => {
            const count = books.filter((book) => book.category === category.name).length;
            return (
              <Link
                key={category.name}
                href={`/books?category=${category.name}`}
                className="bg-white rounded-2xl p-8 flex flex-col gap-3 border border-mango/20 hover:border-mango hover:shadow-lg transition"
              >
                <span className="w-14 h-14 rounded-full bg-mango/20 text-mango-dark text-3xl flex items-center justify-center">
                  {category.icon}
                </span>
                <h3 className="font-heading text-2xl font-bold text-ink">{category.name}</h3>
                <p className="text-muted">{category.text}</p>
                <p className="text-leaf font-semibold">{count} books →</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
