import { storyblokEditable } from "@storyblok/react";

import { Icon } from "@/components";

import { LucideIconNameType } from "@/types";

interface ITexWithIconProps {
  blok: {
    title: string;
    content: string;
    iconName: LucideIconNameType;
  };
}

export default function TexWithIcon({ blok }: ITexWithIconProps) {
  const { title, content, iconName } = blok;

  return (
    <div
      className="flex flex-col gap-3 text-center items-center"
      {...storyblokEditable(blok)}
    >
      <Icon
        iconName={iconName}
        strokeWidth={2}
        className="text-primary lg:w-9 lg:h-9 h-7 w-7"
      />
      <h4 className="font-spartan font-medium text-lg md:text-2xl mt-2">
        {title}
      </h4>
      <p className="font-spartan text-base">{content}</p>
    </div>
  );
}
