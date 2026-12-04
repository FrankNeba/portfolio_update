import profile from "@/data/profile.json";

export const SITE = {
  url: profile.siteUrl.replace(/\/$/, ""),
  name: profile.name,
  shortName: profile.shortName,
  title: `${profile.name} | ${profile.role}`,
  description:
    "Portfolio of Ngwa Frank Neba, a Computer Engineering student at NAHPI (University of Bamenda), Full Stack Developer, Backend Engineer (Django), and AI Engineer in Cameroon.",
  ogImage: "/og-image.png",
  locale: "en_US",
  twitterHandle: "@ngwafrank",
};

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
