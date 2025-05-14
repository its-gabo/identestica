"use client"

import { storyblokEditable } from '@storyblok/react';
import Image from 'next/image';

import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"

interface ImageSliderProps {
  blok: {
    bgColor: "white" | "half" | "blue",
    title?: string;
    subtitle?: string;
    images: {
      filename: string;
      alt: string;
    }[];
  };
}

export default function ImageSlider({ blok }: ImageSliderProps) {
    const [ref] = useKeenSlider<HTMLDivElement>({
        slides: {
          perView: 1.5,
          spacing: 12,
        },
        mode: "snap",
        renderMode: "precision",
        loop: true,
        breakpoints: {
          "(min-width: 768px)": {
            slides: {
              perView: 2.5,
              spacing: 24,
            },
          },
        }
    }) 

  return (
    <section
      className="w-full flex justify-center items-center relative"
      {...storyblokEditable(blok)}
    >
        {blok.bgColor === "half" && (
          <div className="absolute z-20 w-full left-0 top-1/2 content-[''] bg-secondary bg-color-half"></div>
        )}

        {blok.bgColor === "blue" && (
          <div className="absolute z-20 w-full left-0 -top-12 content-[''] bg-secondary bg-color-full"></div>
        )}

        <div
            className="w-[calc(100%-3rem)] md:w-[calc(100%-4.5rem)] lg:w-[calc(100%-6rem)] max-w-[1504px] mx-auto p-6 md:p-9 lg:p-12 bg-white rounded-3xl flex flex-col z-50"
        >
            <div className={`${(blok.title || blok.subtitle) && 'mb-6 md:mb-9 lg:mb-12'}`}>
                {blok.title && (
                    <h2 className="text-headline">{blok.title}</h2>
                )}
                {blok.subtitle && (
                    <h3 className="text-subheadline">{blok.subtitle}</h3>
                )}
            </div>
                <div ref={ref} className="keen-slider">
                    {blok.images.map((image, index) => (
                        <div 
                            key={index} 
                            className="keen-slider__slide max-h-[300px]"
                        >
                            <Image
                                src={image.filename}
                                alt={image.alt}
                                width={1000}
                                height={1000}
                                className="rounded-3xl object-cover h-full w-full"
                            />
                        </div>
                    ))}
                </div>
        </div>
    </section>
  );
};
