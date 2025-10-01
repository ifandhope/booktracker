import React, { useState } from "react";
import type { Book } from "../types/Book";

interface BookFormProps {
  onAddBook: (book: Omit<Book, "id">) => void;
}

// Reuse Book, only change `year` to string for the form
type BookFormState = Omit<Book, "id" | "year"> & { year: string };

const BookForm: React.FC<BookFormProps> = ({ onAddBook }) => {
  const [newBook, setNewBook] = useState<BookFormState>({
    title: "",
    author: "",
    year: "",
    comment: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewBook({
      ...newBook,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newBook.title.trim() || !newBook.author.trim()) {
      alert("Please fill in the title and author.");
      return;
    }

    if (!newBook.year.trim() || isNaN(Number(newBook.year))) {
      alert("Please enter a valid year.");
      return;
    }

    onAddBook({
      ...newBook,
      year: Number(newBook.year),
    });

    setNewBook({
      title: "",
      author: "",
      year: "",
      comment: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow mb-6 flex flex-col gap-4"
    >
      <div className="flex flex-wrap gap-4 items-center">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newBook.title}
          onChange={handleChange}
          className="flex-grow min-w-[150px] p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-400"
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={newBook.author}
          onChange={handleChange}
          className="flex-grow min-w-[150px] p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-400"
        />
        <input
          type="number"
          name="year"
          placeholder="Year"
          value={newBook.year}
          onChange={handleChange}
          className="w-20 p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-400"
        />
      </div>

      <textarea
        name="comment"
        placeholder="Add a comment"
        value={newBook.comment}
        onChange={handleChange}
        rows={3}
        className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-400 resize-none"
      />

      <button
        type="submit"
        className="w-full bg-indigo-400 text-white px-6 py-2 rounded hover:bg-indigo-600 transition cursor-pointer"
      >
        Add Book
      </button>
    </form>
  );
};

export default BookForm;
