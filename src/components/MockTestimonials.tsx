import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials as rawTestimonials } from "./Testimonials";

const testimonials = rawTestimonials.map((t) => ({
  id: t.id,
  badge: t.title,
  quote: t.description,
  name: t.name,
  role: t.role,
  avatar: t.avatar,
  isPro: true,
}));

const VISIBLE = 3;

const MockTestimonials = () => {
  const [startIdx, setStartIdx] = useState(0);

  const prev = () => setStartIdx((i) => Math.max(0, i - 1));
  const next = () =>
    setStartIdx((i) => Math.min(testimonials.length - VISIBLE, i + 1));

  const visible = testimonials.slice(startIdx, startIdx + VISIBLE);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">

          {/* Left heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-44 flex-shrink-0"
          >
            <h2 className="text-2xl font-bold text-gray-900 leading-snug mb-1">
              Hear it from our
            </h2>
            <div
              className="text-2xl font-bold"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                background: "linear-gradient(90deg, #6600FF, #C77DFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              DevStars
            </div>

            <button className="mt-5 px-5 py-2 bg-violet-600 text-white font-semibold rounded-lg text-sm hover:bg-violet-700 transition-colors">
              Join Them
            </button>

            {/* Arrows */}
            <div className="flex items-center gap-2 mt-6">
              <button
                onClick={prev}
                disabled={startIdx === 0}
                aria-label="Previous"
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-violet-500 hover:text-violet-600 transition-colors disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                disabled={startIdx >= testimonials.length - VISIBLE}
                aria-label="Next"
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-violet-500 hover:text-violet-600 transition-colors disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Testimonial cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visible.map((t, i) => (
                <motion.div
                  key={t.id + "-" + i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col bg-gray-50 rounded-2xl p-5 border border-gray-100"
                >
                  {/* Avatar */}
                  <div className="flex justify-center mb-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-violet-100"
                    />
                  </div>

                  {/* Quote */}
                  <p className="text-xs text-gray-600 leading-relaxed mb-4 flex-1 line-clamp-6">
                    "{t.quote}"
                  </p>

                  {/* Name & role */}
                  <div className="text-center">
                    <p className="text-xs font-bold text-gray-800">{t.name}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{t.role}</p>
                    {t.badge && (
                      <span className="text-[9px] text-violet-500 font-semibold line-clamp-1">
                        {t.badge}
                      </span>
                    )}
                    {t.isPro && (
                      <div className="flex justify-center mt-1.5">
                        <span className="bg-violet-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-sm">
                          PRO
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MockTestimonials;
