import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { LibraryBookCard } from "../Library/LibraryBookCard";
import { useNavigate } from "react-router-dom";

export const LibraryView = () => {
  const { packageId } = useParams();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [bookLimit, setBookLimit] = useState(0);

  const [selectedBooks, setSelectedBooks] = useState([]);

  const handleBookSelect = (book) => {
    const alreadySelected = selectedBooks.find(
      (b) => b.productId === book.productId,
    );

    if (alreadySelected) {
      // remove if already selected
      setSelectedBooks((prev) =>
        prev.filter((b) => b.productId !== book.productId),
      );
      return;
    }

    if (selectedBooks.length >= bookLimit) {
      alert("Book limit reached for this package");
      return;
    }

    setSelectedBooks((prev) => [...prev, book]);
  };


  const handlePurchase = () => {
  navigate("/confirm-buy", {
    state: {
      packageId,
      selectedBooks
    }
  });
};


  useEffect(() => {
    if (!packageId) return;

    fetch(`http://localhost:8080/api/library-packages/${packageId}`)
      .then((res) => res.json())
      .then((data) => {
        setBookLimit(data.bookLimit);
      })
      .catch((err) => {
        console.error("Failed to load package", err);
      });
  }, [packageId]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/products/library`)
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [packageId]);

  if (loading) {
    return (
      <p className="text-center mt-20 text-slate-500">
        Loading your library...
      </p>
    );
  }
  // console.log("packageId:", packageId);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-12">
      {books.map((book) => (
        <LibraryBookCard
          key={book.productId}
          book={book}
          onOpen={() => handleBookSelect(book)}
          isSelected={selectedBooks.some((b) => b.productId === book.productId)}
          isDisabled={
            selectedBooks.length >= bookLimit &&
            !selectedBooks.some((b) => b.productId === book.productId)
          }
        />
      ))}

      {selectedBooks.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg px-8 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Count */}
            <p className="font-serif text-lg">
              Selected Books:{" "}
              <span className="font-bold">
                {selectedBooks.length} / {bookLimit}
              </span>
            </p>

            {/* Actions */}
            <div className="flex gap-4 items-center">
              <button
                onClick={() => setSelectedBooks([])}
                className="px-4 py-2 rounded-full border text-slate-700 hover:bg-slate-100"
              >
                Remove All
              </button>

              <button
                onClick={handlePurchase}
                className="px-6 py-3 rounded-full bg-indigo-600 text-white font-bold"
              >
                Purchase Package
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
