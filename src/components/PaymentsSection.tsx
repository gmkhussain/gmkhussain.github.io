import { motion } from "framer-motion";
import { CreditCard, ArrowDownLeft, X } from "lucide-react";

const PaymentsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

          {/* Left: Wallet mockup */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 relative flex justify-center"
          >
            <div className="relative w-72">
              {/* Notification pill */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -top-6 right-0 bg-white shadow-lg rounded-full px-3 py-1.5 flex items-center gap-2 text-xs z-10 border border-gray-100"
              >
                <img src="https://i.pravatar.cc/24?u=acmecorp" alt="Acme" className="w-5 h-5 rounded-full" />
                <span className="text-gray-700 font-medium">Acme Corp paid you</span>
                <span className="text-green-600 font-bold">$1,389</span>
              </motion.div>

              {/* Main wallet card */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                {/* Header */}
                <div className="bg-violet-600 px-4 py-3 flex items-center gap-2">
                  <span className="text-white text-xs font-bold">✦ Dev Wallet</span>
                </div>

                {/* Balance */}
                <div className="px-5 py-4">
                  <p className="text-xs text-gray-400 mb-1">Total Balance</p>
                  <p className="text-3xl font-bold text-gray-900">$12,386</p>

                  {/* No hidden charges badge */}
                  <div className="mt-3 inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-green-100">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                    No hidden charges
                  </div>

                  {/* Withdraw button */}
                  <button className="mt-4 w-full py-2 bg-violet-600 text-white text-sm font-semibold rounded-lg hover:bg-violet-700 transition-colors">
                    Withdraw
                  </button>
                </div>

                {/* Transaction */}
                <div className="px-5 pb-4">
                  <div className="bg-amber-50 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0">
                      <ArrowDownLeft className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800">Received</p>
                      <p className="text-[10px] text-gray-500">You have withdrawn $3,340</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex-1 max-w-sm"
          >
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center">
                <CreditCard className="w-3 h-3 text-violet-600" />
              </div>
              <span className="text-xs font-semibold text-violet-600 uppercase tracking-wide">
                Payments
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-snug">
              Get Paid with{" "}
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
                Ease
              </span>
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Invoice global clients with zero hassle. DevMatch's dev wallet handles
              multi-currency payments, transparent fees &amp; instant withdrawals —
              so you stay focused on shipping code, not chasing invoices.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-colors text-sm shadow"
            >
              Receive Now
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsSection;
