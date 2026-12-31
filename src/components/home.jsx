
import Image1 from "../assets/Wicaksana.png";
import { useState } from "react";

export default function Home() {
  const [isDownloading, setIsDownloading] = useState(false);

  const DownloadCv = () => {
    const link = document.createElement("a");

    // File CV disimpan di folder public
    link.href = "/CV_Wicaksana_Adi_Saputro.pdf";
    link.download = "CV_Wicaksana_Adi_Saputro.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 1500);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center
        overflow-hidden bg-[#080808] text-white px-6 pt-28 pb-16"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/4 -left-40 w-96 h-96
        bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-96 h-96
        bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full
        grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

        {/* Left Content */}
        <div className="order-2 lg:order-1">

          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2
            px-4 py-2 mb-8 rounded-full
            bg-white/[0.04] border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex
                h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full
                h-2 w-2 bg-green-500" />
            </span>

            <span className="text-xs sm:text-sm text-gray-300">
              Available for Opportunities
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl
            font-bold leading-[1.15] tracking-tight">

            Hi, I'm

            <span className="block mt-2
              bg-gradient-to-r from-blue-400
              via-blue-500 to-indigo-400
              bg-clip-text text-transparent">
              Wicaksana.
            </span>
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl
            font-semibold text-gray-300 mt-5">
            Informatics Engineering Graduate
          </h2>

          {/* Description */}
          <p className="mt-7 max-w-xl
            text-gray-400 text-base sm:text-lg
            leading-relaxed">
            Frontend Developer who is enthusiastic about building
            attractive and functional web interfaces. I enjoy
            transforming designs into interactive interfaces with
            attention to detail, performance, and user experience.
          </p>

          {/* Location */}
          <div className="flex items-center gap-2 mt-6 text-gray-400">
            <i className="ri-map-pin-line text-xl text-blue-400" />
            <span className="text-sm sm:text-base">
              Based in Tanjungpinang, Kepulauan Riau, Indonesia
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-9">

            <button
              onClick={DownloadCv}
              className="group flex items-center gap-3
                px-7 py-4 rounded-xl
                bg-blue-600 text-white font-semibold
                hover:bg-blue-500 hover:-translate-y-1
                transition-all duration-300
                shadow-lg shadow-blue-600/20"
            >
              <i className="ri-download-2-line text-xl
                group-hover:translate-y-1 transition-transform" />

              {isDownloading ? "Downloading..." : "Download CV"}
            </button>

            <a
              href="#about"
              className="flex items-center gap-2
                px-7 py-4 rounded-xl
                border border-white/15
                text-white font-semibold
                hover:bg-white/10 hover:-translate-y-1
                transition-all duration-300"
            >
              Explore More
              <i className="ri-arrow-down-line text-lg" />
            </a>

          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 mt-12">
            <span className="text-sm text-gray-500">
              Find me on
            </span>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-2xl text-gray-400
                hover:text-white transition-colors"
            >
              <i className="ri-github-fill" />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-2xl text-gray-400
                hover:text-blue-400 transition-colors"
            >
              <i className="ri-linkedin-box-fill" />
            </a>
          </div>

        </div>

        {/* Right Profile Image */}
        <div className="order-1 lg:order-2
          flex justify-center lg:justify-end">

          <div className="relative w-64 sm:w-80 lg:w-[420px]
            aspect-square">

            {/* Background Glow */}
            <div className="absolute inset-0 rounded-full
              bg-gradient-to-br from-blue-600/30
              to-indigo-600/10 blur-3xl" />

            {/* Image Frame */}
            <div className="relative w-full h-full
              rounded-[2rem] overflow-hidden
              border border-white/10
              bg-gradient-to-br from-white/10
              to-white/[0.02] shadow-2xl">

              <img
                src={Image1}
                alt="Wicaksana Adi Saputro"
                className="w-full h-full object-cover
                  object-center hover:scale-105
                  transition-transform duration-700"
              />
            </div>

            {/* Floating Decoration */}
            <div className="absolute -top-5 -right-5
              w-20 h-20 rounded-2xl
              bg-blue-600/20 backdrop-blur-xl
              border border-blue-400/20
              flex items-center justify-center
              rotate-12">
              <i className="ri-code-s-slash-line
                text-4xl text-blue-400" />
            </div>

            <div className="absolute -bottom-5 -left-5
              px-5 py-4 rounded-2xl
              bg-[#151515]/90 backdrop-blur-xl
              border border-white/10 shadow-xl">
              <p className="text-xs text-gray-400">
                Focused on
              </p>
              <p className="text-sm font-semibold text-white mt-1">
                Web Development
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
