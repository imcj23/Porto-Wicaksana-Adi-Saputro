import ReactLogo from "../assets/react.png";
import Express from "../assets/express.png";
import NodeJs from "../assets/nodejs.png";
import Js from "../assets/Javascipt.jpg";
import Git from "../assets/git.png";
import Figma from "../assets/figma.png";
import Tailwind from "../assets/tailwind.png";
import Mysql from "../assets/mysql.png";
import Github from "../assets/github.png";
import VSCode from "../assets/vs code.png";

export default function TechStack() {
  const categories = [
    {
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces.",
      skills: [
        { name: "JavaScript", image: Js },
        { name: "React.js", image: ReactLogo },
        { name: "Tailwind CSS", image: Tailwind },
      ],
    },
    {
      title: "Backend Development",
      description: "Developing server-side applications and databases.",
      skills: [
        { name: "Node.js", image: NodeJs },
        { name: "Express.js", image: Express },
        { name: "MySQL", image: Mysql },
      ],
    },
    {
      title: "Tools & Design",
      description: "Tools for development, collaboration, and design.",
      skills: [
        { name: "Git", image: Git },
        { name: "GitHub", image: Github },
        { name: "Figma", image: Figma },
        { name: "VS Code", image: VSCode },
      ],
    },
  ];

  return (
    <section className="w-full">
      {/* Skills Categories */}
      <div
        className="grid grid-cols-1 md:grid-cols-2
        lg:grid-cols-3 gap-6"
      >
        {categories.map((category, index) => (
          <div
            key={category.title}
            className="group relative p-6 sm:p-7
              rounded-3xl bg-white/[0.03]
              border border-white/10
              hover:border-blue-500/40
              hover:bg-white/[0.05]
              transition-all duration-300"
          >
            {/* Category Number */}
            <div className="flex items-center justify-between mb-6">
              <span
                className="text-sm font-semibold
                tracking-widest text-blue-400"
              >
                0{index + 1}
              </span>

              <i
                className="ri-arrow-up-right-line
                text-xl text-gray-500
                group-hover:text-blue-400
                transition-colors duration-300"
              />
            </div>

            {/* Category Title */}
            <h3 className="text-xl font-bold text-white">{category.title}</h3>

            <p
              className="mt-2 text-sm text-gray-500
              leading-relaxed min-h-[40px]"
            >
              {category.description}
            </p>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 gap-3 mt-7">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-3
                    p-3 rounded-xl
                    bg-[#111111]
                    border border-white/[0.06]
                    hover:border-blue-500/40
                    hover:-translate-y-1
                    transition-all duration-300"
                >
                  <div
                    className="w-9 h-9 flex-shrink-0
                    flex items-center justify-center
                    rounded-lg bg-white/[0.05] p-1.5"
                  >
                    <img
                      src={skill.image}
                      alt={skill.name}
                      loading="lazy"
                      className="w-full h-full
                        object-contain"
                    />
                  </div>

                  <span
                    className="text-xs sm:text-sm
                    font-medium text-gray-300"
                  >
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Description */}
      <div
        className="mt-8 flex flex-col sm:flex-row
        sm:items-center sm:justify-between gap-4
        p-6 rounded-2xl
        bg-blue-500/[0.05]
        border border-blue-500/10"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl
            bg-blue-500/10 flex items-center
            justify-center"
          >
            <i
              className="ri-code-box-line
              text-xl text-blue-400"
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">
              Always Learning & Improving
            </h4>
            <p className="text-xs text-gray-500 mt-1">
              Exploring new technologies and development tools.
            </p>
          </div>
        </div>

        <span
          className="text-xs font-medium
          text-blue-400 tracking-wide"
        >
          KEEP BUILDING. KEEP LEARNING.
        </span>
      </div>
    </section>
  );
}
