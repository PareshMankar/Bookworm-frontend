import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, User } from "lucide-react";

/**
 * Navbar Component
 * @param {number} cartCount - Number of items in cart
 * @param {boolean} isLoggedIn - User login status
 * @param {function} setIsLoggedIn - Setter for login state
 * @param {object} user - Logged-in user object
 */
const Navbar = ({
  cartCount = 0,
  isLoggedIn = false,
  setIsLoggedIn = () => { },
  user = null,
}) => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const authType = sessionStorage.getItem("authType");

  // ✅ Final display name logic
  const displayName =
    authType === "NORMAL" && user?.user_name ? user.user_name : "User";

  const handleLogout = () => {
    sessionStorage.clear();
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <header className="max-w-7xl mx-auto mb-12 flex justify-between items-center bg-white/80 p-4 px-8 rounded-2xl backdrop-blur-2xl border border-white/60 shadow-lg relative z-50">

      {/* Brand Logo */}
      <div
        onClick={() => navigate("/")}
        className="text-2xl sm:text-3xl font-serif font-black tracking-tight cursor-pointer hover:text-[#C5A059] transition-colors"
      >
        BOOKWORM<span className="text-[#C5A059]">.</span>
      </div>

      {/* Navigation Links */}
      <nav className="hidden md:flex gap-12 items-center">
        <button
          onClick={() => navigate("/library", { state: { reset: Date.now() } })}
          className="text-xs uppercase font-bold tracking-widest text-slate-600 hover:text-[#C5A059] transition-colors"
        >
          Library
        </button>


        <button
          onClick={() => navigate("/products", { state: { reset: Date.now() } })}
          className="text-xs uppercase font-bold tracking-widest text-slate-600 hover:text-[#C5A059] transition-colors"
        >
          Products
        </button>

        <button
          onClick={() => navigate("/shelf")}
          className="text-xs uppercase font-bold tracking-widest text-slate-600 hover:text-[#C5A059] transition-colors"
        >
          My Shelf
        </button>

        {/* MY LIBRARY */}
        <button
          onClick={() => navigate("/my-library")}
          className="text-xs uppercase font-bold tracking-widest text-slate-600 hover:text-[#C5A059] transition-colors"
        >
    My Library
  </button>
      </nav>

      {/* Auth Section */}
      <div className="hidden md:flex items-center gap-4">
        {!isLoggedIn ? (
          <button
            onClick={() => navigate("/login")}
            className="text-xs uppercase font-bold tracking-widest text-slate-600 hover:text-[#C5A059]"
          >
            Login
          </button>
        ) : (
          <>
            <span className="text-xs font-bold text-slate-500">
              Hi, {displayName}
            </span>
            <button
              onClick={handleLogout}
              className="text-xs uppercase font-bold text-red-500 hover:text-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Cart Icon */}
        <div
          onClick={() => navigate("/cart")}
          className="relative w-12 h-12 bg-white shadow-sm rounded-xl flex items-center justify-center cursor-pointer border border-slate-100 hover:shadow-md transition-all"
        >
          <ShoppingBag size={20} className="text-slate-700" />

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#C5A059] text-white w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center animate-bounce">
              {cartCount}
            </span>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-12 h-12 bg-[#F8F9FA] rounded-full flex items-center justify-center cursor-pointer border border-slate-200 hover:bg-slate-100 transition-colors"
          >
            <User size={20} className="text-slate-700" />
          </div>

          {isDropdownOpen && (
            <div className="absolute right-0 top-14 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={() => {
                  navigate("/orders");
                  setIsDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-3 text-sm font-serif font-bold text-slate-600 hover:bg-[#F8F9FA] hover:text-[#C5A059] transition-colors"
              >
                My Orders
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
