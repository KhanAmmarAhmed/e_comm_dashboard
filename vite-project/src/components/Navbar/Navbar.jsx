import { FaHeart } from "react-icons/fa";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
      <nav className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-[14vh]">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <a href="#" className="text-2xl md:text-3xl font-bold">
            Gr<span className="text-orange-500 uppercase">o</span>cify
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-x-6 lg:gap-x-8">
            <li>
              <a className="font-semibold tracking-wider text-orange-500">
                Home
              </a>
            </li>
            <li>
              <a className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition">
                About us
              </a>
            </li>
            <li>
              <a className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition">
                Process
              </a>
            </li>
            <li>
              <a className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition">
                Contact
              </a>
            </li>
          </ul>

          {/* Desktop Icons and Search */}
          <div className="hidden md:flex items-center gap-x-4 lg:gap-x-5">
            <div className="flex border-blue-500 border-2 p-1 rounded-full items-center min-w-[180px] lg:min-w-[220px]">
              <input
                type="text"
                id="text"
                placeholder="Search..."
                autoComplete="off"
                className="flex-1 h-8 lg:h-[5vh] px-3 focus:outline-none font-semibold text-sm lg:text-base w-full"
              />
              <a href="#" className="text-xl lg:text-2xl pr-1">
                <IoSearch />
              </a>
            </div>
            <a href="#" className="text-zinc-800 text-xl lg:text-2xl">
              <FaHeart />
            </a>
            <a href="#" className="text-zinc-800 text-xl lg:text-2xl">
              <HiShoppingBag />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-x-4">
            <a href="#" className="text-zinc-800 text-xl">
              <HiShoppingBag />
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-zinc-800 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4">
            <div className="flex flex-col space-y-4">
              <div className="flex border-blue-500 border-2 p-1 rounded-full items-center mb-4">
                <input
                  type="text"
                  placeholder="Search..."
                  autoComplete="off"
                  className="flex-1 h-10 px-3 focus:outline-none font-semibold w-full"
                />
                <a href="#" className="text-xl pr-1">
                  <IoSearch />
                </a>
              </div>

              <ul className="space-y-3">
                <li>
                  <a className="font-semibold tracking-wider text-orange-500 block py-2">
                    Home
                  </a>
                </li>
                <li>
                  <a className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition block py-2">
                    About us
                  </a>
                </li>
                <li>
                  <a className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition block py-2">
                    Process
                  </a>
                </li>
                <li>
                  <a className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition block py-2">
                    Contact
                  </a>
                </li>
              </ul>

              <div className="flex items-center gap-x-6 pt-4 border-t border-gray-100">
                <a href="#" className="text-zinc-800 text-xl">
                  <FaHeart />
                </a>
                <span className="text-sm font-semibold text-zinc-800">
                  Wishlist
                </span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
