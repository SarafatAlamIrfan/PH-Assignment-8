import books from "@/data/books.json";

// get all books
export function getAllBooks() {
  return books;
}

// get one book by id
export function getBookById(id) {
  return books.find((book) => book.id === parseInt(id));
}
