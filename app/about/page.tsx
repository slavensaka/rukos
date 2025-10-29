"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";

export default function About() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const content = {
    hr: {
      title: "Studio",
      paragraphs: [
        "Studio Rukovanjski je nezavisni grafički dizajn studio sa sjedištem u Hrvatskoj.",
        "Specijalizirani smo za vizualne identitete, dizajn ambalaže i editorial dizajn.",
        "Naš pristup temelji se na minimalizmu, funkcionalnosti i pažnji prema detaljima.",
        "Surađujemo s klijentima širom regije na projekcima različitih razmjera i potreba."
      ],
      contact: "Kontakt",
      nameLabel: "Ime *",
      emailLabel: "Email Adresa *",
      messageLabel: "Poruka *",
      submitButton: "Pošalji",
      submittingButton: "Šaljem...",
      thankYou: "Hvala! Molimo pričekajte do 48 sati za odgovor. :)",
      errorMessage: "Nešto je pošlo po krivu. Molimo pokušajte ponovno."
    },
    en: {
      title: "Studio",
      paragraphs: [
        "Studio Rukovanjski is an independent graphic design studio based in Croatia.",
        "We specialize in visual identities, packaging design, and editorial design.",
        "Our approach is rooted in minimalism, functionality, and attention to detail.",
        "We collaborate with clients across the region on projects of various scales and needs."
      ],
      contact: "Connect",
      nameLabel: "Name *",
      emailLabel: "Email Address *",
      messageLabel: "Message *",
      submitButton: "Submit",
      submittingButton: "Submitting...",
      thankYou: "Thank you! Please allow up to 48 hours for reply. :)",
      errorMessage: "Something went wrong. Please try again."
    }
  };

  const current = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("https://formspree.io/f/mjkpwjog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setError(current.errorMessage);
      }
    } catch (err) {
      setError(current.errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-normal mb-12 text-center">
            {current.title}
          </h1>
          <div className="space-y-4 text-sm leading-relaxed text-center">
            {current.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div id="contact" className="mt-20 pt-12 border-t border-gray-200">
            <h2 className="text-xl font-normal mb-8 text-center">
              {current.contact}
            </h2>

            {isSubmitted ? (
              <div className="text-sm mb-8">
                {current.thankYou}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-3">
                    {error}
                  </div>
                )}
                <div>
                  <label htmlFor="name" className="block text-sm mb-2">
                    {current.nameLabel}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm mb-2">
                    {current.emailLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm mb-2">
                    {current.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-black text-white text-sm font-normal hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? current.submittingButton : current.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
