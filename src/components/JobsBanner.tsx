import { motion } from "framer-motion";

const JobsBanner = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
              Looking for remote full stack roles &amp; contract gigs?
            </h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Visit our partner site{" "}
              <a href="#" className="text-violet-600 font-semibold hover:underline">
                'DevMatch'
              </a>{" "}
              to get matched with top remote{" "}
              <span className="text-violet-600 font-medium">engineering roles</span> &amp;{" "}
              <span className="text-violet-600 font-medium">contract projects</span> worldwide.
            </p>
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center px-5 py-2.5 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-colors text-sm shadow"
            >
              Explore DevMatch
            </motion.a>
          </motion.div>

          {/* Right: 3D crystal/diamond illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            animate={{ y: [0, -10, 0] }}
            className="flex-shrink-0 flex justify-center"
          >
            {/* Colorful 3D diamond shape composed of SVG */}
            <svg width="130" height="130" viewBox="0 0 130 130" fill="none">
              <defs>
                <linearGradient id="dg1" x1="0" y1="0" x2="130" y2="130">
                  <stop offset="0%" stopColor="#FF6B35" />
                  <stop offset="50%" stopColor="#FFD166" />
                  <stop offset="100%" stopColor="#06D6A0" />
                </linearGradient>
                <linearGradient id="dg2" x1="130" y1="0" x2="0" y2="130">
                  <stop offset="0%" stopColor="#9B5DE5" />
                  <stop offset="100%" stopColor="#F72585" />
                </linearGradient>
                <linearGradient id="dg3" x1="0" y1="0" x2="130" y2="0">
                  <stop offset="0%" stopColor="#56CFE1" />
                  <stop offset="100%" stopColor="#9B5DE5" />
                </linearGradient>
              </defs>
              {/* Top face */}
              <polygon points="65,10 110,45 65,60 20,45" fill="url(#dg3)" opacity="0.9" />
              {/* Left face */}
              <polygon points="20,45 65,60 65,115 20,80" fill="url(#dg1)" opacity="0.85" />
              {/* Right face */}
              <polygon points="110,45 65,60 65,115 110,80" fill="url(#dg2)" opacity="0.85" />
              {/* Highlight */}
              <polygon points="65,10 88,28 65,36 42,28" fill="white" opacity="0.3" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default JobsBanner;
