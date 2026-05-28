"use client"

import { motion } from "framer-motion"

const storyBlocks = [
  {
    title: "Most students don’t lack talent.",
    description:
      "They just don’t know where to start, what to focus on, or how to grow consistently.",
  },

  {
    title: "Too many tutorials. Too little direction.",
    description:
      "Endless videos, random roadmaps, and information overload leave beginners feeling overwhelmed instead of empowered.",
  },

  {
    title: "We came from the same place.",
    description:
      "Tier-2. Tier-3. Small colleges. Big ambitions. We know how isolating the journey can feel without guidance.",
  },

  {
    title: "So we built Lumora.",
    description:
      "A beginner-first ecosystem designed to help students learn practical skills, build real projects, stay consistent, and grow confidently together.",
  },
]

export default function StorySection() {
  return (
    <section className="relative overflow-hidden bg-[#F7FBFF] py-32">

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-sky-100/40 blur-[120px] rounded-full" />

        {[
          "Am I learning the right things?",
          "How do I even start?",
          "Everyone feels ahead of me.",
          "I don’t want to stay stuck.",
        ].map((text, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -12, 0],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute text-sm
              text-sky-300/60
              font-medium
              hidden md:block
            "
            style={{
              top: `${20 + i * 18}%`,
              left: i % 2 === 0 ? "8%" : "72%",
            }}
          >
            {text}
          </motion.div>
        ))}
      </div>

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">

        {/* Small Label */}
        <motion.span
          initial={{
            opacity: 0,
            y: 10,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            block text-center
            uppercase tracking-[0.35em]
            text-[11px]
            text-sky-500
            font-semibold
            mb-24
          "
        >
          Why We Started Lumora
        </motion.span>

        {/* Story Blocks */}
        <div className="space-y-40">

          {storyBlocks.map((block, i) => (
            <motion.div
              key={i}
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
                amount: 0.4,
              }}
              transition={{
                duration: 1,
                delay: i * 0.1,
              }}
              className={`
                flex flex-col
                ${i % 2 === 0 ? "items-start" : "items-end"}
              `}
            >

              <div className="relative max-w-3xl">

                {/* Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.25, 0.4, 0.25],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="
                    absolute -top-10 -left-10
                    w-40 h-40
                    bg-sky-200/30
                    blur-[80px]
                    rounded-full
                  "
                />

                {/* Title */}
                <h2
                  className="
                    relative z-10
                    text-4xl md:text-6xl
                    font-semibold
                    tracking-[-0.06em]
                    leading-[1]
                    text-[#0F172A]
                  "
                >
                  {block.title}
                </h2>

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
                  {block.description}
                </p>

              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= FINAL STATEMENT ================= */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
          className="mt-48 text-center relative overflow-hidden"
        >

          {/* Glow */}
          <div className="absolute inset-0 flex items-center justify-center">

            <div className="w-[450px] h-[450px] bg-sky-200/20 blur-[140px] rounded-full" />

            <div className="absolute left-0 top-0 h-full w-[220px] bg-gradient-to-r from-black/[0.04] to-transparent" />

            <div className="absolute right-0 top-0 h-full w-[220px] bg-gradient-to-l from-white to-transparent" />

          </div>

          {/* Final Text */}
          <motion.h2
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              relative z-10
              text-4xl md:text-6xl lg:text-7xl
              font-semibold
              uppercase
              tracking-[-0.07em]
              leading-[1]
              text-[#0F172A]
              max-w-5xl mx-auto
            "
          >
            THE RIGHT GUIDANCE
            <br />
            CAN COMPLETELY CHANGE
            <br />
            SOMEONE’S FUTURE.
          </motion.h2>

        </motion.div>

      </div>
    </section>
  )
}