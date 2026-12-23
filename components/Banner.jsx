import Link from "next/link";

const Banner = () => {
  return (
    <section className="bg-cream">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* text */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <span className="animate__animated animate__fadeInDown w-fit mx-auto lg:mx-0 bg-mango/20 text-mango-dark font-medium text-sm rounded-full px-4 py-1.5">
            📚 Over 12 books ready to borrow
          </span>
          <h1 className="animate__animated animate__fadeInUp font-heading text-5xl md:text-7xl font-bold leading-tight text-ink">
            Find Your <br />
            <span className="text-mango-dark">Next Read</span>
          </h1>
          <p className="animate__animated animate__fadeInUp text-muted text-lg max-w-xl mx-auto lg:mx-0">
            Explore stories, tech guides and science books from our digital library. Pick a book, borrow it in one click and start reading today.
          </p>
          <div className="animate__animated animate__fadeInUp flex justify-center lg:justify-start">
            <Link href="/books" className="btn bg-mango hover:bg-mango-dark text-ink border-none rounded-full px-8 h-12 text-base">
              Browse Now
            </Link>
          </div>
        </div>

        {/* book covers */}
        <div className="animate__animated animate__zoomIn flex justify-center items-end gap-4">
          <img
            src="https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
            alt="The Alchemist"
            className="w-28 md:w-40 rounded-lg shadow-xl -rotate-6"
          />
          <img
            src="https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg"
            alt="A Brief History of Time"
            className="w-36 md:w-52 rounded-lg shadow-2xl z-10"
          />
          <img
            src="https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
            alt="Clean Code"
            className="w-28 md:w-40 rounded-lg shadow-xl rotate-6"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
