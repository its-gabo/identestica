import Image from "next/image";

import { storyblokEditable } from "@storyblok/react";

interface IImageAsSectionProps {
  blok: {
    image: {
      filename: string;
      alt: string;
    };
  };
}

export default function ImageAsSection({ blok }: IImageAsSectionProps) {
  const {
    image: { alt, filename },
  } = blok;

  return (
    <section
      className="w-full flex justify-center items-center overflow-hidden relative "
      {...storyblokEditable(blok)}
    >
      <div className="w-full h-full max-w-[1504px] bg-white rounded-3xl z-30 overflow-hidden">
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
