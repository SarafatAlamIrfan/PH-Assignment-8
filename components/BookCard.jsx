import Link from "next/link";

const BookCard = ({ book, buttonText = "Details" }) => {
  const { id, title, author, category, image_url } = book;

  return (
    <div className="bg-white rounded-2xl border border-mango/20 p-4 flex flex-col gap-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
      <div className="bg-cream rounded-xl p-4 flex justify-center">
        <img src={image_url} alt={title} className="h-56 w-40 object-cover rounded-md shadow-md bg-mango/10" />
      </div>

      <div className="flex-1 flex flex-col gap-1">
        <span className="w-fit text-xs font-medium text-leaf bg-leaf/10 rounded-full px-3 py-1">{category}</span>
        <h3 className="font-heading text-xl font-bold text-ink leading-snug mt-1">{title}</h3>
        <p className="text-sm text-muted">by {author}</p>
      </div>

      <Link href={`/books/${id}`} className="btn bg-ink hover:bg-ink/90 text-white border-none rounded-full w-full">
        {buttonText}
      </Link>
    </div>
  );
};

export default BookCard;
