"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasAcceptedCookies = localStorage.getItem("cookiesAccepted");
    if (!hasAcceptedCookies) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookiesRejected", "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Overlay that grays out and makes the page unclickable */}
          <div className="fixed inset-0 bg-black/50 z-[60]" />

          <motion.div
            className="fixed bottom-0 left-0 right-0 z-[70] flex justify-center items-center p-4 md:p-6"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="w-full max-w-[1504px] bg-white rounded-3xl shadow-lg p-6 md:p-8 flex flex-col justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-headline mb-2">Polityka cookies</h3>
                <p className="text-content text-sm md:text-base">
                  Nasza strona używa plików cookies, aby zapewnić najlepsze
                  doświadczenia. Kontynuując przeglądanie strony, zgadzasz się
                  na używanie plików cookies zgodnie z naszą{" "}
                  <Link
                    href="/polityka-prywatnosci"
                    className="text-primary font-quicksand font-bold"
                  >
                    polityką prywatności
                  </Link>
                  .
                </p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleAccept}
                  className="bg-primary text-white px-4 py-2 rounded-xl text-content cursor-pointer font-quicksand hover:bg-primary/90 transition-colors"
                >
                  Akceptuję
                </button>
                <button
                  onClick={handleReject}
                  className="border border-primary text-primary px-4 py-2 rounded-xl text-content cursor-pointer font-quicksand hover:bg-gray-50 transition-colors"
                >
                  Odrzucam
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
