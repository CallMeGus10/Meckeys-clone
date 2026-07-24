import mainlogo from "../assets/others/mainlogo.svg";
import search from "../assets/others/search.svg";
import profile from "../assets/others/profile.svg";
import cart from "../assets/others/cart.svg";
import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

import { useState } from "react";

interface NavbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

function Navbar({
  searchTerm,
  onSearchChange,
}: NavbarProps) {

  const [showSearch, setShowSearch] = useState(false);

  const { cartItems } = useCart();

  const cartCount = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);
 
  return (
    <header className="fixed w-full z-10 bg-[#222222] text-white">

      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5">

        <div className="mr-8 flex flex-col">

          <img
            src={mainlogo}
            alt="Meckeys"
            className="h-15 w-auto"
          />

        </div>

        <nav className="hidden md:flex flex-1 flex-wrap items-center gap-x-8 gap-y-2 py-3 text-sm font-semibold">

          <a href="#" className="hover:text-gray-300">
            DEALZONE
          </a>

          <a href="#" className="hover:text-gray-300">
            PRE-ORDER
          </a>

          <a href="#" className="flex items-center gap-1 hover:text-gray-300">
            KEYBOARD
          <span>⌄</span>
          </a>

          <a href="#" className="hover:text-gray-300">
            MOUSE
          </a>

          <a href="#" className="hover:text-gray-300">
            DESKMAT
          </a>

          <a href="#" className="flex items-center gap-1 hover:text-gray-300">
            ACCESSORIES
          <span>⌄</span>
          </a>

          <a href="#" className="hover:text-gray-300">
            ARTISAN KEYCAPS
          </a>

          <a href="#" className="hover:text-gray-300">
            CONTACT
          </a>
        </nav>

        <div className="flex items-center gap-5 text-lg">

          <button
            aria-label="Search"
            onClick={() => setShowSearch((current) => !current)}
          >
            <img
              src={search}
              alt="search"
              className="w-full brightness-0 invert"
            />
          </button>

          <button aria-label="Account">
            <img
              src={profile}
              alt="profile"
              className="w-full brightness-0 invert"
            />

          </button>

          <button>
            <Link
              to="/cart"
              className="relative"
              aria-label="Cart"
            >
              <img
                src={cart}
                alt="cart"
                className="w-full brightness-0 invert"
              />

              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] text-black">
                {cartCount}
              </span>
            </Link>
          </button>

        </div>

      </div>

      {showSearch && (
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={onSearchChange}
          onClose={() => setShowSearch(false)}
        />
      )}

    </header>
  );
}

export default Navbar; 