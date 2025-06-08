import { SbBlokData, storyblokEditable } from "@storyblok/react";
import { StoryblokServerComponent } from "@storyblok/react/rsc";

interface ISectionWithSubSectionProps {
  blok: {
    sectionBefore: SbBlokData[];
    columnCount: number;
    columnContent: SbBlokData[];
    bgColor: "half" | "blue" | "white";
  };
}

export default function SectionWithSubSection({
  blok,
}: ISectionWithSubSectionProps) {
  const { sectionBefore, columnCount, columnContent, bgColor } = blok;

  const columnClass =
    {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    }[columnCount] || "grid-cols-1";

  return (
    <section
      className="w-full flex justify-center items-center relative"
      {...storyblokEditable(blok)}
    >
      {bgColor === "half" && (
        <div className="absolute z-20 w-full left-0 top-1/2 content-[''] bg-secondary bg-color-half"></div>
      )}

      {bgColor === "blue" && (
        <div className="absolute z-30 w-full left-0 -top-12 content-[''] bg-secondary bg-color-full"></div>
      )}

      <div className="w-full flex flex-col gap-6 md:gap-9 lg:gap-12 max-w-[1504px] z-30">
        {sectionBefore[0] && (
          <StoryblokServerComponent
            key={sectionBefore[0]._uid}
            blok={sectionBefore[0]}
          />
        )}
        <div className={`grid ${columnClass} gap-6 mx-6 md:mx-9 lg:mx-12`}>
          {columnContent.map((blok) => (
            <StoryblokServerComponent
              key={blok._uid}
              blok={{ ...blok, isInside: true }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
