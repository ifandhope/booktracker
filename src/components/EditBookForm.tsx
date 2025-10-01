import React, { useState } from "react";
import type { Book } from "../types/Book";

interface EditBookFormProps {
  book: Book;
  onUpdateBook: (updatedBook: Book) => void;
  onCancel: () => void;
}

const EditBookForm: React.FC<EditBookFormProps> = ({
  book,
  onUpdateBook,
  onCancel,
}) => {
  const [editedBook, setEditedBook] = useState<Book>({ ...book });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditedBook({
      ...editedBook,
      [name]: name === "year" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editedBook.title.trim() || !editedBook.author.trim()) {
      alert("Please fill in the title and author.");
      return;
    }
    onUpdateBook(editedBook);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow mb-6 max-w-md mx-auto"
    >
      <input
        type="text"
        name="title"
        value={editedBook.title}
        onChange={handleChange}
        className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
        placeholder="Title"
      />
      <input
        type="text"
        name="author"
        value={editedBook.author}
        onChange={handleChange}
        className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
        placeholder="Author"
      />
      <input
        type="number"
        name="year"
        value={editedBook.year}
        onChange={handleChange}
        className="block w-32 p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
        placeholder="Year"
      />
      <textarea
        name="comment"
        value={editedBook.comment}
        onChange={handleChange}
        placeholder="Comment"
        className="block w-full p-3 mb-6 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-1 focus:ring-indigo-300"
        rows={4}
      />
      <div className="flex justify-between gap-4">
        <button
          type="submit"
          className="flex-grow bg-indigo-400 text-white py-3 rounded-md hover:bg-indigo-500 transition"
        >
          Update Book
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-grow bg-gray-300 text-gray-700 py-3 rounded-md hover:bg-gray-400 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditBookForm;
