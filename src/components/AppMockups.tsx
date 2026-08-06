import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const COLORS = ["#6600FF", "#FF4CC4", "#56CFE1", "#9B5DE5", "#2EC4B6"];
const SIZE_PRESETS = [
  { width: 160, height: 280 },
  { width: 180, height: 320 },
  { width: 170, height: 300 },
  { width: 200, height: 360 },
  { width: 190, height: 340 },
  { width: 210, height: 340 },
  { width: 175, height: 310 },
];

const shuffleItems = (items: any[]) => {
  return [...items].sort(() => Math.random() - 0.5);
};

const getRandomSize = () => SIZE_PRESETS[Math.floor(Math.random() * SIZE_PRESETS.length)];

const getCardIdentity = (card: any) => card.id ?? card.image_url ?? card.title ?? JSON.stringify(card);
const createVisibleItem = (card: any) => ({ card, size: getRandomSize(), key: `${getCardIdentity(card)}-${Math.random().toString(36).slice(2, 9)}` });

const pickRandomCards = (cards: any[], count: number) => {
  if (cards.length <= count) return cards;
  return shuffleItems(cards).slice(0, count);
};

const AppMockups = ({ data }: { data: any }) => {
  const cards: any[] = data?.cards ?? [];
  const visibleCount = 7;

  const [items, setItems] = useState<any[]>(() =>
    pickRandomCards(cards, visibleCount).map(createVisibleItem)
  );

  useEffect(() => {
    setItems(pickRandomCards(cards, visibleCount).map(createVisibleItem));
  }, [cards]);

  useEffect(() => {
    if (cards.length === 0) return;

    const interval = window.setInterval(() => {
      setItems((prevItems) => {
        if (prevItems.length === 0) return prevItems;

        const replaceIndex = Math.floor(Math.random() * prevItems.length);
        const currentIds = new Set(prevItems.map((item) => getCardIdentity(item.card)));
        const available = cards.filter((card) => !currentIds.has(getCardIdentity(card)));
        const replacementCard = available.length
          ? available[Math.floor(Math.random() * available.length)]
          : cards[Math.floor(Math.random() * cards.length)];

        const nextItem = createVisibleItem(replacementCard);
        return prevItems.map((item, index) => (index === replaceIndex ? nextItem : item));
      });
    }, 5200);

    return () => window.clearInterval(interval);
  }, [cards]);

  return (
    <section className="py-16 overflow-hidden bg-gradient-to-b from-white via-violet-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-center gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => {
              const card = item.card;
              const total = items.length;
              const center = Math.floor(total / 2);
              const isCenter = i === center;
              const distFromCenter = Math.abs(i - center);
              const scale = isCenter ? 1 : 1 - distFromCenter * 0.04;
              const translateY = isCenter ? 0 : distFromCenter * 18;
              const rotate = (i - center) * 3;
              const zIndex = total - distFromCenter;
              const color = COLORS[i % COLORS.length];
              const { width, height } = item.size;

              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="flex-shrink-0 rounded-2xl overflow-hidden shadow-xl border border-gray-100"
                  style={{
                    width,
                    height,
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
          </AnimatePresence>
        </div>

        {items.length === 0 && (
          <div className="mt-8 grid grid-cols-5 gap-3 sm:gap-4">
            {[...Array(5)].map((_, i) => {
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
          </div>
        )}
      </div>
    </section>
  );
};

export default AppMockups;
