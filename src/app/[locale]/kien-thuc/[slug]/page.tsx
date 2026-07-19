import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalendarBlank, Clock } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllSlugs(locale).map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale, slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 className="mt-10 font-display text-2xl text-primary" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mt-4 leading-relaxed text-primary-soft" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-primary-soft" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-primary-soft" {...props} />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong className="font-semibold text-primary" {...props} />
  ),
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPostBySlug(locale, slug);
  if (!post) notFound();

  const t = await getTranslations("Blog");
  const date = new Date(post.date).toLocaleDateString(
    locale === "en" ? "en-US" : "vi-VN",
    { year: "numeric", month: "long", day: "numeric" }
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="max-w-3xl py-16 sm:py-24">
        <Link href="/kien-thuc" className="text-sm text-muted hover:text-primary">
          ← {t("backToBlog")}
        </Link>

        <h1 className="mt-6 text-balance font-display text-3xl text-primary sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <CalendarBlank size={16} />
            {date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={16} />
            {post.minRead} {t("minRead")}
          </span>
        </div>

        <div className="mt-10">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </Container>
    </>
  );
}
