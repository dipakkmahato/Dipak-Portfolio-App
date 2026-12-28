import { useEffect, useRef, useState } from "react";
import { FiDroplet, FiCheck } from "react-icons/fi";

const ACCENTS = [
  { id: "indigo", label: "Indigo", swatch: "#4f46e5" },
  { id: "emerald", label: "Emerald", swatch: "#059669" },
  { id: "rose", label: "Rose", swatch: "#e11d48" },
  { id: "amber", label: "Amber", swatch: "#d97706" },
  { id: "cyan", label: "Cyan", swatch: "#0891b2" },
];

const SURFACES = [
  { id: "slate", label: "Slate Dark", swatch: "#020617", isLight: false },
  { id: "obsidian", label: "Obsidian", swatch: "#09090b", isLight: false },
  { id: "midnight", label: "Midnight", swatch: "#0b132b", isLight: false },
  { id: "espresso", label: "Espresso", swatch: "#241612", isLight: false },
  { id: "light", label: "Light", swatch: "#f1f5f9", isLight: true },
];

const ACCENT_STORAGE_KEY = "portfolio-accent";
const SURFACE_STORAGE_KEY = "portfolio-surface";

export default function ThemeColorPicker() {
  const [open, setOpen] = useState(false);

  const [accent, setAccent] = useState(() => {
    if (typeof window === "undefined") return "indigo";
    return localStorage.getItem(ACCENT_STORAGE_KEY) || "indigo";
  });

  const [surface, setSurface] = useState(() => {
    if (typeof window === "undefined") return "slate";
    return localStorage.getItem(SURFACE_STORAGE_KEY) || "slate";
  });

  const wrapRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, accent);
    } catch {
      // ignore storage errors
    }
  }, [accent]);

  useEffect(() => {
    document.documentElement.dataset.surface = surface;
    try {
      localStorage.setItem(SURFACE_STORAGE_KEY, surface);
    } catch {
      // ignore storage errors
    }
  }, [surface]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Change theme colors"
        aria-expanded={open}
        title="Theme Colors"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-800 bg-slate-950/70 text-slate-200 transition-colors hover:border-(--accent-500) hover:text-(--accent-400) focus-visible:ring-2 focus-visible:ring-(--accent-ring) focus-visible:outline-none"
      >
        <FiDroplet className="h-4 w-4" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-60 mt-2.5 w-52 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl"
        >
          <div>
            <p className="mb-2 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
              Accent
            </p>
            <div className="grid grid-cols-5 gap-2">
              {ACCENTS.map((item) => {
                const active = accent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => setAccent(item.id)}
                    style={{ backgroundColor: item.swatch }}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white transition-transform hover:scale-110 ${
                      active
                        ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900"
                        : ""
                    }`}
                  >
                    {active && (
                      <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-2.5">
            <p className="mb-2 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
              Background
            </p>
            <div className="grid grid-cols-5 gap-2">
              {SURFACES.map((item) => {
                const active = surface === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => setSurface(item.id)}
                    style={{ backgroundColor: item.swatch }}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-700 transition-transform hover:scale-110 ${
                      item.isLight ? "text-slate-900" : "text-white"
                    } ${
                      active
                        ? "ring-2 ring-(--accent-400) ring-offset-2 ring-offset-slate-900"
                        : ""
                    }`}
                  >
                    {active && (
                      <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}