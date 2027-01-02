"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="bg-white border-b border-emerald-100 sticky top-0 z-50">

      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-5 py-4"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            closeMenu();
            menuButton.current?.focus();
          }
        }}
      >
        <div className="flex items-center justify-between gap-4">

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <div
              aria-hidden="true"
              className="bg-emerald-800 rounded-xl p-2 text-2xl"
            >
              🛺
            </div>

            <div>
              <p
                lang="bn"
                className="text-xl font-bold text-emerald-900"
              >
                পথচলা
              </p>

              <p className="text-xs text-gray-500 tracking-widest">
                POTHCHOLA
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">

            <Link
              href="/"
              className="text-emerald-800 font-semibold"
            >
              Home
            </Link>

            <Link
              href="/#how-it-works"
              className="text-gray-600 hover:text-emerald-800"
            >
              How It Works
            </Link>

            <Link
              href="/#faq"
              className="text-gray-600 hover:text-emerald-800"
            >
              FAQ
            </Link>

          </div>

          {/* Desktop authentication */}
          <div className="hidden lg:flex items-center gap-5">

            <Link
              href="/login"
              className="text-emerald-800 font-medium hover:underline"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="bg-emerald-800 text-white px-5 py-2.5 rounded-lg hover:bg-emerald-900 transition-colors font-medium"
            >
              Register
            </Link>

          </div>

          {/* Mobile menu button */}
          <button
            ref={menuButton}
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 rounded-lg text-emerald-900 hover:bg-emerald-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {isOpen ? (
                <>
                  <path d="M6 6L18 18" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M3 6H21" />
                  <path d="M3 12H21" />
                  <path d="M3 18H21" />
                </>
              )}
            </svg>
          </button>

        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-menu"
          hidden={!isOpen}
          className="lg:hidden mt-4 border-t border-emerald-100 pt-4"
        >
          <div className="flex flex-col gap-2">

            <Link
              href="/"
              onClick={closeMenu}
              className="p-3 rounded-lg text-emerald-800 font-medium hover:bg-emerald-50"
            >
              Home
            </Link>

            <Link
              href="/#how-it-works"
              onClick={closeMenu}
              className="p-3 rounded-lg text-gray-700 hover:bg-emerald-50"
            >
              How It Works
            </Link>

            <Link
              href="/#faq"
              onClick={closeMenu}
              className="p-3 rounded-lg text-gray-700 hover:bg-emerald-50"
            >
              FAQ
            </Link>

            <Link
              href="/login"
              onClick={closeMenu}
              className="p-3 rounded-lg text-emerald-800 border border-emerald-800 text-center font-medium"
            >
              Login
            </Link>

            <Link
              href="/register"
              onClick={closeMenu}
              className="p-3 rounded-lg bg-emerald-800 text-white text-center font-medium hover:bg-emerald-900"
            >
              Register
            </Link>

          </div>
        </div>
      </nav>
    </header>
  );
}