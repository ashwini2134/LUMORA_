"use client"

import { motion } from "framer-motion"

import {
  Users2,
  FolderKanban,
  ShieldCheck,
  Globe,
} from "lucide-react"

const features = [
  {
    icon: Users2,
    label: "MENTORSHIP",
    title: "Learn from people who once felt just as lost.",
    description:
      "Get guidance from mentors who understand the beginner journey — the confusion, self-doubt, and struggle of starting from zero.",
    tags: ["1-on-1 Guidance", "Code Reviews", "Career Support"],
  },

  {
    icon: FolderKanban,
    label: "REAL PROJECTS",
    title: "Stop watching tutorials. Start building.",
    description:
      "Build practical projects that push your skills forward and help you become confident through real experience.",
    tags: ["Portfolio Projects", "Hands-on Learning"],
  },

  {
    icon: ShieldCheck,
    label: "ACCOUNTABILITY",
    title: "Consistency changes everything.",
    description:
      "Daily progress tracking, peer accountability, and focused growth systems that help you stay disciplined even on hard days.",
    tags: ["Daily Streaks", "Growth Tracking"],
  },

  {
    icon: Globe,
    label: "COMMUNITY",
    title: "Never feel alone in the journey again.",
    description:
      "Grow alongside ambitious students, builders, and beginners who genuinely support and motivate each other.",
    tags: ["Student Builders", "Supportive Community"],
  },
]

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden py-40 bg-[#F7FBFF]"
    >

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* Main Glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-100/40 blur-[120px] rounded-full" />

        {/* Floating Particles */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -15, 0],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-sky-300/30"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="max-w-4xl mx-auto text-center mb-36"
        >

          <span
            className="
              uppercase tracking-[0.35em]
              text-[11px]
              text-sky-500
              font-semibold
            "
          >
            WHY LUMORA
          </span>

          <h2
            className="
              mt-6
              text-5xl md:text-6xl
              font-semibold
              tracking-[-0.06em]
              leading-[1]
              text-[#0F172A]
            "
          >
            Everything we once
            <br />
            wished existed for us.
          </h2>

          <p
            className="
              mt-8
              text-lg md:text-xl
              leading-relaxed
              text-[#64748B]
              max-w-3xl mx-auto
            "
          >
            Learning tech shouldn’t feel lonely, confusing,
            or impossible. Lumora is designed to make the journey
            clearer, practical, and deeply supportive.
          </p>

        </motion.div>

        {/* ================= FEATURES ================= */}

        <div className="space-y-40">

          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{
                opacity: 0,
                y: 60,
                filter: "blur(10px)",
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 1,
              }}
              className={`
                flex
                ${i % 2 === 0 ? "justify-start" : "justify-end"}
              `}
            >

              <div
                className="
                  relative
                  max-w-4xl
                  rounded-[40px]
                  border border-sky-100
                  bg-white/70
                  backdrop-blur-2xl
                  p-10 md:p-14
                  shadow-[0_20px_80px_rgba(56,189,248,0.08)]
                  overflow-hidden
                "
              >

                {/* Glow */}
                <div
                  className="
                    absolute -top-20 -right-20
                    w-72 h-72
                    bg-sky-100/40
                    blur-[100px]
                    rounded-full
                  "
                />

                {/* Icon */}
                <div
                  className="
                    relative z-10
                    w-20 h-20
                    rounded-3xl
                    bg-sky-100
                    flex items-center justify-center
                    mb-10
                  "
                >

                  <feature.icon
                    className="w-9 h-9 text-sky-500"
                    strokeWidth={1.8}
                  />

                </div>

                {/* Label */}
                <p
                  className="
                    relative z-10
                    text-sm
                    uppercase
                    tracking-[0.25em]
                    text-sky-500
                    font-semibold
                  "
                >
                  {feature.label}
                </p>

                {/* Title */}
                <h3
                  className="
                    relative z-10
                    mt-6
                    text-4xl md:text-6xl
                    font-semibold
                    tracking-[-0.06em]
                    leading-[1]
                    text-[#0F172A]
                  "
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  className="
                    relative z-10
                    mt-8
                    text-lg md:text-xl
                    leading-relaxed
                    text-[#64748B]
                    max-w-2xl
                  "
                >
                  {feature.description}
                </p>

                {/* Tags */}
                <div className="relative z-10 flex flex-wrap gap-4 mt-10">

                  {feature.tags.map((tag) => (
                    <div
                      key={tag}
                      className="
                        px-5 py-3
                        rounded-full
                        bg-white/80
                        border border-sky-100
                        text-sm
                        text-[#64748B]
                        shadow-sm
                      "
                    >
                      {tag}
                    </div>
                  ))}

                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}