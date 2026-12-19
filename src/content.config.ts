import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projectsCollection = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
    schema: ({ image }) => {
        const picture = z.object({ url: image(), alt: z.string() });
        return z.object({
            category: z.enum(["academic", "personal"]).default("academic"),
            featured: z.boolean().default(false),
            completion: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).optional(),
            title: z.string(),
            description: z.string(),
            image: picture,
            worksImage1: picture,
            worksImage2: picture.optional(),
        }).passthrough();
    }
});

export const collections = {
  projects: projectsCollection,
};
