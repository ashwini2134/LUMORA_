"use client"

import { motion } from "framer-motion"
import { MessageSquare, Zap, Target } from "lucide-react"

export default function CommunitySection() {
  return (
    <section
      id="community"
      className="relative overflow-hidden py-32 bg-[#F7FBFF]"
    >

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* Glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-100/40 blur-[120px] rounded-full" />

        {/* Particles */}
        {[...Array(30)].map((_, i) => (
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
              width: `${(i % 4) + 2}px`,
              height: `${(i % 4) + 2}px`,
              top: `${(i * 13) % 100}%`,
              left: `${(i * 17) % 100}%`,
            }}
          />
        ))}
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* ================= LEFT ================= */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span className="text-sky-500 uppercase tracking-[0.3em] text-xs font-semibold">
              OUR STORY
            </span>

            <h2 className="mt-5 text-5xl md:text-6xl font-semibold tracking-[-0.06em] leading-[1] text-[#0F172A]">
              We built the guidance
              <br />
              we once needed.
            </h2>

            <div className="mt-10 space-y-8">

              <p className="text-xl leading-relaxed text-[#64748B]">
                Most of us came from Tier-2 and Tier-3 colleges
                where learning tech often felt confusing,
                isolating, and directionless.
              </p>

              <p className="text-xl leading-relaxed text-[#64748B]">
                There were endless tutorials but very little
                clarity, mentorship, or practical exposure.
              </p>

              <p className="text-xl leading-relaxed text-[#64748B]">
                So we started Lumora — a beginner-first ecosystem
                designed to help students learn practical skills,
                build real projects, stay consistent, and grow
                with a supportive community beside them.
              </p>

            </div>

            {/* Points */}

            <ul className="mt-16 space-y-10">

              {[
                {
                  icon: MessageSquare,
                  title: "Learn Together",
                  desc: "Connect with students facing the same struggles and journey as you.",
                },

                {
                  icon: Zap,
                  title: "Get Real Guidance",
                  desc: "Receive mentorship and support instead of learning alone.",
                },

                {
                  icon: Target,
                  title: "Stay Consistent",
                  desc: "Build confidence through accountability and growth.",
                },
              ].map((item, i) => (
                <li key={i} className="flex gap-5">

                  <div
                    className="
                      w-14 h-14 rounded-2xl
                      bg-white border border-sky-100
                      flex items-center justify-center
                      shrink-0 shadow-sm
                    "
                  >
                    <item.icon
                      className="h-6 w-6 text-sky-500"
                      strokeWidth={1.8}
                    />
                  </div>

                  <div>

                    <h4 className="font-semibold text-lg text-[#0F172A] mb-2">
                      {item.title}
                    </h4>

                    <p className="text-[#64748B] leading-relaxed">
                      {item.desc}
                    </p>

                  </div>

                </li>
              ))}
            </ul>

          </motion.div>

          {/* ================= RIGHT ================= */}

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >

            <div
              className="
                rounded-[40px]
                border border-sky-100
                p-8
                shadow-[0_20px_80px_rgba(125,211,252,0.10)]
                relative bg-white/80 backdrop-blur-2xl
                overflow-hidden
              "
            >

              {/* Pattern */}
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle,#0ea5e9_1px,transparent_1px)] [background-size:24px_24px]" />

              {/* Glow */}
              <div className="absolute top-10 right-10 w-40 h-40 bg-sky-100/40 blur-[80px] rounded-full" />

              {/* Chats */}
              <div className="relative z-10 flex flex-col gap-6">

                {/* Chat 1 */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                  }}
                  className="
                    self-start
                    bg-white
                    border border-sky-100
                    rounded-3xl
                    px-6 py-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.06)]
                    max-w-[420px]
                  "
                >
                  <p className="text-sm text-[#94A3B8] mb-2">
                    Ashwini • 2m ago
                  </p>

                  <p className="text-[#0F172A] text-lg leading-relaxed">
                    Let’s build the kind of community we never had while learning 💙
                  </p>
                </motion.div>

                {/* Chat 2 */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                  }}
                  className="
                    self-end
                    bg-sky-50
                    border border-sky-100
                    rounded-3xl
                    px-6 py-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.04)]
                    max-w-[340px]
                  "
                >
                  <p className="text-sm text-[#94A3B8] mb-2">
                    Abrar • Just now
                  </p>

                  <p className="text-[#0F172A] text-lg leading-relaxed">
                    Beginners deserve clarity, not confusion 🚀
                  </p>
                </motion.div>

                {/* Chat 3 */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                  }}
                  className="
                    self-start
                    bg-white
                    border border-sky-100
                    rounded-3xl
                    px-6 py-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.05)]
                    max-w-[400px]
                  "
                >
                  <p className="text-sm text-[#94A3B8] mb-2">
                    Yuvaraj • 5m ago
                  </p>

                  <p className="text-[#0F172A] text-lg leading-relaxed">
                    Imagine how many students we can help stay consistent ✨
                  </p>
                </motion.div>

                {/* Chat 4 */}
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                  }}
                  className="
                    self-end
                    bg-sky-50
                    border border-sky-100
                    rounded-3xl
                    px-6 py-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.04)]
                    max-w-[360px]
                  "
                >
                  <p className="text-sm text-[#94A3B8] mb-2">
                    Mounika • Today
                  </p>

                  <p className="text-[#0F172A] text-lg leading-relaxed">
                    No more learning alone. That’s the goal 🌱
                  </p>
                </motion.div>

                {/* Chat 5 */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                  }}
                  className="
                    self-start
                    bg-white
                    border border-sky-100
                    rounded-3xl
                    px-6 py-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.05)]
                    max-w-[420px]
                  "
                >
                  <p className="text-sm text-[#94A3B8] mb-2">
                    Rajitha & Jasmeet • Team Chat
                  </p>

                  <p className="text-[#0F172A] text-lg leading-relaxed">
                    Lumora is for every student who feels lost but still wants to grow 💫
                  </p>
                </motion.div>

                {/* Chat 6 */}
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                  }}
                  className="
                    self-end
                    bg-sky-50
                    border border-sky-100
                    rounded-3xl
                    px-6 py-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.04)]
                    max-w-[360px]
                  "
                >
                  <p className="text-sm text-[#94A3B8] mb-2">
                    Sruthi • Today
                  </p>

                  <p className="text-[#0F172A] text-lg leading-relaxed">
                    We’re creating a space where beginners finally feel seen ✨
                  </p>
                </motion.div>

                {/* Status */}

                <div className="pt-6 flex items-center justify-end gap-3">

                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />

                  <p className="text-[#64748B] font-medium">
                    Team Lumora Building Live
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  )
}