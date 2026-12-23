"use client";

import { useState } from "react";
import { PiMagnifyingGlass } from "react-icons/pi";
import BookCard from "./BookCard";

const AllBooks = ({ books, startCategory }) => {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState(startCategory || "All");

  const categories = ["All", "Story", "Tech", "Science"];

  // filter by category and search text
  const filteredBooks = books.filter((book) => {
    const matchCategory = category === "All" || book.category === category;
    const matchSearch = book.title.toLowerCase().includes(searchText.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col gap-10">
      {/* title and search bar */}
      <div className="text-center flex flex-col gap-6">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-ink">All Books</h1>
        <label className="relative w-full max-w-2xl mx-auto">
          <PiMagnifyingGlass className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-muted" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search books by title..."
            className="w-full h-16 rounded-full border-2 border-mango/40 focus:border-mango outline-none bg-white pl-14 pr-6 text-lg shadow-sm"
          />
        </label>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* category sidebar */}
        <aside className="lg:w-60 shrink-0">
          <div className="bg-cream rounded-2xl p-5 lg:sticky lg:top-24">
            <h3 className="font-heading text-xl font-bold text-ink mb-4">Categories</h3>
            <ul className="flex lg:flex-col gap-2 overflow-x-auto">
              {categories.map((item) => (
                <li key={item}>
                  <button
                    onClick={() => setCategory(item)}
                    className={`w-full text-left px-4 py-2 rounded-xl font-medium whitespace-nowrap cursor-pointer ${
                      category === item ? "bg-ink text-white" : "bg-white text-ink hover:bg-mango/20"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* book cards */}
        <div className="flex-1">
          <p className="text-muted mb-4">Showing {filteredBooks.length} books</p>

          {filteredBooks.length === 0 ? (
            <p className="text-center text-muted text-lg py-20">No books found. Try another title.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllBooks;
