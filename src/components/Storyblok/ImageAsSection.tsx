import Image from "next/image";

import { storyblokEditable } from "@storyblok/react";

interface IImageAsSectionProps {
  blok: {
    bgColor: "white" | "half" | "blue";
    image: {
      filename: string;
      alt: string;
    };
  };
}

export default function ImageAsSection({ blok }: IImageAsSectionProps) {
  const {
    image: { alt, filename },
    bgColor,
  } = blok;

  return (
    <section
      className="w-full flex justify-center items-center overflow-hidden relative "
      {...storyblokEditable(blok)}
    >
      {bgColor === "half" && (
        <div className="absolute z-20 w-full left-0 top-1/2 content-[''] bg-secondary bg-color-half"></div>
      )}

      {bgColor === "blue" && (
        <div className="absolute z-20 w-full left-0 -top-12 content-[''] bg-secondary bg-color-full"></div>
      )}
      <div className="w-full h-full max-w-[1504px] max-h-[500px] bg-white rounded-3xl z-30 overflow-hidden">
        <Image
          className="object-cover w-full h-full aspect-auto"
          src={filename}
          alt={alt}
          height={1000}
          width={1000}
        />
      </div>
    </section>
  );
}
