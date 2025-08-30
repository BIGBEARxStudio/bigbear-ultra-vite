import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import LinksModal from "./LinksModal";
import { useMusicUI } from "@/context/MusicUIContext";
// optional: use an icon (react-icons is already recommended in earlier steps)
// import { BiLink } from 'react-icons/bi'

const links = [
  { name: "All Links", href: "https://linktr.ee/slowbxrn" },
  { name: "Spotify", href: "https://open.spotify.com/artist/xxxx" },
  { name: "Apple Music", href: "https://music.apple.com/artist/xxxx" },
  { name: "SoundCloud", href: "https://soundcloud.com/xxxx" },
  { name: "Instagram", href: "https://instagram.com/xxxx" },
  { name: "YouTube", href: "https://youtube.com/@xxxx" },
  { name: "X / Twitter", href: "https://x.com/xxxx" },
];

export default function MusicWidget() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { playing, setPlaying, visible } = useMusicUI();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    playing ? a.play().catch(() => {}) : a.pause();
  }, [playing]);

  if (!visible) return null;

  return (
    <>
      {/* ----- Full widget (desktop / tablet) ----- */}
      <motion.div
        initial={{ x: 24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="fixed bottom-6 right-6 z-50 hidden sm:flex flex-col items-end gap-2"
      >
        <button
          onClick={() => setOpen(true)}
          className="glass rounded-xl px-4 py-2 text-sm font-display text-gold hover:text-cream hover:bg-white/10 transition"
          aria-label="Open $lowbxrn links"
        >
          $lowbxrn — all my links
        </button>

        <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="rounded-full w-10 h-10 grid place-content-center border border-white/20 hover:bg-white/10 transition"
            aria-label="Play or pause"
          >
            {playing ? "⏸" : "▶️"}
          </button>
          <div className="text-xs sm:text-sm">
            <div className="font-display text-gold">Now Playing</div>
            <div className="text-cream/90">$lowbxrn — BigBear Sessions</div>
          </div>
          <audio ref={audioRef} loop src="/assets/slowbxrn-sample.mp3" />
        </div>
      </motion.div>

      {/* ----- Compact trigger (mobile) — opposite side ----- */}
      <motion.div
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="fixed bottom-6 left-6 z-50 flex sm:hidden"
      >
        <button
          onClick={() => setOpen(true)}
          className="glass rounded-full w-12 h-12 grid place-content-center border border-white/20 hover:bg-white/10 active:scale-95 transition bb-pulse"
          aria-label="Open $lowbxrn links"
          title="$lowbxrn — links"
        >
          {/* Use an icon if you installed react-icons; fallback to emoji */}
          {/* <BiLink className="text-gold text-xl" /> */}
          <span className="text-gold text-lg">🔗</span>
        </button>
      </motion.div>

      {/* Modal shared by both triggers */}
      <LinksModal open={open} onClose={() => setOpen(false)} links={links} />
    </>
  );
}
