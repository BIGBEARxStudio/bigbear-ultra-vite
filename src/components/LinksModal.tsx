import { AnimatePresence, motion } from "framer-motion";
import {
  BiLink,
  BiSpotify,
  BiLogoApple,
  BiLogoSoundcloud,
  BiLogoInstagram,
  BiLogoYoutube,
  BiLogoTwitter,
} from "react-icons/bi";

type LinkItem = { name: string; href: string; icon: JSX.Element };

export default function LinksModal({
  open,
  onClose,
  links,
  title = "$lowbxrn — all my links",
}: {
  open: boolean;
  onClose: () => void;
  links: LinkItem[];
  title?: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />
          <motion.div
            className="glass rounded-3xl w-full max-w-md relative text-cream"
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <h3 className="font-display text-xl text-gold">{title}</h3>
                <button
                  onClick={onClose}
                  className="rounded-xl px-3 py-1.5 border border-white/20 hover:bg-white/10"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {links.map((l) => (
                  <a
                    key={l.name}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 p-4 flex flex-col items-center text-center transition"
                  >
                    <div className="w-8 h-8 text-2xl text-gold">{l.icon}</div>
                    <span className="mt-2 text-xs text-cream/90 group-hover:text-cream">
                      {l.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
    