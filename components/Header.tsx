"use client";

import Link from "next/link";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Header() {
  const { language } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 lg:px-12 py-5 flex justify-between items-center">
        <nav className="flex items-center gap-8">
          <Link href="/" className="text-sm font-normal hover:opacity-50 transition-opacity">
            {language === "hr" ? "Brendovi" : "Brands"}
          </Link>
          <Link href="/about" className="text-sm font-normal hover:opacity-50 transition-opacity">
            {language === "hr" ? "Studio" : "Studio"}
          </Link>
          <Link href="/about#contact" className="text-sm font-normal hover:opacity-50 transition-opacity">
            {language === "hr" ? "Kontakt" : "Connect"}
          </Link>
        </nav>

        <div className="absolute left-1/2 transform -translate-x-1/2">
          <Link href="/" className="text-lg font-semibold tracking-tight hover:opacity-50 transition-opacity">
            Studio Rukovanjski
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/company/studiorukovanjski"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-50 transition-opacity"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={16} />
          </a>
          <a
            href="https://www.facebook.com/studiorukovanjski"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-50 transition-opacity"
            aria-label="Facebook"
          >
            <FaFacebookF size={16} />
          </a>
          <a
            href="https://instagram.com/studiorukovanjski"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-50 transition-opacity"
            aria-label="Instagram"
          >
            <FaInstagram size={16} />
          </a>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
