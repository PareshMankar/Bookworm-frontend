import React, { useState, useEffect } from "react";
import { BookCard } from "../Library/BookCard";
import { ProductModal } from "../Library/ProductModal";
import { useLocation } from "react-router-dom";

export const ProductView = ({ onAddToCart }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);

  const [searchText, setSearchText] = useState("");

  const location = useLocation();


  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = () => {
    setLoading(true);
    fetch("http://localhost:5187/api/products")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    if (location.state?.reset) {
      setSearchText("");       // 🔴 reset search box
      setSelectedBook(null);   // 🔴 close modal
      fetchAllProducts();       // 🔴 reload all products

      window.history.replaceState({}, document.title);

    }
  }, [location.state]);

  /* ============================
     ✅ SEARCH ONLY ON BUTTON CLICK
     ============================ */
  const handleSearch = () => {
    const query = searchText.trim();

    if (query.length === 0) {
      fetchAllProducts(); // reset to all products
      return;
    }

    setLoading(true);
    fetch(
      `http://localhost:8080/api/products/search?name=${encodeURIComponent(
        query
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };


  //     useEffect(() => {
  //     setLoading(true);

  //     fetch("http://localhost:8080/api/products")
  //       .then((res) => res.json())
  //       .then((data) => {
  //         setBooks(data);
  //         setLoading(false);
  //       })
  //       .catch(() => setLoading(false));
  //   }, []);



  // useEffect(() => {
  //   const query = searchText.trim();

  //   if (query.length === 0) {
  //     // setBooks([]);
  //     // setLoading(false);
  //     return;
  //   }

  //   setLoading(true);


  // const url = `http://localhost:8080/api/products/search?name=${encodeURIComponent(query)}`;


  //     fetch(url)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         setBooks(data);
  //         setLoading(false);
  //       })
  //       .catch((err) => {
  //         console.error("Failed to fetch products", err);
  //         setLoading(false);
  //       });
  //   }, [searchText]);

  if (loading) {
    return <p className="text-center mt-20 text-slate-500">Loading books...</p>;
  }

  return (
    <>

      <div className="animate-in fade-in duration-700 max-w-7xl mx-auto px-8">
        <div className="mb-10" >
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-2 italic">
            The Stacks
          </h1>
          <p className="text-slate-500 font-serif text-lg">
            Discover your next obsession.
          </p>
        </div>


        {/* 🔍 SEARCH BAR + BUTTON */}
        <div className="mb-8 flex gap-4">
          <input
            type="text"
            placeholder="Search by book name, author, ISBN..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full md:w-1/2 px-4 py-3 rounded-xl border border-slate-200 
                       focus:outline-none focus:ring-2 focus:ring-[#C5A059]
                       font-serif text-slate-700"
          />

          <button
            onClick={handleSearch}
            className="px-6 py-3 rounded-xl bg-black text-white font-serif
                       hover:bg-[#C5A059] transition-colors"
          >
            Search
          </button>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid 
                        grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5
                        gap-12
                        justify-items-center
                        ">
            {books.map((b) => (
              <BookCard
                key={b.productId}
                book={b}
                onAddToCart={onAddToCart}
                onOpen={() => setSelectedBook(b)}
              />
            ))}
          </div>
        </div>
      </div>

      {
        selectedBook && (
          <ProductModal
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
          />
        )
      }
    </>
  );
};


/*export const LibraryView = ({ books, onAddToCart }) => (
  <div className="animate-in fade-in duration-700">
    <div className="mb-10">
      <h1 className="text-4xl font-serif font-bold text-slate-900 mb-2 italic">The Stacks</h1>
      <p className="text-slate-500 font-serif text-lg">Discover your next obsession.</p>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
      {books.map((b) => (
        <BookCard key={b.id} book={b} onAddToCart={onAddToCart} />
      ))}
    </div>
  </div>
);*/