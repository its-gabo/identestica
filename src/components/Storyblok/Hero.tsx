import Image from "next/image";

import { storyblokEditable } from "@storyblok/react";
import { CircleArrowDown } from "lucide-react";

interface IHeroProps {
  blok: {
    title: string;
    headline: string;
    subheadline: string;
    backgroundImage: {
      filename: string;
      alt: string;
    };
  };
}

export default function Hero({ blok }: IHeroProps) {
  const {
    title,
    headline,
    subheadline,
    backgroundImage: { filename: imageUrl, alt: imageAlt },
  } = blok;

  return (
    <section
      className="h-[75vh] relative flex items-end justify-center bg-black/50"
      {...storyblokEditable(blok)}
    >
      <div className="absolute inset-0">
        <Image
          className="z-0 select-none"
          src={imageUrl}
          alt={imageAlt}
          layout="fill"
          objectFit="cover"
        />
        <div className="absolute content-[''] bg-black/40 z-10 w-full h-full"></div>
      </div>
      <div className="flex items-end justify-between p-6 gap-6 md:p-9 lg:p-12 w-full max-w-[1600px]">
        <div className="z-20 text-white">
          <h3 className="font-quicksand text-base lg:text-xl md:text-lg mb-6 tracking-widest">
            {title}
          </h3>
          <h1 className="font-merriweather text-2xl lg:text-6xl md:text-4xl font-bold ">
            {headline}
          </h1>
          <h2 className="font-quicksand text-lg lg:text-3xl md:text-xl font-medium">
            {subheadline}
          </h2>
        </div>
        <CircleArrowDown
          className="z-20 shrink-0 md:block hidden aspect-square w-10 lg:w-14 h-auto select-none"
          color="white"
          strokeWidth={1}
        />
      </div>
    </section>
  );
}
