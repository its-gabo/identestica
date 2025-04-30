import Link from "next/link";

import { storyblokEditable } from "@storyblok/react";

interface ISectionWithButtonProps {
  blok: {
    title: string;
    content: string;
    buttonLink: string;
    buttonText: string;
    isInside: boolean;
  };
}

export default function SectionWithButton({ blok }: ISectionWithButtonProps) {
  const { title, content, buttonLink, buttonText, isInside } = blok;

  return (
    <section
      className="w-full flex justify-center items-center overflow-hidden relative "
      {...storyblokEditable(blok)}
    >
      <div
        className={`w-full h-full max-w-[1504px] ${
          !isInside && "mx-6 md:mx-9 lg:mx-12"
        } p-6 md:p-9 lg:p-12 flex flex-col justify-between items-center gap-4 bg-white rounded-3xl z-30`}
      >
        <h4 className="text-headline text-center mb-8">{title}</h4>
        <p className="text-content max-w-3/4 text-center mb-4">{content}</p>
        {buttonLink && (
          <Link href={buttonLink}>
            <button className="bg-primary text-white px-6 py-3 rounded-xl font-quicksand text-base font-bold">
              {buttonText}
            </button>
          </Link>
        )}
      </div>
    </section>
  );
}
