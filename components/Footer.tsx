"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-gray-200 py-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="text-xs text-gray-600">
              ©{currentYear} Studio Rukovanjski / {language === "hr" ? "Sva prava pridržana" : "All rights reserved"}
            </span>
            <a
              href="https://www.linkedin.com/company/studiorukovanjski"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={14} />
            </a>
            <a
              href="https://www.facebook.com/studiorukovanjski"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity"
              aria-label="Facebook"
            >
              <FaFacebookF size={14} />
            </a>
            <a
              href="https://instagram.com/studiorukovanjski"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity"
              aria-label="Instagram"
            >
              <FaInstagram size={14} />
            </a>
          </div>
          <button
            onClick={scrollToTop}
            className="w-16 h-16 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors flex items-center justify-center"
            aria-label={language === "hr" ? "Natrag na vrh" : "Back to top"}
          >
            <FaArrowUp size={24} style={{ color: '#7A7A7A', transform: 'scaleY(1.3) scaleX(0.85)' }} />
          </button>
        </div>
      </div>
    </footer>
  );
}
