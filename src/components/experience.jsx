import { experienceData } from "../utils/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#080808]
        text-white px-6 py-24 sm:py-32"
    >
      {/* Background Decoration */}
      <div
        className="absolute top-1/3 -left-40
        w-96 h-96 bg-blue-600/10
        rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-blue-500" />
            <span
              className="text-sm font-semibold
              tracking-[0.2em] uppercase text-blue-400"
            >
              Career Journey
            </span>
          </div>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl
            font-bold tracking-tight"
          >
            My <span className="text-blue-500">Experience.</span>
          </h2>

          <p
            className="mt-5 max-w-xl text-gray-400
            text-base sm:text-lg leading-relaxed"
          >
            My professional journey, experiences, and opportunities that have
            helped me grow both personally and professionally.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div
            className="absolute left-[19px] sm:left-[27px]
            top-5 bottom-5 w-px
            bg-gradient-to-b from-blue-500/80
            via-white/10 to-transparent"
          />

          <div className="space-y-8">
            {experienceData.map((exp, index) => (
              <div
                key={`${exp.company}-${index}`}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-[11px] sm:left-[19px]
                  top-8 w-4 h-4 rounded-full
                  bg-blue-500 border-4 border-[#080808]
                  ring-4 ring-blue-500/10 z-10"
                />

                {/* Experience Card */}
                <div
                  className="group relative p-5 sm:p-8
                  rounded-3xl
                  bg-white/[0.03]
                  border border-white/10
                  hover:border-blue-500/40
                  hover:bg-white/[0.05]
                  transition-all duration-300"
                >
                  {/* Card Header */}
                  <div
                    className="flex flex-col sm:flex-row
                    sm:items-start sm:justify-between gap-5"
                  >
                    <div className="flex items-start gap-4">
                      {/* Company Logo */}
                      <div
                        className="w-14 h-14 sm:w-16 sm:h-16
                        flex-shrink-0 rounded-2xl
                        bg-white p-2
                        flex items-center justify-center
                        overflow-hidden"
                      >
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Role & Company */}
                      <div>
                        <h3
                          className="text-lg sm:text-xl
                          font-bold text-white
                          group-hover:text-blue-400
                          transition-colors duration-300"
                        >
                          {exp.role}
                        </h3>

                        <p
                          className="text-sm sm:text-base
                          text-gray-300 mt-1"
                        >
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Period */}
                    <div className="sm:text-right">
                      <span
                        className="inline-flex items-center
                        px-3 py-1.5 rounded-full
                        bg-blue-500/10
                        border border-blue-500/20
                        text-xs font-medium text-blue-400"
                      >
                        <i className="ri-calendar-line mr-2" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div
                    className="mt-6 pt-5
                    border-t border-white/10"
                  >
                    <div className="flex items-start gap-3">
                      <i
                        className="ri-arrow-right-s-line
                        text-xl text-blue-400 mt-0.5"
                      />

                      <p
                        className="text-sm sm:text-base
                        leading-relaxed text-gray-400"
                      >
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Text */}
        <div
          className="mt-12 flex items-center gap-3
          text-gray-500 text-sm"
        >
          <i
            className="ri-briefcase-4-line
            text-lg text-blue-400"
          />
          <span>Every experience is an opportunity to learn and grow.</span>
        </div>
      </div>
    </section>
  );
}
