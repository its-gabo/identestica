"use client"

import { storyblokEditable } from '@storyblok/react';
import Image from 'next/image';

import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"

interface ImageSliderProps {
  blok: {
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
          perView: 2,
          spacing: 15,
        },
        mode: "snap",
        renderMode: "precision",
        loop: true,
    })

  return (
    <section
      className="w-full flex justify-center items-center overflow-hidden relative"
      {...storyblokEditable(blok)}
    >
        <div
            className="w-[calc(100%-3rem)] md:w-[calc(100%-4.5rem)] lg:w-[calc(100%-6rem)] max-w-[1504px] mx-auto p-6 md:p-9 lg:p-12 bg-white rounded-3xl flex flex-col"
        >
            <div className="mb-6">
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
                            className="keen-slider__slide"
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
