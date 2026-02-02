import React from "react";
import { FALLBACK_IMAGE } from "../../data/libraryData";

export const LibraryBookCard = ({ book, onOpen, isSelected, isDisabled }) => {
  const imageUrl = book?.productImage
    ? `${import.meta.env.VITE_PUBLIC_URL || ""}${book.productImage}`
    : FALLBACK_IMAGE;

  return (
    <div
      onClick={!isDisabled ? onOpen : undefined}
      className={`
        group p-3 rounded-2xl transition cursor-pointer
        ${isDisabled ? "opacity-40 cursor-not-allowed" : "hover:bg-slate-50"}
        ${isSelected ? "ring-2 ring-indigo-600" : ""}
      `}
    >
      {/* Image */}
      <div className="relative w-full aspect-[2/3] overflow-hidden rounded-2xl shadow-md bg-white mb-4">
        <img
          src={imageUrl}
          alt={book.productName}
          onError={(e) => (e.target.src = FALLBACK_IMAGE)}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {book.rentable && (
          <span className="absolute top-3 right-3 bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
            RENT
          </span>
        )}
      </div>

      {/* Book Name */}
      <h3 className="font-serif text-base font-bold leading-snug line-clamp-2 px-1 group-hover:text-indigo-600 transition">
        {book.productName}
      </h3>

      {/* Author */}
      <p className="text-slate-500 italic text-sm font-serif mt-1 px-1">
        {book.author?.name}
      </p>
    </div>
  );
};
