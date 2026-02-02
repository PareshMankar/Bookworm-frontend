import { useEffect, useState } from "react";
import { LibraryBookCard } from "../Library/LibraryBookCard";

export const MyLibrary = () => {
  const [books, setBooks] = useState([]);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [activeBook, setActiveBook] = useState(null);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("user"));
    const userId = user?.userId;

    if (!userId) return;

    fetch(`http://localhost:8080/api/my-library/user/${userId}`, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        const products = data.map(item => item.product);
        setBooks(products);
      })
      .catch(console.error);
  }, []);

  // ✅ SAME logic as ShelfView
  const openPdf = async (book) => {
    try {
        console.log("TOKEN USED:", sessionStorage.getItem("token"));
      const res = await fetch(
        `http://localhost:8080/api/books/${book.productId}/read`,
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      setPdfUrl(url);
      setActiveBook(book.productName);
    } catch (err) {
      console.error("Failed to open PDF", err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8">
      <h1 className="text-3xl font-serif font-bold mb-10">
        My Library
      </h1>

      {/* 📄 PDF VIEWER (same page) */}
      {pdfUrl && (
        <div className="fixed inset-0 bg-black/70 z-50 flex flex-col">
          <div className="flex items-center justify-between bg-slate-900 text-white px-6 py-3">
            <h2 className="font-serif text-lg truncate">{activeBook}</h2>
            <button
              onClick={() => {
                URL.revokeObjectURL(pdfUrl);
                setPdfUrl(null);
                setActiveBook(null);
              }}
              className="text-sm font-bold hover:text-red-400"
            >
              Close
            </button>
          </div>

          <iframe
            src={pdfUrl}
            title="PDF Reader"
            className="flex-1 w-full"
          />
        </div>
      )}

      {/* 📚 BOOK GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-12">
        {books.map(book => (
          <LibraryBookCard
            key={book.productId}
            book={book}
            onOpen={() => openPdf(book)}
          />
        ))}
      </div>
    </div>
  );
};
