import { LucideIconNameType } from "@/types";
import * as LucideIcons from "lucide-react";

import { type LucideProps } from "lucide-react";
import { type JSX } from "react";

interface IIconProps {
  iconName: LucideIconNameType;
  className?: string;
  strokeWidth?: number;
  size?: number;
}

export default function Icon({
  iconName,
  className,
  strokeWidth = 1,
  size,
}: IIconProps) {
  const IconComponent = LucideIcons[iconName] as (
    props: LucideProps
  ) => JSX.Element;

  if (!IconComponent) {
    return null;
  }

  return (
    <IconComponent
      className={className ?? "spect-square w-auto h-6"}
      size={size}
      strokeWidth={strokeWidth}
    />
  );
}
