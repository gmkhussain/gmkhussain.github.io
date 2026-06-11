import { motion } from "framer-motion";

export const CARD_WIDTH = 180;
export const CARD_HEIGHT = 280;
export const GAP = 20;

const ScrollColumn = ({
  items,
  speed,
  offset = 0,
}: {
  items: any[];
  speed: number;
  offset?: number;
}) => {
  const duplicatedItems = [...items, ...items, ...items];
  const scrollDistance = items.length * (CARD_HEIGHT + GAP);

  return (
    <motion.div
      className="flex flex-col gap-5"
      animate={{ y: [offset, offset - scrollDistance] }}
      transition={{
        y: {
          repeat: Infinity,
          repeatType: "loop",
          duration: speed,
          ease: "linear",
        },
      }}
    >
      {duplicatedItems.map((item, index) => {
        const randomDelay = Math.random() * 8 + 2;

        return (
          <motion.a
            key={`${item?.id}-${index}`}
            href={item?.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex-shrink-0 rounded-[10px] overflow-hidden cursor-pointer"
            style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
            animate={{ scale: [1, 1.06, 1] }}
            transition={{
              duration: 2.5,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: randomDelay,
            }}
            whileHover={{ scale: 1.08 }}
          >
            {item?.image_url && (
              <img
                src={item.image_url}
                alt={item?.title || "card"}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            )}

            <motion.div
              className="absolute inset-0 bg-black"
              animate={{ opacity: [0.5, 0, 0.5] }}
              transition={{
                duration: 2.5,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: randomDelay,
              }}
            />

            {item?.title && (
              <div className="absolute inset-0 flex items-end p-4">
                <span className="text-white text-sm font-semibold leading-tight">
                  {item.title}
                </span>
              </div>
            )}
          </motion.a>
        );
      })}
    </motion.div>
  );
};

export default ScrollColumn;
