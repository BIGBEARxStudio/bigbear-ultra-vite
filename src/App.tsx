import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import MusicWidget from "@/components/MusicWidget";
import Home from "@/routes/Home";
import Shop from "@/routes/Shop";
import Cart from "@/routes/Cart";
import Music from "@/routes/Music";
const pageVariants = {
  initial: { opacity: 0, y: 24, filter: "blur(4px)" },
  in: { opacity: 1, y: 0, filter: "blur(0px)" },
  out: { opacity: 0, y: -24, filter: "blur(4px)" },
};

export default function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen text-cream bg-base graffiti-accents">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="pt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/music" element={<Music />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <MusicWidget />
    </div>
  );
}
