import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowUp,
} from "lucide-react";

const contacts = [
  {
    title: "Email",
    value: "uneebdev@gmail.com",
    href: "mailto:uneebdev@gmail.com",
    icon: Mail,
  },
  {
    title: "LinkedIn",
    value: "Connect with me",
    href: "https://pk.linkedin.com/in/uneeb-ahmed-dev",
    icon: Linkedin,
  },
  {
    title: "GitHub",
    value: "Explore my work",
    href: "https://github.com/uneebdev",
    icon: Github,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-cta-gradient py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="animate-fadeUp font-display text-3xl sm:text-4xl font-semibold text-ink">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-teal to-gold bg-clip-text text-transparent">
              Great Together.
            </span>
          </h2>

          <p
            className="animate-fadeUp mx-auto mt-5 max-w-2xl text-muted2 leading-7"
            style={{ animationDelay: "120ms" }}
          >
            Have an app idea, an existing product that needs improvement,
            or a professional opportunity? I&apos;m open to{" "}
            <span className="text-teal font-medium">
              mobile development projects, freelance collaborations,
              and full-time opportunities.
            </span>{" "}
            Let&apos;s connect and turn your vision into reality.
          </p>
        </div>

        {/* Contact Cards */}
        <div
          className="animate-fadeUp mt-14 grid gap-6 md:grid-cols-3"
          style={{ animationDelay: "250ms" }}
        >
          {contacts.map(({ title, value, href, icon: Icon }) => (
            <a
              key={title}
              href={href}
              target={title !== "Email" ? "_blank" : undefined}
              rel={
                title !== "Email"
                  ? "noopener noreferrer"
                  : undefined
              }
              className="group rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-2 hover:border-teal/40 hover:shadow-[0_0_35px_rgba(95,227,196,0.08)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal/20 bg-surface2">
                  <Icon
                    className="h-6 w-6 text-teal"
                    strokeWidth={1.6}
                  />
                </div>

                <ArrowUpRight className="h-5 w-5 text-muted transition group-hover:text-teal" />
              </div>

              <p className="mt-6 text-sm text-muted">
                {title}
              </p>

              <p className="mt-2 text-sm font-medium text-ink group-hover:text-teal transition break-words">
                {value}
              </p>
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div
          className="animate-fadeUp mt-14 flex flex-wrap justify-center gap-4"
          style={{ animationDelay: "450ms" }}
        >
          <a
            href="mailto:uneebdev@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3 font-medium text-deep3 transition-all duration-300 hover:scale-105"
          >
            <Mail className="h-5 w-5" strokeWidth={1.8} />
            Get in Touch
          </a>

          <a
            href="/Uneeb-Ahmed-CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-xl border border-line px-6 py-3 font-medium text-ink transition-all duration-300 hover:border-teal hover:text-teal"
          >
            <Download className="h-5 w-5" strokeWidth={1.8} />
            Download Resume
          </a>
        </div>

        {/* Back to Top */}
        <div
          className="animate-fadeUp mt-12 text-center"
          style={{ animationDelay: "600ms" }}
        >
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-sm text-muted2 transition-colors hover:text-teal"
          >
            Back to Top
            <ArrowUp className="h-4 w-4" strokeWidth={1.8} />
          </a>
        </div>

      </div>
    </section>
  );
}