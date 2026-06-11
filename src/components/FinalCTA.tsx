import { motion } from "framer-motion";

const FinalCTA = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 leading-tight"
          style={{
            background: "linear-gradient(135deg, #6600FF, #C77DFF, #FF4CC4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
          }}
        >
          Ready to land your dream dev role?{" "}
          <span style={{ WebkitTextFillColor: "initial" }}>🙌</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col items-center gap-2"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-colors text-base shadow-md"
          >
            Get Started
          </motion.button>
          <span className="text-gray-400 text-sm">It's Free</span>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
