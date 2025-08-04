// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-scroll";

export default function NavBar() {
  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        <div className="text-2xl font-bold">M PLUS ARCH</div>
        <div className="space-x-6 hidden md:flex">
          {["Home", "About", "Services", "Projects", "Team", "Contact"].map(
            (item) => (
              <Link
                key={item}
                to={item.toLowerCase()}
                smooth={true}
                offset={-80}
                className="cursor-pointer hover:text-blue-600"
              >
                {item}
              </Link>
            )
          )}
        </div>
        <div className="md:hidden">
          {/* Mobile menu toggle placeholder */}
          <button aria-label="menu">☰</button>
        </div>
      </div>
    </nav>
  );
}
