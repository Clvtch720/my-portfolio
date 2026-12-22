const fallbackSiteUrl = "http://localhost:3000";

function normalizeUrl(value?: string | null) {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed.replace(/\/$/, "");
}

export const siteConfig = {
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) || fallbackSiteUrl,
  name: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Omar Hassan Portfolio",
  title:
    process.env.NEXT_PUBLIC_SITE_TITLE?.trim() ||
    "Omar Hassan | Full-stack developer & AI product builder",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION?.trim() ||
    "Omar Hassan builds AI-powered web applications, SaaS platforms, and modern full-stack digital products.",
  locale: "en_US",
  github: normalizeUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
  linkedin: normalizeUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
};

export function absoluteUrl(path = "") {
  return new URL(path.replace(/^\//, ""), `${siteConfig.url}/`).toString();
}
