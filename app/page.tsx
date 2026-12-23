import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";
import { getHomePageContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("home");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: "/",
      images: [
        {
          url: seo.ogImage,
          width: 1200,
          height: 630,
          alt: seo.siteName,
        },
      ],
    },
  };
}

export default async function HomePage() {
  const [site, home] = await Promise.all([getSiteContent(), getHomePageContent()]);

  return <HomePageClient site={site} home={home} />;
}
