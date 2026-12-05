"use client";

import { useState, useEffect } from "react";

type ViewMode = "shelf" | "record" | "shelf-interactive";

interface ViewToggleProps {
  /** Default view mode */
  defaultMode?: ViewMode;
  /** Callback when view mode changes */
  onChange?: (mode: ViewMode) => void;
}

/**
 * View toggle component for switching between shelf, record wall, and interactive shelf views
 * Persists preference in localStorage
 */
export default function ViewToggle({
  defaultMode = "shelf",
  onChange,
}: ViewToggleProps) {
  const [mode, setMode] = useState<ViewMode>(defaultMode);
  const [mounted, setMounted] = useState(false);

  // Read from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("parfymer-view-mode");
      if (stored === "shelf" || stored === "record" || stored === "shelf-interactive") {
        setMode(stored as ViewMode);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const handleModeChange = (newMode: ViewMode) => {
    setMode(newMode);
    try {
      localStorage.setItem("parfymer-view-mode", newMode);
    } catch {
      // Ignore localStorage errors
    }
    onChange?.(newMode);
  };

  if (!mounted) {
    return (
      <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 p-1" role="group" aria-label="Visualização" aria-hidden="true">
        <button type="button" className="px-3 py-1.5 rounded-md text-sm font-medium text-gray-400 cursor-not-allowed" disabled>
          Lista
        </button>
        <button type="button" className="px-3 py-1.5 rounded-md text-sm font-medium text-gray-400 cursor-not-allowed" disabled>
          Estante
        </button>
        <button type="button" className="px-3 py-1.5 rounded-md text-sm font-medium text-gray-400 cursor-not-allowed" disabled>
          Discos
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 p-1" role="group" aria-label="Visualização">
      <button
        type="button"
        onClick={() => handleModeChange("shelf")}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          mode === "shelf"
            ? "bg-black text-white"
            : "text-gray-600 hover:text-black hover:bg-gray-100"
        }`}
        aria-pressed={mode === "shelf"}
      >
        Lista
      </button>
      <button
        type="button"
        onClick={() => handleModeChange("shelf-interactive")}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          mode === "shelf-interactive"
            ? "bg-black text-white"
            : "text-gray-600 hover:text-black hover:bg-gray-100"
        }`}
        aria-pressed={mode === "shelf-interactive"}
      >
        Estante
      </button>
      <button
        type="button"
        onClick={() => handleModeChange("record")}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          mode === "record"
            ? "bg-black text-white"
            : "text-gray-600 hover:text-black hover:bg-gray-100"
        }`}
        aria-pressed={mode === "record"}
      >
        Discos
      </button>
    </div>
  );
}