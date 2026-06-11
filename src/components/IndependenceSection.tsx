import { motion } from "framer-motion";
import { Globe, Twitter, Instagram, Linkedin, Facebook, Heart } from "lucide-react";

const IndependenceSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* Section heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl text-center mb-16 font-bold"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
            background: "linear-gradient(90deg, #6600FF, #C77DFF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Your Engineering Career Starts Here
        </motion.h2>

        {/* Feature row */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-sm"
          >
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center">
                <Globe className="w-3 h-3 text-violet-600" />
              </div>
              <span className="text-xs font-semibold text-violet-600 uppercase tracking-wide">
                Dev Portfolio
              </span>
            </div>

            {/* Heading */}
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-snug">
              Build Your{" "}
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  background: "linear-gradient(90deg, #6600FF, #C77DFF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Tech
              </span>{" "}
              Brand
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Struggling to showcase your projects and skills online? DevMatch's developer
              portfolio highlights your GitHub repos, live projects, and tech stack —
              swift, code-free, and tailored to define YOU as an engineer.
            </p>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-colors text-sm shadow"
            >
              Build Portfolio
            </motion.button>
          </motion.div>

          {/* Right: Profile card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative w-72 sm:w-80 rounded-2xl overflow-hidden shadow-2xl border border-gray-100">

              {/* Card background photo */}
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src="https://i.pravatar.cc/400?u=dvbg"
                  alt="Dua Hamid background"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />

                {/* Like button */}
                <button
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow"
                  aria-label="Like"
                >
                  <Heart className="w-4 h-4 text-gray-400" />
                </button>

                {/* Name overlay */}
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="flex items-center gap-2 mb-1">
                    <img
                      src="https://i.pravatar.cc/18?u=aad"
                      alt="AA"
                      className="w-10 h-10 rounded-full ring-2 ring-white object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-white font-bold text-sm">Alex Turner</span>
                        <span className="bg-violet-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                          PRO
                        </span>
                      </div>
                      <p className="text-white/80 text-[10px]">Full Stack Engineer. React. Node.js.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="bg-white px-4 py-4">
                {/* Social icons */}
                <div className="flex items-center gap-3 mb-3">
                  {[Twitter, Instagram, Linkedin, Facebook].map((Icon, i) => (
                    <button
                      key={i}
                      aria-label="social"
                      className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-violet-100 transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  ))}
                </div>

                {/* Bio snippet */}
                <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-3">
                  I build scalable web apps with React, Node.js and PostgreSQL.
                  Open to remote contracts and full-time senior engineering roles.
                </p>

                <button className="mt-3 text-violet-600 text-[11px] font-semibold hover:underline">
                  Read more
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IndependenceSection;
