import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Book } from "./types/Book";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import EditBookForm from "./components/EditBookForm";

interface FloatingBook {
  id: number;
}

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [floatingBooks, setFloatingBooks] = useState<FloatingBook[]>([]);

  const handleAddBook = (newBook: Omit<Book, "id">) => {
    const newId =
      books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;
    const bookToAdd: Book = { id: newId, ...newBook };

    setBooks((prev) => [...prev, bookToAdd]);

    setFloatingBooks((prev) => {
      const updated = [...prev, { id: bookToAdd.id }];
      return updated.length > 10 ? updated.slice(-10) : updated;
    });
  };

  const handleEditClick = (book: Book) => setEditingBook(book);

  const handleDeleteBook = (id: number) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
    setFloatingBooks((prev) => prev.filter((fb) => fb.id !== id));
  };

  const handleCancelEdit = () => setEditingBook(null);

  const handleUpdateBook = (updatedBook: Book) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === updatedBook.id ? updatedBook : b))
    );
    setEditingBook(null);
  };

  return (
    <main className="bg-cover bg-stone-300 bg-center min-h-screen text-gray-700 flex items-center justify-center p-4 relative">
      <div className="w-full max-w-3xl bg-indigo-50 p-8 rounded-lg shadow-lg relative z-10 overflow-visible">
        <div className="relative mb-6 h-20">
          <div className="flex flex-row gap-0 absolute top-0 left-0">
            <img
              src="/books.png"
              alt="Placeholder Book"
              className="w-10 h-16 drop-shadow-md"
            />
            {floatingBooks.map(({ id }, index) => (
              <motion.img
                key={id}
                src="/bluebook.png"
                alt="Book Added"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                  delay: index * 0.05,
                }}
                className="w-10 h-16 drop-shadow-md"
              />
            ))}
          </div>

          <div
            className="absolute bottom-0 left-0 w-full h-5 rounded shadow-md"
            style={{
              background:
                "linear-gradient(to right, #4b2e1e 0%, #603c28 50%, #4b2e1e 100%)",
              boxShadow: "0 2px 5px rgba(0,0,0,0.6)",
              borderTop: "6px solid #7a5038",
              backgroundSize: "10px 6px",
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(0,0,0,0.08), rgba(0,0,0,0.08) 1px, transparent 1px, transparent 3px)",
            }}
          ></div>
        </div>

        <h1 className="text-4xl font-bold mb-8 text-center">Book Tracker</h1>

        {editingBook ? (
          <EditBookForm
            book={editingBook}
            onUpdateBook={handleUpdateBook}
            onCancel={handleCancelEdit}
          />
        ) : (
          <BookForm onAddBook={handleAddBook} />
        )}

        <BookList
          books={books}
          onEditClick={handleEditClick}
          onDeleteClick={handleDeleteBook}
        />
      </div>
    </main>
  );
};

export default App;
