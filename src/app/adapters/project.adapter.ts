import type { CollectionEntry } from "astro:content";
import type { Project } from "../domain/project";

export function fromAstroProject(entry: CollectionEntry<"projects">): Project {
  const { data } = entry;

  return {
    title: data.title,
    subtitle: data.subtitle,
    image: {
      url: data.image.url,
      alt: data.image.alt,
    },
  };
}
