"use client";

import Link from "next/link";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Header() {
  const { language } = useLanguage();

  return (
    <header className="bg-white pt-2.5">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col items-center py-3 space-y-3">
          {/* Logo - larger and centered */}
          <Link href="/" className="text-xl font-semibold tracking-tight leading-none hover:opacity-50 transition-opacity min-h-[44px] flex items-center">
            Studio Rukovanjski
          </Link>

          {/* Navigation - centered */}
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-base font-normal leading-none hover:opacity-50 transition-opacity min-h-[44px] flex items-center">
              {language === "hr" ? "Projekti" : "Projects"}
            </Link>
            <Link href="/about" className="text-base font-normal leading-none hover:opacity-50 transition-opacity min-h-[44px] flex items-center">
              {language === "hr" ? "Studio" : "Studio"}
            </Link>
            <Link href="/contact" className="text-base font-normal leading-none hover:opacity-50 transition-opacity min-h-[44px] flex items-center">
              {language === "hr" ? "Kontakt" : "Connect"}
            </Link>
          </nav>

          {/* Social icons + Language toggle - centered */}
          <div className="flex items-center gap-4 leading-none">
            <a
              href="https://www.linkedin.com/company/studiorukovanjski"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={20} />
            </a>
            <a
              href="https://www.facebook.com/studiorukovanjski"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Facebook"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://instagram.com/studiorukovanjski"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <LanguageToggle />
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex h-20 justify-between items-center">
          <nav className="flex items-center gap-8">
            <Link href="/" className="text-sm font-normal leading-none hover:opacity-50 transition-opacity">
              {language === "hr" ? "Projekti" : "Projects"}
            </Link>
            <Link href="/about" className="text-sm font-normal leading-none hover:opacity-50 transition-opacity">
              {language === "hr" ? "Studio" : "Studio"}
            </Link>
            <Link href="/contact" className="text-sm font-normal leading-none hover:opacity-50 transition-opacity">
              {language === "hr" ? "Kontakt" : "Connect"}
            </Link>
          </nav>

          <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center h-20">
            <Link href="/" className="text-lg font-semibold tracking-tight leading-none hover:opacity-50 transition-opacity">
              Studio Rukovanjski
            </Link>
          </div>

          <div className="flex items-center gap-6 leading-none">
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
      </div>
    </header>
  );
}
