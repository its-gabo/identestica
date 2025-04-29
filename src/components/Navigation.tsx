"use client";

import Link from "next/link";
import Image from "next/image";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Strona główna" },
    { href: "/o-nas", label: "O nas" },
    { href: "/oferta", label: "Oferta" },
    { href: "/realizacje", label: "Realizacje" },
    { href: "/kontakt", label: "Kontakt" },
    { href: "/zamowienie", label: "Zamów" },
  ];

  return (
    <header className="w-full absolute mt-6 md:mt-9 lg:mt-12 z-40">
      <nav className="max-w-[1504px] mx-auto px-6 md:px-9 lg:px-12">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Identestica Logo"
                width={150}
                height={40}
                priority
              />
            </Link>
          </div>

          <div className="flex-shrink-0 grow hidden md:flex justify-end items-center gap-[3%] lg:gap-[5%] pt-[14px] ">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-quicksand text-white hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden p-2 hover:bg-gray-800 rounded-full transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={28} color="#fff" />
          </button>
        </div>

        <div
          className={`fixed top-0 right-0 h-full w-3/4 sm:w-[60%] bg-white transform transition-transform duration-300 ease-in-out md:hidden ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-6">
            <Image
              className="pb-2"
              src="/logo.png"
              alt="Identestica Logo"
              width={140}
              height={36}
              priority
            />
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>
          <div className="flex flex-col gap-4 p-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text hover:text-primary transition-colors duration-200 font-quicksand"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div
          className={`fixed inset-y-0 left-0 w-1/4 sm:w-[40%] md:hidden ${
            isMenuOpen ? "block" : "hidden"
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
      </nav>
    </header>
  );
}
