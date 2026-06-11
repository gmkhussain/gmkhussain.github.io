import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("individuals");

  return (
    <>
      {/* Announcement Banner */}
      <div className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-violet-600 text-white text-center text-xs sm:text-sm py-2 px-4 z-50 relative">
        <span>
          Looking for Remote Full Stack Roles &amp; Contract Gigs?{" "}
          <span className="inline-flex items-center gap-1 font-semibold cursor-pointer hover:underline">
            &gt;
          </span>
        </span>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 left-0 right-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-1.5 flex-shrink-0"
            >
              <span className="text-violet-600 text-xl font-bold">✦</span>
              <span className="text-gray-900 text-xl font-bold tracking-tight">DevMatch</span>
            </motion.div>

            {/* Desktop Center Nav */}
            <div className="hidden lg:flex items-center gap-0">
              <button
                onClick={() => setActiveTab("individuals")}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === "individuals"
                    ? "text-violet-600 border-violet-600"
                    : "text-gray-600 border-transparent hover:text-violet-600"
                }`}
              >
                For Developers
              </button>
              <button
                onClick={() => setActiveTab("businesses")}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === "businesses"
                    ? "text-violet-600 border-violet-600"
                    : "text-gray-600 border-transparent hover:text-violet-600"
                }`}
              >
                For Companies
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveTab("hire")}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === "hire"
                    ? "text-violet-600 border-violet-600"
                    : "text-gray-600 border-transparent hover:text-violet-600"
                }`}
              >
                Hire Devs
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Desktop Right Links + Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a href="#" className="text-sm text-gray-600 hover:text-violet-600 transition-colors">Projects</a>
              <a href="#" className="text-sm text-gray-600 hover:text-violet-600 transition-colors">Learn</a>
              <a href="#" className="text-sm text-gray-600 hover:text-violet-600 transition-colors">Payments</a>
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Sign In
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="px-5 py-2 text-sm font-medium text-white bg-violet-600 rounded-lg hover:bg-violet-700 transition-colors"
              >
                Create Account
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-4 pb-4 space-y-1"
            >
              {[
                { label: "For Developers", value: "individuals" },
                { label: "For Companies", value: "businesses" },
                { label: "Hire Devs", value: "hire" },
                { label: "Projects", value: "opps" },
                { label: "Learn", value: "hired" },
                { label: "Payments", value: "payments" },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value)}
                  className={`block w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === item.value
                      ? "bg-violet-50 text-violet-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 space-y-2 flex flex-col">
                <button className="w-full px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  Sign In
                </button>
                <button className="w-full px-4 py-2 text-sm font-medium text-white bg-violet-600 rounded-lg hover:bg-violet-700 transition-colors">
                  Create Account
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
