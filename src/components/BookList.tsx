import React from "react";
import type { Book } from "../types/Book";

interface BookListProps {
  books: Book[];
  onEditClick: (book: Book) => void;
  onDeleteClick: (id: number) => void;
}

const BookList: React.FC<BookListProps> = ({
  books,
  onEditClick,
  onDeleteClick,
}) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">About Books</h2>
      {books.length === 0 ? (
        <p className="text-gray-600">No books yet.</p>
      ) : (
        <ul className="space-y-4">
          {books.map((book) => (
            <li
              key={book.id}
              className="p-4 border border-gray-300 rounded shadow hover:shadow-md transition"
            >
              <div>
                <strong className="text-md">{book.title}</strong> by{" "}
                <span className="italic">{book.author}</span> ({book.year})
              </div>

              {book.comment && (
                <p className="mt-2 text-gray-700 italic">💬 {book.comment}</p>
              )}

              <div className="mt-3">
                <button
                  onClick={() => onEditClick(book)}
                  className="mr-4 text-indigo-800 hover:underline cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteClick(book.id)}
                  className="text-red-700 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookList;
