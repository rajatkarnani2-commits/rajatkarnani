import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const works = defineCollection({
    loader: glob({ pattern: "src/content/**/*.md" }),
    schema: ({ image }) => z.object({
        title: z.string().max(60),
        slug: z.string(),
        client: z.string().max(60),
        category: z.enum(["Web App", "Mobile App", "Game Dev", "AI Content", "Design"]),
        services: z.string().max(80),
        year: z.string().max(4),
        period: z.string().max(30),
        featuredImage: image(),
        liveSite: z.string().optional().default(""),
        liveLabel: z.string().optional().default("View Live"),
        tags: z.array(z.string()).default([]),
        description: z.string().max(400),
        isFeatured: z.boolean(),
        isDraft: z.boolean(),
        order: z.number().default(99),
    })
});

export const collections = { works };
