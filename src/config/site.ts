/**
 * Site-wide configuration. Edit this per-project; everything that would
 * otherwise be a magic string (name, description, links) lives here so
 * layouts, metadata, and SEO tags all read from one source of truth.
 */
export const siteConfig = {
  name: "My App",
  description: "Built with the Master Web Workspace template.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ogImage: "/og.png",
  links: {
    twitter: "",
    github: "",
  },
  author: {
    name: "",
    url: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
