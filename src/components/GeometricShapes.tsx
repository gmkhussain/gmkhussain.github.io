import { motion } from "framer-motion";

export const GeometricShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top left triangle */}
      <motion.div
        className="absolute top-0 left-0 w-64 h-64 opacity-70"
        initial={{ opacity: 0, rotate: -180 }}
        animate={{ opacity: 0.7, rotate: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-primary/30 to-accent/20 clip-triangle" 
          style={{
            clipPath: "polygon(0 0, 100% 0, 0 100%)"
          }}
        />
      </motion.div>

      {/* Top right circle */}
      <motion.div
        className="absolute -top-20 -right-20 w-96 h-96 opacity-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-bl from-accent/40 to-primary/20" />
      </motion.div>

      {/* Bottom right magenta shape */}
      <motion.div
        className="absolute -bottom-32 -right-32 w-80 h-80 opacity-50"
        initial={{ opacity: 0, rotate: 180 }}
        animate={{ opacity: 0.5, rotate: 0 }}
        transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
      >
        <div 
          className="w-full h-full bg-gradient-to-tl from-accent/40 to-primary/30"
          style={{
            clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)"
          }}
        />
      </motion.div>

      {/* Left floating shape */}
      <motion.div
        className="absolute left-0 top-1/3 w-72 h-72 opacity-30"
        animate={{ 
          y: [0, 20, 0],
          x: [0, 10, 0]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div 
          className="w-full h-full bg-gradient-to-r from-primary/20 to-accent/10 rounded-full"
          style={{
            clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)"
          }}
        />
      </motion.div>
    </div>
  );
};

export default GeometricShapes;
