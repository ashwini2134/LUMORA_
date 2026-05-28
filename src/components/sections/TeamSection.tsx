"use client"

import { motion } from "framer-motion"

const team = [
  {
    name: "John Doe",
    role: "Founder & Community Lead",
  },
  {
    name: "Jane Smith",
    role: "Creative Lead",
  },
  {
    name: "Mike Johnson",
    role: "Developer Mentor",
  },
  {
    name: "Emily Chen",
    role: "Community Lead",
  },
]

export default function TeamSection() {
  return (
    <section
      id="team"
      className="relative overflow-hidden py-24 bg-[#F7FBFF]"
    >

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 overflow-hidden">

        {/* Soft Glow */}
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-sky-100/40 blur-[120px] rounded-full" />

        {/* Floating Particles */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-sky-300/40 blur-[1px]"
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

        {/* ================= HEADING ================= */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-sky-500 uppercase tracking-[0.25em] text-xs font-medium">
            The Team
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-tight text-[#0F172A]">
            Built by students who once felt lost too.
          </h2>

          <p className="mt-6 text-[#64748B] text-lg leading-relaxed">
            Lumora was started by students and builders who understand how
            overwhelming the beginning can feel.

            We’re building the kind of ecosystem we once wished existed for us.
          </p>

        </div>

        {/* ================= TEAM GRID ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {team.map((member, i) => (
            <motion.div
              key={member.name}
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
                duration: 0.5,
                delay: i * 0.08,
              }}
              whileHover={{
                y: -8,
              }}
              className="
                group rounded-3xl border border-sky-100
                bg-white/80 backdrop-blur-xl
                p-8 text-center transition-all duration-300
                hover:border-sky-200
                hover:shadow-[0_20px_80px_rgba(125,211,252,0.12)]
              "
            >

              {/* Avatar */}
              <div className="
                relative mx-auto mb-6
                w-28 h-28 rounded-full
                bg-sky-50 border border-sky-100
                flex items-center justify-center
                text-2xl font-semibold text-sky-500
                transition-all duration-300
                group-hover:scale-105
              ">
                {member.name.charAt(0)}
              </div>

              {/* Name */}
              <h3 className="text-xl font-semibold tracking-tight text-[#0F172A]">
                {member.name}
              </h3>

              {/* Role */}
              <p className="mt-2 text-[#64748B] text-sm">
                {member.role}
              </p>

              {/* Divider */}
              <div className="w-12 h-px bg-sky-100 mx-auto my-6" />

              {/* Socials */}
              <div className="flex items-center justify-center gap-4">

                <div className="
                  w-10 h-10 rounded-xl
                  bg-sky-50 border border-sky-100
                  flex items-center justify-center
                  text-sky-500 text-sm
                ">
                  𝕏
                </div>

                <div className="
                  w-10 h-10 rounded-xl
                  bg-sky-50 border border-sky-100
                  flex items-center justify-center
                  text-sky-500 text-sm
                ">
                  in
                </div>

              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}