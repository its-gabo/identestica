import { apiPlugin, storyblokInit } from "@storyblok/react/rsc";

import { components } from "./storyblokComponents";

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_API_TOKEN,
  use: [apiPlugin],
  apiOptions: { https: true },
  components,

  enableFallbackComponent: true,
});
