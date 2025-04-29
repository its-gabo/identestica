import { getStoryblokApi } from "@/lib/Storyblok";
import { StoryblokUpdateProvider } from "@/providers/StoryblokUpdateProvider";

import { ISbStoryData } from "@storyblok/react/rsc";

interface IPageProps {
  slug: string;
}

export default async function Page({ slug }: IPageProps) {
  const story = await getPageContent(slug);

  return <StoryblokUpdateProvider initialStory={story} />;
}

const getPageContent = async (slug: string) => {
  return (
    await getStoryblokApi().get(`cdn/stories/${slug}`, {
      version: "published",
      cv: Date.now(),
    })
  ).data.story as ISbStoryData;
};
