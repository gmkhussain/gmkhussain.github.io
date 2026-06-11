import { motion } from "framer-motion";

const COLORS = ["#6600FF", "#FF4CC4", "#56CFE1", "#9B5DE5", "#2EC4B6"];

const AppMockups = ({ data }: { data: any }) => {
  const cards: any[] = data?.cards ?? [];

  // Use up to 5 cards for the fan
  const items = cards.slice(0, 5);

  return (
    <section className="py-16 overflow-hidden bg-gradient-to-b from-white via-violet-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-center gap-3 sm:gap-4"
        >
          {items.map((card, i) => {
            const total = items.length;
            const center = Math.floor(total / 2);
            const isCenter = i === center;
            const distFromCenter = Math.abs(i - center);
            const scale = isCenter ? 1 : 1 - distFromCenter * 0.04;
            const translateY = isCenter ? 0 : distFromCenter * 18;
            const rotate = (i - center) * 3;
            const zIndex = total - distFromCenter;
            const color = COLORS[i % COLORS.length];

            return (
              <motion.div
                key={card.id ?? i}
                initial={{ opacity: 0, y: 40 + distFromCenter * 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="flex-shrink-0 rounded-2xl overflow-hidden shadow-xl border border-gray-100"
                style={{
                  width: isCenter ? 180 : 160,
                  height: isCenter ? 320 : 280,
                  transform: `scale(${scale}) translateY(${translateY}px) rotate(${rotate}deg)`,
                  zIndex,
                  position: "relative",
                }}
              >
                {/* Header bar */}
                <div
                  className="w-full py-2 px-3 flex items-center gap-1.5"
                  style={{ backgroundColor: color }}
                >
                  <span className="text-white text-[8px] font-bold tracking-wide truncate">
                    ✦ {card?.title || "Untitled App"}
                  </span>
                </div>

                {/* Image */}
                <div className="relative w-full h-full bg-white">
                  {card.image_url ? (
                    <img
                      src={card.image_url}
                      alt={card.title || "card"}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100" />
                  )}

                  {/* Title overlay */}
                  {card.title && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                      <p className="text-white text-[9px] font-semibold leading-tight">
                        {card.title}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {/* Skeleton placeholders while loading */}
          {items.length === 0 &&
            [...Array(5)].map((_, i) => {
              const center = 2;
              const distFromCenter = Math.abs(i - center);
              return (
                <div
                  key={i}
                  className="flex-shrink-0 rounded-2xl bg-gray-100 animate-pulse"
                  style={{
                    width: i === center ? 180 : 160,
                    height: i === center ? 320 : 280,
                    transform: `translateY(${distFromCenter * 18}px) rotate(${(i - center) * 3}deg)`,
                  }}
                />
              );
            })}
        </motion.div>
      </div>
    </section>
  );
};

export default AppMockups;
