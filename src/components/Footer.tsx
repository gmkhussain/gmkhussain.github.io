import { motion } from "framer-motion";
import { Twitter, Instagram, Facebook, Youtube, Linkedin } from "lucide-react";

const forIndividuals = [
  { label: "Dev Portfolio", href: "#" },
  { label: "GitHub Integration", href: "#" },
  { label: "Project Showcase", href: "#" },
  { label: "Job Board", href: "#" },
];

const forBusinesses = [
  { label: "Hire Engineers", href: "#" },
  { label: "Tech Screening", href: "#" },
  { label: "Team Dashboard", href: "#" },
  { label: "Case Studies", href: "#" },
];

const linkstarLinks = [
  { label: "Contact Us", href: "#" },
  { label: "News & Policies", href: "#" },
];

const socialIcons = [
  { Icon: Twitter, label: "Twitter", href: "#" },
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Facebook, label: "Facebook", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
  { Icon: Linkedin, label: "LinkedIn", href: "#" },
];

const teamAvatars = [
  "https://i.pravatar.cc/36?u=ft1",
  "https://i.pravatar.cc/36?u=ft2",
  "https://i.pravatar.cc/36?u=ft3",
  "https://i.pravatar.cc/36?u=ft4",
  "https://i.pravatar.cc/36?u=ft5",
];

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">

          {/* Logo col */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="text-violet-600 font-black text-lg">✦</span>
              <span
                className="text-gray-900 font-black text-xl tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                DevStars
              </span>
            </div>
            <p className="text-[11px] text-gray-400">
              Developers now partner{" "}
              <a href="#" className="text-violet-600 hover:underline font-medium">
                DevMatch →
              </a>
            </p>
          </div>

          {/* For Individuals */}
          <div>
            <h4 className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-wide">
              For Developers
            </h4>
            <ul className="space-y-2">
              {forIndividuals.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs text-gray-500 hover:text-violet-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* For Businesses */}
          <div>
            <h4 className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-wide">
              For Companies
            </h4>
            <ul className="space-y-2">
              {forBusinesses.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs text-gray-500 hover:text-violet-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* DevStars */}
          <div>
            <h4 className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-wide">
              DevStars
            </h4>
            <ul className="space-y-2">
              {linkstarLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs text-gray-500 hover:text-violet-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: tagline + avatars + socials */}
          <div>
            <p className="text-xs font-bold text-gray-800 mb-3 leading-snug">
              Engineers first and Commission free. Forever.
            </p>

            {/* Stacked avatars */}
            <div className="flex -space-x-2 mb-4">
              {teamAvatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`team-${i}`}
                  className="w-7 h-7 rounded-full ring-2 ring-white object-cover"
                />
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2 flex-wrap">
              {socialIcons.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-violet-100 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-gray-600" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-100 pt-5 text-center">
          <p className="text-[11px] text-gray-400">
            © DevMatch 2024 · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
