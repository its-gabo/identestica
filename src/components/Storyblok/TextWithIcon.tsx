"use client";

import Image from "next/image";
import { storyblokEditable } from "@storyblok/react";

import { Icon } from "@/components";

import { LucideIconNameType } from "@/types";
import { motion } from "framer-motion";

interface ITexWithIconProps {
  blok: {
    title: string;
    content: string;
    iconName: LucideIconNameType;
    image: {
      filename: string;
      alt: string;
    };
  };
}

export default function TexWithIcon({ blok }: ITexWithIconProps) {
  const { title, content, iconName, image } = blok;

  return (
    <motion.div
      className="flex flex-col gap-3 text-center items-center"
      {...storyblokEditable(blok)}
      initial={{ scale: 0.8 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.7 }}
    >
      {iconName && (
        <Icon
          iconName={iconName}
          strokeWidth={2}
          className="text-primary lg:w-9 lg:h-9 h-7 w-7"
        />
      )}
      {image?.filename && (
        <Image
          src={image.filename}
          alt={image.alt}
          height={50}
          width={150}
          className="text-primary lg:h-9 h-7 w-auto object-cover"
        />
      )}
      {title && (
        <h4 className="font-spartan font-medium text-lg md:text-2xl mt-2">
          {title}
        </h4>
      )}
      {content && <p className="font-spartan text-base">{content}</p>}
    </motion.div>
  );
}
