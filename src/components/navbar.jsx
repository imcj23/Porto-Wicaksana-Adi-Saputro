
import { useState } from "react";
import ComingSoon from "./modal/comingsoon";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleMenuClick = () => {
    setIsModalOpen(true);
    closeMenu();
  };

  const menuItems = ["About", "Work", "Contact"];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 pt-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative flex items-center justify-between
            h-16 px-6 md:px-8 rounded-2xl
            bg-black/40 backdrop-blur-xl
            border border-white/10
            shadow-lg shadow-black/10">

            {/* Logo / Brand */}
            <a
              href="#home"
              onClick={closeMenu}
              className="text-xl font-bold tracking-tight text-white
                hover:text-blue-400 transition-colors duration-300"
            >
              Portfolio<span className="text-blue-500">.</span>
            </a>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-10">
              {menuItems.map((item) => (
                <li key={item}>
                  <button
                    onClick={handleMenuClick}
                    className="relative text-sm font-medium
                      text-white/70 hover:text-white
                      transition-colors duration-300
                      after:absolute after:left-0 after:-bottom-2
                      after:w-0 after:h-[2px]
                      after:bg-blue-500
                      after:transition-all after:duration-300
                      hover:after:w-full"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <button
                onClick={handleMenuClick}
                className="px-5 py-2.5 rounded-xl
                  text-sm font-semibold text-white
                  bg-white/10 border border-white/10
                  hover:bg-blue-600 hover:border-blue-600
                  transition-all duration-300"
              >
                Let's Talk <span className="ml-1">↗</span>
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="md:hidden flex items-center justify-center
                w-10 h-10 rounded-xl
                text-white bg-white/10
                hover:bg-white/20
                transition-all duration-300"
            >
              <i
                className={`${
                  isOpen ? "ri-close-line" : "ri-menu-3-line"
                } text-2xl`}
              />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden overflow-hidden transition-all
              duration-300 ease-in-out
              ${
                isOpen
                  ? "max-h-80 opacity-100 mt-3"
                  : "max-h-0 opacity-0 mt-0"
              }`}
          >
            <div className="p-5 rounded-2xl
              bg-[#101010]/95 backdrop-blur-xl
              border border-white/10 shadow-xl">

              <ul className="flex flex-col">
                {menuItems.map((item, index) => (
                  <li key={item}>
                    <button
                      onClick={handleMenuClick}
                      className="w-full flex items-center justify-between
                        py-4 text-left text-white/80
                        hover:text-blue-400
                        transition-colors duration-200"
                    >
                      <span className="font-medium">{item}</span>
                      <i className="ri-arrow-right-up-line text-lg text-white/40" />
                    </button>

                    {index !== menuItems.length - 1 && (
                      <div className="border-b border-white/10" />
                    )}
                  </li>
                ))}
              </ul>

              <button
                onClick={handleMenuClick}
                className="w-full mt-4 py-3 rounded-xl
                  bg-blue-600 text-white font-semibold
                  hover:bg-blue-500
                  transition-colors duration-300"
              >
                Let's Talk ↗
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Coming Soon Modal */}
      <ComingSoon
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
