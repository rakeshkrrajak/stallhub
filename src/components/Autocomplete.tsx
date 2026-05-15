"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface AutocompleteProps {
  name: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
  suggestions: string[];
  fetchSuggestions?: (query: string) => Promise<string[]>;
  className?: string;
  error?: boolean;
  accentColor?: "orange" | "green";
}

export default function Autocomplete({
  name,
  placeholder,
  value,
  onChange,
  onFocus,
  suggestions: staticSuggestions,
  fetchSuggestions,
  className = "",
  error = false,
  accentColor = "orange",
}: AutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [filtered, setFiltered] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ringColor = accentColor === "green" ? "focus:ring-green-500 focus:border-green-500" : "focus:ring-orange-500 focus:border-orange-500";

  const filterLocal = useCallback(
    (query: string) => {
      if (!query || query.length < 2) return [];
      const q = query.toLowerCase();
      return staticSuggestions
        .filter((s) => s.toLowerCase().includes(q))
        .slice(0, 8);
    },
    [staticSuggestions]
  );

  useEffect(() => {
    if (!value || value.length < 2) {
      setFiltered([]);
      setOpen(false);
      return;
    }

    const localResults = filterLocal(value);

    if (fetchSuggestions) {
      setFiltered(localResults);
      if (localResults.length > 0) setOpen(true);

      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(async () => {
        try {
          const remote = await fetchSuggestions(value);
          const merged = [...new Set([...localResults, ...remote])].slice(0, 8);
          setFiltered(merged);
          if (merged.length > 0) setOpen(true);
        } catch {
          // keep local results on error
        }
      }, 350);
    } else {
      setFiltered(localResults);
      setOpen(localResults.length > 0);
    }

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [value, filterLocal, fetchSuggestions]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(suggestion: string) {
    onChange(suggestion);
    setOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open || filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i < filtered.length - 1 ? i + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i > 0 ? i - 1 : filtered.length - 1));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(filtered[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={wrapperRef} className="relative">
      <input
        name={name}
        type="text"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => {
          onFocus?.();
          if (filtered.length > 0) setOpen(true);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
          error ? "border-red-500/60" : "border-white/10"
        } ${ringColor} focus:ring-2 outline-none transition-all text-white placeholder-zinc-600 ${className}`}
      />
      {open && filtered.length > 0 && (
        <ul className="absolute z-50 mt-1 w-full max-h-48 overflow-y-auto rounded-xl border border-white/10 bg-zinc-900/95 backdrop-blur-lg shadow-2xl">
          {filtered.map((item, i) => (
            <li
              key={item}
              onMouseDown={() => handleSelect(item)}
              className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${
                i === activeIndex
                  ? accentColor === "green"
                    ? "bg-green-500/20 text-green-300"
                    : "bg-orange-500/20 text-orange-300"
                  : "text-zinc-300 hover:bg-white/5"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
