import { motion } from "framer-motion";

const users = [
  {
    name: "Alex Turner",
    role: "Full Stack Engineer",
    avatar: "https://i.pravatar.cc/80?u=alexturner",
  },
  {
    name: "Priya Mehta",
    role: "React Developer",
    avatar: "https://i.pravatar.cc/80?u=priyamehta",
  },
  {
    name: "Jake Wilson",
    role: "Backend Engineer",
    avatar: "https://i.pravatar.cc/80?u=jakewilson",
  },
  {
    name: "Sara Chen",
    role: "DevOps Engineer",
    avatar: "https://i.pravatar.cc/80?u=sarachen",
  },
  {
    name: "Omar Farooq",
    role: "Node.js Developer",
    avatar: "https://i.pravatar.cc/80?u=omarfarooq",
  },
];

const SocialProof = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 flex flex-col items-center">
        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-gray-400 text-center mb-8"
        >
          Trusted by 11,000+ developers and engineers worldwide
        </motion.p>

        {/* Avatars row */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {users.map((user, i) => (
            <motion.div
              key={user.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-violet-100 shadow-sm">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-gray-800 leading-tight">{user.name}</p>
                <p className="text-[10px] text-gray-400">{user.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
