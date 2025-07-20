"use client";

import Image from "next/image";

import {
  ISbRichtext,
  renderRichText,
  storyblokEditable,
} from "@storyblok/react";

import { Icon } from "@/components";

import { LucideIconNameType } from "@/types";
import Link from "next/link";
import { motion } from "framer-motion";

interface ISectionWithImageProps {
  blok: {
    bgColor: "white" | "half" | "blue";
    title: string;
    iconName: LucideIconNameType;
    headline: string;
    content: ISbRichtext;
    imagePosition: "left" | "right";
    buttonText?: string;
    buttonLink?: string;
    image: {
      filename: string;
      alt: string;
    };
    imageToBg: boolean;
    isInside: boolean;
  };
}

export default function SectionWithImage({ blok }: ISectionWithImageProps) {
  const {
    title,
    headline,
    content,
    imagePosition,
    image: { filename: imageUrl, alt: imageAlt },
    iconName,
    imageToBg,
    isInside,
    buttonText,
    buttonLink,
    bgColor,
  } = blok;

  return (
    <section className="relative">
      {bgColor === "half" && (
        <div className="absolute z-20 w-full left-0 top-1/2 content-[''] bg-secondary bg-color-half"></div>
      )}
      {bgColor === "blue" && (
        <div className="absolute z-20 w-full left-0 -top-12 content-[''] bg-secondary bg-color-full"></div>
      )}
      <motion.div
        className={`flex ${imagePosition == "left" && "flex-row-reverse"} ${
          !isInside && "mx-6 md:mx-9 lg:mx-12"
        } justify-between max-w-[1504px] rounded-3xl  bg-white relative z-30 overflow-hidden`}
        {...storyblokEditable(blok)}
        initial={{ left: imagePosition === "left" ? "-25%" : "25%" }}
        whileInView={{ left: "0%" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="md:w-[70%] lg:w-[65%] p-6 md:p-9 lg:p-12 flex flex-col gap-4 z-20">
          {title && <h4 className="text-title">{title}</h4>}
          <div className="flex gap-2 items-center mb-4">
            {iconName && (
              <Icon
                iconName={iconName}
                strokeWidth={2}
                size={24}
                className={`${
                  imageToBg ? "text-white md:text-text" : "text-text"
                }`}
              />
            )}
            <h3
              className={`text-headline ${
                imageToBg && "text-white md:text-text"
              }`}
            >
              {headline}
            </h3>
          </div>
          <div
            className={`text-content section-content-text ${
              imageToBg && "text-white md:text-text"
            }`}
            dangerouslySetInnerHTML={{ __html: renderRichText(content) ?? "" }}
          ></div>

          {buttonText && buttonLink && (
            <Link href={buttonLink}>
              <button className="bg-primary text-white px-6 py-3 rounded-xl text-content mt-4 cursor-pointer">
                {buttonText}
              </button>
            </Link>
          )}
        </div>
        <div
          className={`md:w-[30%] lg:w-[35%] ${
            imageToBg
              ? `md:relative absolute w-full h-full md:h-auto inset-0`
              : `hidden md:block relative w-full`
          }`}
        >
          <Image
            className="select-none object-cover h-full w-full z-0"
            src={imageUrl}
            alt={imageAlt}
            width={1000}
            height={1000}
          />
          <div
            className={`${
              imageToBg
                ? `md:inset-0 md:absolute content-[''] -translate-y-full md:translate-0 bg-gradient-to-l from-black/50 to-black/70 md:from-black/20 md:to-black/20 z-10 md:w-full h-full`
                : `inset-0 absolute content-[''] bg-black/20 z-10 w-full h-full`
            }`}
          ></div>
        </div>
      </motion.div>
    </section>
  );
}
