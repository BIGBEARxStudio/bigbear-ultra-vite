import { NavLink, useLocation } from "react-router-dom";
import ThemeSwitch from "./ThemeSwitch";
import { motion } from "framer-motion";
import { useMemo } from "react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/music", label: "Music" },
  { to: "/cart", label: "Cart" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const active = useMemo(() => pathname, [pathname]);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <nav className="glass shadow-glass rounded-2xl px-3 sm:px-5 py-2 flex items-center gap-3 sm:gap-5">
        <NavLink to="/" className="flex items-center gap-2 group">
          <img src="/assets/logo.svg" className="h-8 w-8" alt="BigBear" />
          <span className="font-display tracking-wide text-cream group-hover:text-gold transition-colors hidden sm:inline">
            BIGBEAR
          </span>
        </NavLink>

        <div className="flex items-center gap-2 sm:gap-3 ml-2 sm:ml-6">
          {navItems.map((item) => (
            <motion.div key={item.to} whileHover={{ y: -2 }}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `px-2 sm:px-3 py-1 rounded-xl text-sm transition ${
                    isActive
                      ? "bg-white/10 text-gold"
                      : "text-cream hover:bg-white/10 hover:text-gold"
                  } ${item.disabled ? "opacity-50 pointer-events-none" : ""}`
                }
              >
                {item.label}
              </NavLink>
            </motion.div>
          ))}
        </div>
        {/* 
        <div className="ml-2 sm:ml-6">
          <ThemeSwitch />
        </div> */}
      </nav>
    </div>
  );
}
