export const siteLink =
  process.env.NODE_ENV !== "development"
    ? "https://blocks.mvp-subha.me"
    : "http://localhost:3000";
export const siteName = "VenSys";
export const launched = true;
export const siteConfig = {
  name: "VenSys",
  url: "https://vensys.sn",
  ogImage: "https://i.postimg.cc/Wz9JFxdW/mvpblocksog.png",
  description:
    "Copy, paste, customize—and launch your idea faster than ever. VenSys is a fully open-source, developer-first component library built using Next.js and TailwindCSS.",
  links: {
    twitter: "https://x.com/vensys_sn",
    github: "https://github.com/subhadeeproy3902/mvpblocks",
    linkedin: "https://www.linkedin.com/in/is-badji/",
  },
  keywords: [
    "UI blocks",
    "Templates",
    "Tailwind CSS",
    "Motion",
    "Landing Page",
    "Components",
    "Next.js",
    "React",
    "MVP",
    "Component Library",
    "Open Source",
    "UI Components",
    "Web Development",
    "Frontend",
    "Developer Tools",
  ],
  author: {
    name: "Ismaila Thiaka BADJI",
    url: "https://github.com/subhadeeproy3902",
  },
  creator: "VenSys",
  publisher: "VenSys",
  locale: "fr-FR",
  category: "technology",
};

export type SiteConfig = typeof siteConfig;
