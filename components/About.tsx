"use client";

import { useEffect, useRef, useState } from "react";

const stops = [
  {
    label: "Junior Flutter Developer",
    sub: "Flutter · Dart · REST APIs",
    state: "past",
  },
  {
    label: "Mobile Application Developer",
    sub: "Android · iOS · Riverpod · UI/UX",
    state: "current",
  },
  {
    label: "Advanced Mobile Engineering",
    sub: "Scalable Architecture · Performance · Native Integration",
    state: "future",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const reveal = () =>
    `transition-all duration-700 ease-out ${visible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-5"
    }`;

  const delayStyle = (delayMs: number) => ({
    transitionDelay: `${delayMs}ms`,
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-base py-20 sm:py-28"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10">

        {/* Section Heading */}
        <p
          className={`text-center font-display font-medium text-xl sm:text-2xl text-ink mb-2 ${reveal()}`}
          style={delayStyle(0)}
        >
          About Me
        </p>

        <p
          className={`text-center text-[13px] text-muted mb-14 ${reveal()}`}
          style={delayStyle(100)}
        >
          My professional journey in mobile application development
        </p>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">

          {/* About Description */}

          <div className="space-y-4 text-muted2 text-[14.5px] leading-relaxed">
            <p className={reveal()} style={delayStyle(200)}>
              I&apos;m Uneeb Ahmed, a{" "}
              <span className="text-ink">
                Flutter Mobile Application Developer
              </span>{" "}
              with professional experience in building modern, reliable,
              and user-friendly Android and iOS applications. I combine
              technical expertise with a strong eye for design to turn
              ideas into seamless digital experiences.
            </p>

            <p className={reveal()} style={delayStyle(320)}>
              My goal is to help businesses{" "}
              <span className="text-ink">
                transform their ideas into impactful mobile solutions
              </span>{" "}
              that improve customer engagement and deliver real business
              value. Whether building an application from scratch or
              improving an existing product, I focus on quality,
              performance, scalability, and exceptional user experience.
            </p>
          </div>

          {/* Professional Journey Timeline */}
          <div
            className={`rounded-xl border border-line bg-surface p-6 sm:p-8 ${reveal()}`}
            style={delayStyle(250)}
          >
            {stops.map((s, i) => (
              <div
                key={s.label}
                className={`flex gap-5 relative transition-all duration-700 ease-out ${visible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-4"
                  }`}
                style={{
                  transitionDelay: `${380 + i * 160}ms`,
                }}
              >
                {/* Timeline Indicator */}
                <div className="flex flex-col items-center">
                  <span
                    className={`w-3 h-3 rounded-full border-2 shrink-0 transition-transform duration-500 ${visible ? "scale-100" : "scale-0"
                      } ${s.state === "current"
                        ? "bg-teal border-teal"
                        : s.state === "future"
                          ? "bg-transparent border-gold"
                          : "bg-line border-line"
                      }`}
                    style={{
                      transitionDelay: `${480 + i * 160}ms`,
                    }}
                  />

                  {i < stops.length - 1 && (
                    <span
                      className="w-px flex-1 bg-line my-1 origin-top transition-transform duration-500 ease-out"
                      style={{
                        minHeight: "44px",
                        transform: visible
                          ? "scaleY(1)"
                          : "scaleY(0)",
                        transitionDelay: `${520 + i * 160}ms`,
                      }}
                    />
                  )}
                </div>

                {/* Timeline Content */}
                <div
                  className={
                    i === stops.length - 1 ? "pb-0" : "pb-8"
                  }
                >
                  <p
                    className={`font-display font-medium text-[15px] ${s.state === "current"
                      ? "text-teal"
                      : s.state === "future"
                        ? "text-gold"
                        : "text-ink"
                      }`}
                  >
                    {s.label}

                    {s.state === "current" && (
                      <span className="ml-2 text-[11px] text-teal/70 font-body">
                        — current focus
                      </span>
                    )}

                    {s.state === "future" && (
                      <span className="ml-2 text-[11px] text-gold/70 font-body">
                        — next step
                      </span>
                    )}
                  </p>

                  <p className="text-[12px] text-muted mt-1">
                    {s.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}