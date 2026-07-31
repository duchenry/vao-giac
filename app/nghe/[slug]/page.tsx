import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidedSessionListenPage } from "../../components/listen/GuidedSessionListenPage";
import {
  getGuidedSessionBySlug,
  guidedSessionSlugs,
} from "../../lib/guidedSessions";

type GuidedSessionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guidedSessionSlugs.map(
    (slug) => ({
      slug,
    }),
  );
}

export async function generateMetadata({
  params,
}: GuidedSessionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const session =
    getGuidedSessionBySlug(slug);

  if (!session) {
    return {
      title:
        "Không tìm thấy phiên nghe | Vào Giấc",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${session.title} | Vào Giấc`,
    description:
      session.description,
    alternates: {
      canonical: `/nghe/${session.slug}`,
    },
    openGraph: {
      title: `${session.title} | Vào Giấc`,
      description:
        session.description,
      type: "website",
      url: `/nghe/${session.slug}`,
      siteName: "Vào Giấc",
      locale: "vi_VN",
    },
  };
}

export default async function GuidedSessionPage({
  params,
}: GuidedSessionPageProps) {
  const { slug } = await params;
  const session =
    getGuidedSessionBySlug(slug);

  if (!session) {
    notFound();
  }

  return (
    <GuidedSessionListenPage
      session={session}
    />
  );
}