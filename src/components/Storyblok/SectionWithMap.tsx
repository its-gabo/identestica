"use client";

import { storyblokEditable } from "@storyblok/react";
import { Icon } from "@/components";
import { LucideIconNameType } from "@/types";
import { motion } from "framer-motion";

interface ISectionWithMapProps {
  blok: {
    bgColor: "white" | "half" | "blue";
    title: string;
    iconName: LucideIconNameType;
    headline: string;
    content: string;
    city: string;
    street: string;
    phone: string;
    map: string;
    mapPosition: "left" | "right";
  };
}

export default function SectionWithMap({ blok }: ISectionWithMapProps) {
  const {
    title,
    headline,
    content,
    mapPosition,
    iconName,
    street,
    city,
    phone,
    map,
    bgColor,
  } = blok;

  return (
    <section className="relative w-full">
      {bgColor === "half" && (
        <div className="absolute z-20 w-full left-0 top-1/2 content-[''] bg-secondary bg-color-half"></div>
      )}
      {bgColor === "blue" && (
        <div className="absolute z-20 w-full left-0 -top-12 content-[''] bg-secondary bg-color-full"></div>
      )}
      <motion.div
        className={`flex ${
          mapPosition == "left" && "flex-row-reverse"
        } w-[calc(100%-3rem)] md:w-[calc(100%-4.5rem)] lg:w-[calc(100%-6rem)] flex-col md:flex-row mx-auto justify-between max-w-[1504px] rounded-3xl  bg-white relative z-30 overflow-hidden md:max-h-[450px]`}
        {...storyblokEditable(blok)}
        initial={{ left: mapPosition === "left" ? "-25%" : "25%" }}
        whileInView={{ left: "0%" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="w-full md:w-1/2 p-6 md:p-9 lg:p-12 flex flex-col gap-4 z-20">
          {title && <h4 className="text-title">{title}</h4>}
          <div className="flex gap-2 items-center mb-4">
            {iconName && (
              <Icon
                iconName={iconName}
                strokeWidth={2}
                size={24}
                className="text-text"
              />
            )}
            <h3 className="text-headline text-text">{headline}</h3>
          </div>
          <p className="text-content text-text mb-4">{content}</p>
          {city && (
            <div className="flex gap-3 items-center">
              <Icon
                iconName="Building2"
                strokeWidth={2}
                size={24}
                className="text-primary"
              />
              <p className="text-content text-text">{city}</p>
            </div>
          )}
          {street && (
            <div className="flex gap-3 items-center">
              <Icon
                iconName="MapPin"
                strokeWidth={2}
                size={24}
                className="text-primary"
              />
              <p className="text-content text-text">{street}</p>
            </div>
          )}
          {phone && (
            <div className="flex gap-3 items-center">
              <Icon
                iconName="Phone"
                strokeWidth={2}
                size={24}
                className="text-primary"
              />
              <p className="text-content text-text">{phone}</p>
            </div>
          )}
        </div>
        <div
          className="w-full md:w-1/2 min-h-[300px]"
          dangerouslySetInnerHTML={{ __html: map }}
        />
      </motion.div>
    </section>
  );
}
