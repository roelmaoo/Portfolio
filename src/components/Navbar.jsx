import { useState } from 'react';
import { IoCloseOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

export default function Navbar({ className = '' }) {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed z-50 w-full pointer-events-none">
      {/* Desktop Navbar */}
      <div
        className={`
          hidden md:flex fixed top-5 left-1/2 -translate-x-1/2
          items-center justify-center gap-1 px-1 py-1
          bg-white/60 backdrop-blur-md border border-gray-200/40
          rounded-full shadow-lg font-semibold text-sm lg:text-base
          text-black transition-colors duration-300
          ${className}
        `}
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={`
              px-4 py-2 rounded-full
              transition-colors duration-200
              hover:bg-black/5 active:bg-black/10
            `}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden fixed bottom-6 right-6 flex flex-col items-end gap-2 pointer-events-auto">
        {isOpen && (
          <div className="flex flex-col items-end gap-2 font-semibold text-sm">
            {links.map((link) => (
              <a
                key={link.label}
                onClick={() => setIsOpen(false)}
                href={link.href}
                className={`
                  px-5 py-2.5 rounded-full shadow-lg backdrop-blur-md
                  transition-colors duration-200 border border-gray-200/40
                  hover:bg-black/5 active:bg-black/10
                `}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`
            p-4 rounded-full shadow-2xl backdrop-blur-md
            bg-[#3C4D23] hover:scale-105 active:scale-95
            transition-all duration-300 ease-out
            flex items-center justify-center text-white
            border-0 outline-none ring-0
          `}
          aria-label="Toggle Navigation"
        >
          {isOpen ? (
            <IoCloseOutline className="text-2xl text-white" />
          ) : (
            <GiHamburgerMenu className="text-2xl text-white" />
          )}
        </button>
      </div>
    </nav>
  );
}
