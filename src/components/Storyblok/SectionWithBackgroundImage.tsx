import Image from "next/image";

import { storyblokEditable } from "@storyblok/react";

interface ISectionWithColumnsProps {
  blok: {
    content: string;
    image: {
      filename: string;
      alt: string;
    };
  };
}

export default function SectionWithBackgroundImage({
  blok,
}: ISectionWithColumnsProps) {
  const {
    content,
    image: { filename, alt },
  } = blok;

  return (
    <section
      className="w-full flex justify-center items-center py-20 overflow-hidden relative"
      {...storyblokEditable(blok)}
    >
      <div className="absolute inset-0">
        <Image
          className="z-0 select-none"
          src={filename}
          alt={alt}
          layout="fill"
          objectFit="cover"
        />
        <div className="absolute content-[''] bg-black/60 z-10 w-full h-full"></div>
      </div>
      <p className="z-20 max-w-[500px] text-center font-quicksand font-bold text-3xl text-white">
        {content.split(" ").map((word, index) => (
          <span key={index} className={index % 2 === 1 ? "text-primary" : ""}>
            {word}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
