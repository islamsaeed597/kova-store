import React, { useState } from "react";
import { X, Ruler } from "lucide-react";

const SIZE_DATA = {
  cm: [
    { size: "XS", chest: "86–91", waist: "71–76", hip: "86–91", shoulder: "43" },
    { size: "S", chest: "91–96", waist: "76–81", hip: "91–96", shoulder: "45" },
    { size: "M", chest: "96–102", waist: "81–86", hip: "96–102", shoulder: "47" },
    { size: "L", chest: "102–108", waist: "86–92", hip: "102–108", shoulder: "49" },
    { size: "XL", chest: "108–114", waist: "92–98", hip: "108–114", shoulder: "51" },
  ],
  in: [
    { size: "XS", chest: "34–36", waist: "28–30", hip: "34–36", shoulder: "16.9" },
    { size: "S", chest: "36–38", waist: "30–32", hip: "36–38", shoulder: "17.7" },
    { size: "M", chest: "38–40", waist: "32–34", hip: "38–40", shoulder: "18.5" },
    { size: "L", chest: "40–42.5", waist: "34–36", hip: "40–42.5", shoulder: "19.3" },
    { size: "XL", chest: "42.5–45", waist: "36–38.5", hip: "42.5–45", shoulder: "20.1" },
  ],
};

const SizeGuideModal = ({ open, onClose }) => {
  const [unit, setUnit] = useState("cm");
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-[var(--bg)] border border-[var(--border)] p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
              <Ruler className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Atelier Fit Guide</span>
            </div>
            <h3 className="font-display text-3xl mt-1">Size & Measurements</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs text-[var(--muted)] max-w-sm">
            KOVA tailoring is cut for a relaxed architectural drape. Take your
            regular size, or size down for a closer fit.
          </p>
          <div className="inline-flex border border-[var(--border)]">
            <button
              type="button"
              onClick={() => setUnit("cm")}
              className={`px-3 py-1 font-mono-num text-xs cursor-pointer ${
                unit === "cm"
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--muted)]"
              }`}
            >
              CM
            </button>
            <button
              type="button"
              onClick={() => setUnit("in")}
              className={`px-3 py-1 font-mono-num text-xs cursor-pointer ${
                unit === "in"
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--muted)]"
              }`}
            >
              IN
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] text-[11px] uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3 px-4 font-medium">Size</th>
                <th className="py-3 px-4 font-medium">Chest ({unit})</th>
                <th className="py-3 px-4 font-medium">Waist ({unit})</th>
                <th className="py-3 px-4 font-medium">Hip ({unit})</th>
                <th className="py-3 px-4 font-medium">Shoulder ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] font-mono-num">
              {SIZE_DATA[unit].map((row) => (
                <tr key={row.size} className="hover:bg-[var(--surface)]">
                  <td className="py-3 px-4 font-bold">{row.size}</td>
                  <td className="py-3 px-4">{row.chest}</td>
                  <td className="py-3 px-4">{row.waist}</td>
                  <td className="py-3 px-4">{row.hip}</td>
                  <td className="py-3 px-4">{row.shoulder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
