import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { savePreorder } from "@/lib/db";
import { useCart } from "@/context/CartContext";

type Props = {
  open: boolean;
  onClose: () => void;
  product: { id: string; name: string; price: number; image: string } | null;
};

const sizes: Array<"S" | "M" | "L" | "XL" | "XXL"> = [
  "S",
  "M",
  "L",
  "XL",
  "XXL",
];

export default function PreorderModal({ open, onClose, product }: Props) {
  const { addItem } = useCart();
  const [size, setSize] = useState<"S" | "M" | "L" | "XL" | "XXL">("M");
  const [qty, setQty] = useState(1);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  {
    ok && (
      <div className="mt-3 text-green-400 text-sm">
        Preorder saved — status: <span className="text-cream">pending</span>.
        We’ll confirm payment soon.
      </div>
    );
  }
  // Focus trap & scroll lock for modal-only interaction
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus first focusable
    const focusables = () => {
      if (!dialogRef.current) return [] as HTMLElement[];
      return Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled"));
    };
    const first = focusables()[0];
    first?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const els = focusables();
        if (els.length === 0) return;
        const current = document.activeElement as HTMLElement;
        const idx = els.indexOf(current);
        if (e.shiftKey) {
          if (idx === 0 || idx === -1) {
            e.preventDefault();
            els[els.length - 1].focus();
          }
        } else {
          if (idx === els.length - 1) {
            e.preventDefault();
            els[0].focus();
          }
        }
      }
    };
    document.addEventListener("keydown", handleKey, true);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey, true);
    };
  }, [open, onClose]);

  const handleSubmit = async () => {
    if (!product) return;
    setLoading(true);
    setError(null);
    try {
      await savePreorder({
        hoodie_id: product.id,
        size,
        quantity: qty,
        phone_number: phone,
      });
      setOk(true);
    } catch (e: any) {
      setError(e?.message || "Failed to save preorder.");
    } finally {
      addItem({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        size,
        quantity: qty,
      });
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && product && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden={false}
        >
          {/* Backdrop blocks interaction; click does NOT close (modal-only mode) */}
          <div className="absolute inset-0 bg-black/70 pointer-events-auto" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Preorder BigBear hoodie"
            className="glass rounded-3xl w-full max-w-md relative pointer-events-auto"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
          >
            <div className="p-5 sm:p-6">
              <div className="flex gap-4 items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 object-contain rounded-xl bg-white/5"
                />
                <div>
                  <div className="font-display text-xl text-cream">
                    {product.name}
                  </div>
                  <div className="text-gold">R {product.price.toFixed(2)}</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-cream/80">Size</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(["S", "M", "L", "XL", "XXL"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`px-3 py-1.5 rounded-xl border ${
                          size === s
                            ? "border-gold text-gold"
                            : "border-white/20 text-cream hover:border-gold/50"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-cream/80">Quantity</label>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-lg border border-white/20 hover:bg-white/10"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center">{qty}</span>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      className="w-8 h-8 rounded-lg border border-white/20 hover:bg-white/10"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="text-sm text-cream/80">Phone number</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+27 6X XXX XXXX"
                  className="mt-2 w-full px-3 py-2 rounded-xl bg-white/5 border border-white/20 focus:border-gold outline-none"
                />
              </div>

              {error && (
                <div className="mt-3 text-red-400 text-sm">{error}</div>
              )}
              {ok && (
                <div className="mt-3 text-green-400 text-sm">
                  Saved! Added to cart.
                </div>
              )}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={onClose}
                  className="px-3 py-2 rounded-xl border border-white/20 hover:bg-white/10"
                >
                  Close
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-4 py-2 rounded-xl bg-gold text-base font-medium hover:opacity-90 disabled:opacity-60"
                >
                  {loading ? "Saving…" : "Preorder"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
