import { useState } from "react";
import EmailModal from "../components/modalEmail";

export default function Footer() {
  const [open, setOpen] = useState(false);

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden
        bg-[#080808] text-white
        px-6 pt-20 pb-8"
    >
      {/* Background Decoration */}
      <div
        className="absolute bottom-0 left-1/2
        -translate-x-1/2 w-96 h-64
        bg-blue-600/10 rounded-full
        blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div
          className="grid grid-cols-1
          md:grid-cols-2 gap-12
          pb-16 border-b border-white/10"
        >
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-blue-500" />
              <span
                className="text-xs font-semibold
                tracking-[0.2em] uppercase text-blue-400"
              >
                Get In Touch
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl
              lg:text-5xl font-bold leading-tight
              tracking-tight"
            >
              Let's build something
              <span className="block text-blue-500">amazing together.</span>
            </h2>

            <p
              className="mt-5 max-w-md
              text-sm sm:text-base text-gray-400
              leading-relaxed"
            >
              I'm always open to discussing new projects, creative ideas, and
              opportunities to be part of your vision.
            </p>

            {/* Email Button */}
            <button
              onClick={() => setOpen(true)}
              className="group inline-flex items-center
                gap-3 mt-8 px-6 py-4
                rounded-xl bg-blue-600
                text-white font-semibold
                hover:bg-blue-500
                hover:-translate-y-1
                transition-all duration-300
                shadow-lg shadow-blue-600/20"
            >
              Let's Talk
              <i
                className="ri-arrow-up-right-line
                text-xl group-hover:translate-x-1
                group-hover:-translate-y-1
                transition-transform duration-300"
              />
            </button>
          </div>

          {/* Right Content */}
          <div
            className="flex flex-col
            md:items-end md:justify-center"
          >
            <div className="md:text-right">
              <h3 className="text-2xl font-bold">
                Wicaksana
                <span className="text-blue-500">.</span>
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Informatics Engineering Graduate
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Frontend Developer · Web Development · Data
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href="https://github.com/imcj23"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 rounded-xl
                  flex items-center justify-center
                  bg-white/[0.04]
                  border border-white/10
                  text-gray-400 text-xl
                  hover:bg-blue-600
                  hover:text-white
                  hover:border-blue-500
                  transition-all duration-300"
              >
                <i className="ri-github-fill" />
              </a>

              <a
                href="https://www.linkedin.com/in/wicaksanaadisaputro/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-xl
                  flex items-center justify-center
                  bg-white/[0.04]
                  border border-white/10
                  text-gray-400 text-xl
                  hover:bg-blue-600
                  hover:text-white
                  hover:border-blue-500
                  transition-all duration-300"
              >
                <i className="ri-linkedin-fill" />
              </a>

              <button
                onClick={() => setOpen(true)}
                aria-label="Send email"
                className="w-12 h-12 rounded-xl
                  flex items-center justify-center
                  bg-white/[0.04]
                  border border-white/10
                  text-gray-400 text-xl
                  hover:bg-blue-600
                  hover:text-white
                  hover:border-blue-500
                  transition-all duration-300"
              >
                <i className="ri-mail-line" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          className="flex flex-col
          sm:flex-row items-center
          justify-between gap-5 pt-8"
        >
          <p className="text-xs sm:text-sm text-gray-500">
            © {currentYear} Wicaksana Adi Saputro. All rights reserved.
          </p>

          <div
            className="flex items-center gap-2
            text-xs sm:text-sm text-gray-500"
          >
            <span>Designed & Developed with</span>
            <i className="ri-heart-fill text-red-500" />
            <span>by Wicaksana</span>
          </div>

          {/* Back To Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center gap-2
              text-sm text-gray-400
              hover:text-blue-400
              transition-colors duration-300"
          >
            Back to top
            <i className="ri-arrow-up-line text-lg" />
          </a>
        </div>
      </div>

      {/* Email Modal */}
      {open && <EmailModal onClose={() => setOpen(false)} />}
    </footer>
  );
}
