import { motion } from "framer-motion";
import { useMusicUI } from "@/context/MusicUIContext";
import { useEffect } from "react";

export default function Music() {
  const { setPlaying, setVisible } = useMusicUI();
  useEffect(() => {
    // On entry: stop audio & hide widget+   setPlaying(false)
    setVisible(false);
    // On exit: show widget again (doesn't auto-resume)
    return () => setVisible(true);
  }, [setPlaying, setVisible]);

  return (
    <section className="py-10 sm:py-16">
      <h2 className="font-display text-3xl text-gold mb-6">Music</h2>
      <p className="text-cream/90 mb-6">
        The floating player is disabled on this page. Tap play on Spotify below
        to keep the vibe going.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass rounded-2xl overflow-hidden max-w-xl mx-auto"
      >
        <iframe
          style={{ borderRadius: 12 }}
          src="https://open.spotify.com/embed/artist/1avZPanKkvgxlLypyfnFmX?utm_source=generator"
          width="100%"
          height="380"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="$lowbxrn on Spotify"
        ></iframe>
      </motion.div>
    </section>
  );
}
