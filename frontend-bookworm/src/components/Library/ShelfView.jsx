import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Library } from "lucide-react";
import { BackButton } from "../UI/Shared";
import { FALLBACK_IMAGE } from "../../data/libraryData";

export const ShelfView = ({ shelf }) => {
  const navigate = useNavigate();
  const handleImgError = (e) => {
    e.target.src = FALLBACK_IMAGE;
  };

  const [pdfUrl, setPdfUrl] = useState(null);
  const [activeBook, setActiveBook] = useState(null);

  const openPdf = async (productId, bookName) => {
    if (!productId) {
      console.error("openPdf called with invalid productId");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:8080/api/books/${productId}/read`,
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        },
      );

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      setPdfUrl(url);
      setActiveBook(bookName);
    } catch (err) {
      console.error("Failed to open PDF", err);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-6xl mx-auto px-4 pb-20">
      <BackButton onClick={() => navigate("/")} label="Back to Hub" />

      <header className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2 italic">
          Private Stacks
        </h1>
        <p className="text-base text-slate-400 italic border-l-4 border-[#C5A059] pl-4">
          A curated reflection of your soul through stories.
        </p>
      </header>

      {/* pdf viewer */}

      {pdfUrl && (
        <div className="fixed inset-0 bg-black/70 z-50 flex flex-col">
          <div className="flex items-center justify-between bg-slate-900 text-white px-6 py-3">
            <h2 className="font-serif text-lg truncate">{activeBook}</h2>
            <button
              onClick={() => {
                window.URL.revokeObjectURL(pdfUrl);
                setPdfUrl(null);
                setActiveBook(null);
              }}
              className="text-sm font-bold uppercase hover:text-red-400"
            >
              Close
            </button>
          </div>

          <iframe src={pdfUrl} title="PDF Reader" className="flex-1 w-full" />
        </div>
      )}

      {shelf.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {shelf.map((book, index) => {
            console.log("SHELF ITEM 👉", book);

            const productId =
              book?.product?.productId ??
              book?.productId ??
              book?.bookId ??
              book?.id ??
              null;

            return (
              <div
                key={`${productId ?? index}`}
                className="group flex flex-col perspective-container"
              >
                <div className="book-3d-card relative aspect-[2/3] mb-4 transition-all duration-700 transform group-hover:rotate-y-[-10deg]">
                  <div className="absolute inset-0 bg-white rounded-xl shadow-md overflow-hidden z-10 border border-slate-100">
                    <img
                      src={book.image}
                      alt={book.name}
                      className="w-full h-full object-cover"
                      onError={handleImgError}
                    />

                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                      <button
                        onClick={() => openPdf(productId, book.name)}
                        className="bg-white text-slate-900 w-full py-2 rounded-lg font-serif text-sm font-bold shadow-lg active:scale-95"
                      >
                        Read Now
                      </button>
                    </div>
                  </div>

                  <div
                    className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-[9px] font-black uppercase z-20 backdrop-blur-md ${
                      book.purchaseType === "buy"
                        ? "bg-amber-100/90 text-amber-700"
                        : "bg-indigo-100/90 text-indigo-700"
                    }`}
                  >
                    {book.purchaseType === "buy" ? "Eternal" : "Borrowed"}
                  </div>
                </div>

                <h3 className="font-serif text-lg font-bold text-slate-900 leading-tight mb-1 line-clamp-2">
                  {book.name || book.product?.productName}
                </h3>
                
                {book.productExpiryDate && (
                 <div className="text-xs text-indigo-600 font-semibold">
                    ⏳ Expires:
                    {new Date(book.productExpiryDate).toLocaleDateString()}
                 </div>
                )}
                {/* {book.purchaseType === "rent" && (
                  <div className="flex items-center gap-1.5 text-[10px] text-indigo-500 font-bold uppercase tracking-tight">
                    <Clock size={12} /> 14 Days Left
                  </div>
                )} */}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-24 bg-white/40 rounded-3xl border-2 border-dashed border-slate-100">
          <Library size={48} className="mx-auto text-slate-200 mb-4" />
          <p className="text-lg text-slate-400 font-serif italic mb-6">
            Your sanctuary is silent.
          </p>
          <button
            onClick={() => navigate("/library")}
            className="bg-slate-900 text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black transition-all"
          >
            Build Collection
          </button>
        </div>
      )}
    </div>
  );
};