import {
  BriefcaseBusiness,
  Calendar,
  Code2,
  GitBranch,
  Smartphone,
  Layers,
  Bug,
  Rocket,
  Layout,
} from "lucide-react";

const experiences = [
  {
    title: "Cross-Platform Application Developer",
    company: "MGC — Mian Group of Chakwal",
    duration: "11-May-2026",
    description:
      "Independently developed and published the MGC mobile application for Android and iOS using Flutter. Managed the complete application development lifecycle, from UI implementation and feature development to testing, optimization, and deployment on the Google Play Store and Apple App Store.",
    highlights: [
      "End-to-end mobile application development",
      "Cross-platform Android & iOS development",
      "Application testing and performance optimization",
      "Google Play Store & Apple App Store deployment",
    ],
    skills: [
      { label: "Flutter", icon: Code2 },
      { label: "Android & iOS", icon: Smartphone },
      { label: "REST APIs", icon: GitBranch },
      { label: "UI Development", icon: Layout },
      { label: "App Deployment", icon: Rocket },
    ],
  },
  {
    title: "Junior Flutter Developer",
    company: "Chakwal IT House",
    duration: "Jun 2025 — Jan 2026",
    description:
      "Developed and maintained cross-platform mobile applications using Flutter. Worked on responsive user interfaces, REST API integrations, feature implementation, debugging, and performance improvements while delivering reliable and user-friendly mobile solutions.",
    highlights: [
      "Cross-platform mobile application development",
      "REST API integration and feature implementation",
      "Responsive and user-friendly interfaces",
      "Application debugging and performance improvements",
    ],
    skills: [
      { label: "Flutter", icon: Code2 },
      { label: "REST APIs", icon: GitBranch },
      { label: "UI Development", icon: Layers },
      { label: "Debugging", icon: Bug },
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-deep3/40 py-20 sm:py-28 border-t border-line overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-10">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="animate-fadeUp font-display font-medium text-xl sm:text-2xl text-ink">
            Professional Experience
          </h2>

          <p
            className="animate-fadeUp text-[13px] text-muted mt-2"
            style={{ animationDelay: "120ms" }}
          >
            Building real-world mobile applications and delivering
            reliable digital solutions.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((experience, index) => (
            <div
              key={experience.company}
              className="animate-fadeUp rounded-2xl border border-line bg-surface p-6 sm:p-8 transition-all duration-300 hover:border-teal/50 hover:shadow-[0_0_35px_rgba(95,227,196,0.08)]"
              style={{
                animationDelay: `${240 + index * 160}ms`,
              }}
            >
              {/* Experience Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">

                <div className="flex gap-5">

                  {/* Company Icon */}
                  <div className="w-14 h-14 rounded-xl bg-surface2 border border-teal/20 flex items-center justify-center shrink-0">
                    <BriefcaseBusiness
                      className="w-7 h-7 text-teal"
                      strokeWidth={1.6}
                    />
                  </div>

                  {/* Job Information */}
                  <div>
                    <h3 className="font-display font-medium text-lg text-ink">
                      {experience.title}
                    </h3>

                    <p className="text-teal text-sm font-medium mt-1">
                      {experience.company}
                    </p>

                    <p className="text-muted2 text-sm mt-4 max-w-xl leading-7">
                      {experience.description}
                    </p>
                  </div>
                </div>

                {/* Employment Duration */}
                <span className="inline-flex items-center gap-2 text-[12px] text-muted2 border border-line rounded-full px-4 py-2 whitespace-nowrap self-start">
                  <Calendar
                    className="w-3.5 h-3.5 text-teal"
                    strokeWidth={1.6}
                  />

                  {experience.duration}
                </span>
              </div>

              {/* Key Responsibilities */}
              <div className="mt-7">
                <p className="text-[12px] font-medium text-ink mb-3">
                  Key Responsibilities & Achievements
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {experience.highlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-line bg-base/40 px-4 py-3 text-sm text-muted2"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div className="mt-7 flex flex-wrap gap-3">
                {experience.skills.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted2 transition-colors hover:border-teal hover:text-teal"
                  >
                    <Icon
                      className="w-4 h-4"
                      strokeWidth={1.6}
                    />

                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}