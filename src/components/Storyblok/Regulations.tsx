"use client";

import {
  storyblokEditable,
  renderRichText,
  ISbRichtext,
} from "@storyblok/react";
import { motion } from "framer-motion";

interface IContactFormProps {
  blok: {
    content: ISbRichtext;
  };
}

export default function Regulations({ blok }: IContactFormProps) {
  const { content } = blok;

  return (
    <section
      className="w-full flex justify-center items-center relative"
      {...storyblokEditable(blok)}
    >
      <motion.div
        className="w-[calc(100%-3rem)] md:w-[calc(100%-4.5rem)] lg:w-[calc(100%-6rem)] max-w-[1504px] mx-auto"
        initial={{ y: 100 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div
          className="prose regulations-content bg-white rounded-3xl p-6 md:p-9 lg:p-12"
          dangerouslySetInnerHTML={{ __html: renderRichText(content) ?? "" }}
        ></div>
      </motion.div>
    </section>
  );
}
