"use client";

import Image from "next/image";

import { storyblokEditable } from "@storyblok/react";
import { ContactForm } from "@/components/forms";
import { motion } from "framer-motion";

interface IContactFormProps {
  blok: {
    title: string;
    headline: string;
    image: {
      filename: string;
      alt: string;
    };
    bgColor: "half" | "blue" | "white";
  };
}

export default function Contact({ blok }: IContactFormProps) {
  const {
    title,
    headline,
    image: { filename: imageSrc, alt },
    bgColor,
  } = blok;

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
        className="w-[calc(100%-3rem)] md:w-[calc(100%-4.5rem)] lg:w-[calc(100%-6rem)] max-w-[1504px] mx-auto bg-white rounded-3xl flex flex-row-reverse z-50 overflow-hidden"
        initial={{ y: 100 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="md:w-[70%] lg:w-[65%] p-6 md:p-9 lg:p-12 flex flex-col z-20 w-full">
          <div className={`${(title || headline) && "mb-6"}`}>
            {title && (
              <h2 className="text-title mb-4 text-center md:text-left">
                {title}
              </h2>
            )}
            {headline && (
              <h3 className="text-headline text-center md:text-left">
                {headline}
              </h3>
            )}
          </div>
          <ContactForm />
        </div>
        <div className="md:w-[30%] lg:w-[35%] hidden md:block relative text-sm md:text-base">
          <Image
            className="select-none object-cover h-full w-full z-0 bg-center"
            src={imageSrc}
            alt={alt}
            width={1000}
            height={1000}
          />
          <div className="absolute z-10 w-full left-0 top-0 h-full content-[''] bg-black/30"></div>
        </div>
      </motion.div>
    </section>
  );
}
