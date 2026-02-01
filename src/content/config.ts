import { defineCollection, z } from "astro:content";

const projectsCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    image: z.object({
      url: z.string(),
      alt: z.string(),
    }),
    description: z.string(),
    technologies: z.array(z.string()),
    sourceUrl: z.string(),
    liveUrl: z.string(),
  }),
});

export const collections = {
  projects: projectsCollection,
};
