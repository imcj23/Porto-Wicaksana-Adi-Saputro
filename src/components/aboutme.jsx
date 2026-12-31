
import Tech from "./tech";
import Image from "../assets/pict1.jpg";

export default function Aboutme() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080808]
        text-white px-6 py-24 sm:py-32"
    >
      {/* Background Decoration */}
      <div className="absolute top-20 right-0
        w-80 h-80 bg-blue-600/10
        rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-blue-500" />
            <span className="text-sm font-semibold
              tracking-[0.2em] uppercase text-blue-400">
              About Me
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl
            font-bold tracking-tight leading-tight">
            Get To Know
            <span className="text-blue-500"> Me.</span>
          </h2>

          <p className="mt-5 max-w-xl text-gray-400
            text-base sm:text-lg leading-relaxed">
            A little introduction about who I am,
            what I do, and what drives me in technology.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12
          gap-12 lg:gap-16 items-center">

          {/* Profile Image */}
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:mx-0">

              {/* Image Glow */}
              <div className="absolute inset-0
                bg-blue-600/20 blur-3xl rounded-3xl" />

              {/* Image */}
              <div className="relative aspect-[4/5]
                overflow-hidden rounded-3xl
                border border-white/10
                bg-[#151515]">

                <img
                  src={Image}
                  alt="Wicaksana Adi Saputro"
                  className="w-full h-full object-cover
                    hover:scale-105 transition-transform
                    duration-700"
                />

              </div>

              {/* Floating Label */}
              <div className="absolute -bottom-6 -right-4
                sm:-right-6 px-6 py-5
                rounded-2xl bg-[#151515]/95
                backdrop-blur-xl border border-white/10
                shadow-xl">

                <p className="text-xs text-gray-400">
                  Education
                </p>

                <p className="mt-1 text-sm font-semibold">
                  Informatics Engineering
                </p>

                <p className="text-xs text-blue-400 mt-1">
                  Graduate
                </p>

              </div>

            </div>
          </div>

          {/* About Text */}
          <div className="lg:col-span-7">

            <div className="space-y-6 text-gray-400
              text-base sm:text-lg leading-[1.9]">

              <p>
                Hello! I'm{" "}
                <span className="text-white font-semibold">
                  Wicaksana Adi Saputro
                </span>
                , an Informatics Engineering graduate
                with a strong interest in information technology,
                particularly in frontend development, data management,
                and software development.
              </p>

              <p>
                My journey in technology began in 2021 when I started
                studying Informatics Engineering. I started learning
                web development through HTML, CSS, and JavaScript,
                and gradually expanded my skills to modern technologies
                such as React.js, Tailwind CSS, and Node.js.
              </p>

              <p>
                Beyond web development, I have also explored
                Data Science, Machine Learning, and Artificial
                Intelligence through academic projects. These
                experiences have helped me develop an understanding
                of data processing, model development, system testing,
                and technical documentation.
              </p>

              <p>
                I enjoy learning new technologies, solving problems,
                and transforming ideas into functional digital
                solutions. I am always looking for opportunities
                to grow, collaborate, and contribute to meaningful
                projects.
              </p>

            </div>

            {/* Personal Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3
              gap-4 mt-10">

              <div className="p-4 rounded-2xl
                bg-white/[0.03] border border-white/10">
                <i className="ri-code-s-slash-line
                  text-2xl text-blue-400" />
                <h3 className="mt-3 text-sm
                  font-semibold text-white">
                  Web Development
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Frontend & Backend
                </p>
              </div>

              <div className="p-4 rounded-2xl
                bg-white/[0.03] border border-white/10">
                <i className="ri-brain-line
                  text-2xl text-blue-400" />
                <h3 className="mt-3 text-sm
                  font-semibold text-white">
                  AI & Data
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  ML & Data Science
                </p>
              </div>

              <div className="p-4 rounded-2xl
                bg-white/[0.03] border border-white/10
                col-span-2 sm:col-span-1">
                <i className="ri-lightbulb-line
                  text-2xl text-blue-400" />
                <h3 className="mt-3 text-sm
                  font-semibold text-white">
                  Continuous Learning
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Always Improving
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-32">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[2px] bg-blue-500" />
              <span className="text-sm font-semibold
                tracking-[0.2em] uppercase text-blue-400">
                My Technologies
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl
              font-bold tracking-tight">
              Tools & <span className="text-blue-500">
                Technologies.
              </span>
            </h3>

            <p className="text-gray-400 mt-4 max-w-xl">
              Technologies and tools I use to build,
              develop, and explore digital solutions.
            </p>
          </div>

          <Tech />
        </div>

      </div>
    </section>
  );
}
