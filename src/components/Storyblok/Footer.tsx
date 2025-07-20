"use client";

import Image from "next/image";

import { storyblokEditable } from "@storyblok/react";
import Link from "next/link";
import { motion } from "framer-motion";

interface IFooterProps {
  blok: {
    logo: {
      filename: string;
      alt: string;
    };
    bgColor: "half" | "blue" | "white";
  };
}

export default function Footer({ blok }: IFooterProps) {
  const {
    logo: { alt, filename },
    bgColor,
  } = blok;

  const navLinks = [
    { href: "/", label: "Strona główna" },
    { href: "/o-nas", label: "O nas" },
    { href: "/oferta", label: "Oferta" },
    { href: "/dla-stomatologa", label: "Dla stomatologa" },
    { href: "/dla-technika", label: "Dla technika" },
    { href: "/kontakt", label: "Kontakt" },
    { href: "/zamowienie", label: "Zamów" },
  ];

  return (
    <section
      className="w-full flex justify-center items-center relative"
      {...storyblokEditable(blok)}
    >
      {bgColor === "half" && (
        <div className="absolute z-20 w-full left-0 top-1/2 content-[''] bg-secondary bg-color-half"></div>
      )}

      {bgColor === "blue" && (
        <div className="absolute z-20 w-full left-0 -top-12 content-[''] bg-secondary bg-color-full"></div>
      )}

      <motion.div
        className={`w-full h-full max-w-[1504px] ${
          bgColor === "white" && "mb-6 md:mb-9 lg:mb-12"
        } bg-white rounded-3xl z-30 overflow-hidden mx-6 md:mx-9 lg:mx-12 p-6 md:p-9 lg:p-12`}
        initial={{ y: 100 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <Image
            className="aspect-auto max-h-[30px] mb-5 md:mb-0"
            src={filename}
            alt={alt}
            width={140}
            height={36}
            priority
          />
          <div className="grid grid-cols-2 gap-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text hover:text-primary transition-colors duration-200 font-quicksand text-center md:text-left"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="w-full h-[1px] bg-primary my-5" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text font-quicksand font-semibold">
            Copyright © {new Date().getFullYear()}, Identestica
          </p>
          <p className="text-text">
            <Link
              href="/polityka-prywatnosci"
              className="text-primary font-quicksand font-bold"
            >
              Polityka prywatności
            </Link>{" "}
            i{" "}
            <Link
              href="/regulamin"
              className="text-primary font-quicksand font-bold"
            >
              regulamin
            </Link>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
