"use client";

import Link from "next/link";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Header() {
  const { language } = useLanguage();

  return (
    <header className="bg-white pt-2.5">
      <div className="container mx-auto px-6 lg:px-12 h-20 flex justify-between items-center">
        <nav className="flex items-center gap-8">
          <Link href="/" className="text-sm font-normal leading-none hover:opacity-50 transition-opacity">
            {language === "hr" ? "Projekti" : "Projects"}
          </Link>
          <Link href="/about" className="text-sm font-normal leading-none hover:opacity-50 transition-opacity">
            {language === "hr" ? "Studio" : "Studio"}
          </Link>
          <Link href="/about#contact" className="text-sm font-normal leading-none hover:opacity-50 transition-opacity">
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
    </header>
  );
}
