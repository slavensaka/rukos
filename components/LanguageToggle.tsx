"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2 text-sm md:text-sm font-light leading-none items-center">
      <button
        onClick={() => setLanguage("hr")}
        className={`relative transition-opacity leading-none min-h-[44px] md:min-h-0 flex items-center px-1 ${
          language === "hr" ? "opacity-100" : "opacity-70 hover:opacity-85"
        }`}
        aria-label="Switch to Croatian"
        aria-pressed={language === "hr"}
      >
        HR
        {language === "hr" && (
          <motion.div
            layoutId="language-indicator"
            className="absolute -bottom-1 left-0 right-0 h-px bg-black"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </button>
      <span className="opacity-70 leading-none">/</span>
      <button
        onClick={() => setLanguage("en")}
        className={`relative transition-opacity leading-none min-h-[44px] md:min-h-0 flex items-center px-1 ${
          language === "en" ? "opacity-100" : "opacity-70 hover:opacity-85"
        }`}
        aria-label="Switch to English"
        aria-pressed={language === "en"}
      >
        EN
        {language === "en" && (
          <motion.div
            layoutId="language-indicator"
            className="absolute -bottom-1 left-0 right-0 h-px bg-black"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </button>
    </div>
  );
}
