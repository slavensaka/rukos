"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2 text-sm font-light">
      <button
        onClick={() => setLanguage("hr")}
        className={`relative px-2 py-1 transition-opacity ${
          language === "hr" ? "opacity-100" : "opacity-40 hover:opacity-60"
        }`}
      >
        HR
        {language === "hr" && (
          <motion.div
            layoutId="language-indicator"
            className="absolute bottom-0 left-0 right-0 h-px bg-black"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </button>
      <span className="opacity-40">/</span>
      <button
        onClick={() => setLanguage("en")}
        className={`relative px-2 py-1 transition-opacity ${
          language === "en" ? "opacity-100" : "opacity-40 hover:opacity-60"
        }`}
      >
        EN
        {language === "en" && (
          <motion.div
            layoutId="language-indicator"
            className="absolute bottom-0 left-0 right-0 h-px bg-black"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </button>
    </div>
  );
}
