import {
  ArrowUpRight,
  Smartphone,
  ShoppingBag,
  Bot,
  CheckCircle2,
  GraduationCap,
  Globe,
} from "lucide-react";

const projects = [
  {
    title: "MGC",
    role: "Mobile Application Developer",
    tag: "Flutter · Android · iOS",
    status: "Published",
    desc: "Independently developed and published a cross-platform mobile application for MGC. Managed the complete mobile application development lifecycle, from implementation and testing to deployment on the Google Play Store and Apple App Store.",
    icon: Smartphone,
    statusIcon: Globe,
    type: "Production Application",
    link: "https://play.google.com/store/apps/details?id=com.miangroupdigital.mgc",
    linkLabel: "View on Play Store",
    features: [
      "Android & iOS",
      "End-to-End Development",
      "App Store Deployment",
      "Play Store Deployment",
    ],
  },
  {
    title: "Digi Store",
    role: "Mobile Application Developer",
    tag: "Flutter · Multi-Role Platform",
    status: "FYP",
    desc: "A multi-role delivery management platform developed as a final-year project, connecting customers, store owners, and delivery riders within a unified digital ecosystem to streamline ordering, store operations, and deliveries.",
    icon: ShoppingBag,
    statusIcon: GraduationCap,
    type: "Final Year Project",
    link: null,
    linkLabel: null,
    features: [
      "Customer Module",
      "Store Owner Module",
      "Rider Module",
      "Order Management",
    ],
  },
  {
    title: "AI Signum Pro",
    role: "Mobile Application Developer",
    tag: "Flutter · AI · Location Services",
    status: "Developed",
    desc: "An innovative location-based advertising platform featuring an AI chatbot and a campaign system. Merchants create promotional campaigns with designated walking routes, while participants enroll, wear branded merchandise, and earn rewards by completing the assigned routes.",
    icon: Bot,
    statusIcon: CheckCircle2,
    type: "Mobile Application",
    link: null,
    linkLabel: null,
    features: [
      "AI Chatbot",
      "Merchant Campaigns",
      "GPS-Based Walking Routes",
      "Participant Rewards",
      "Brand Promotion",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-base py-20 sm:py-28 border-t border-line overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="animate-fadeUp font-display font-medium text-xl sm:text-2xl text-ink">
            Featured Projects
          </h2>

          <p
            className="animate-fadeUp text-[13px] text-muted mt-2"
            style={{ animationDelay: "120ms" }}
          >
            Transforming ideas into practical, scalable, and
            user-focused mobile applications.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, index) => {
            const Icon = p.icon;
            const StatusIcon = p.statusIcon;
            const isFyp = p.status === "FYP";

            return (
              <div
                key={p.title}
                className="animate-fadeUp group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_0_35px_rgba(95,227,196,0.08)]"
                style={{
                  animationDelay: `${200 + index * 120}ms`,
                }}
              >
                {/* Project Icon and Status */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center border bg-surface2 border-teal/20">
                    <Icon
                      className="w-6 h-6 text-teal"
                      strokeWidth={1.6}
                    />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full border whitespace-nowrap ${isFyp
                        ? "border-gold/40 text-gold bg-gold/5"
                        : "border-teal/40 text-teal bg-teal/5"
                      }`}
                  >
                    <StatusIcon
                      className="w-3.5 h-3.5"
                      strokeWidth={1.6}
                    />

                    {p.status}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="font-display font-medium text-lg text-ink">
                  {p.title}
                </h3>

                {/* Technologies */}
                <p className="text-[12px] text-teal mt-2">
                  {p.tag}
                </p>

                {/* Role */}
                <p className="text-[12px] text-muted mt-1">
                  {p.role}
                </p>

                {/* Description */}
                <p className="text-muted2 text-sm leading-7 mt-5">
                  {p.desc}
                </p>

                {/* Key Features */}
                <div className="mt-5 mb-6">
                  <p className="text-[12px] font-medium text-ink mb-3">
                    Key Features
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-line bg-base/40 px-3 py-1.5 text-[11px] text-muted2"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Footer */}
                <div className="mt-auto pt-5 border-t border-line flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-muted">
                    {p.type}
                  </span>

                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] text-teal hover:text-ink transition-colors"
                    >
                      {p.linkLabel}

                      <ArrowUpRight
                        className="w-3.5 h-3.5"
                        strokeWidth={1.7}
                      />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}