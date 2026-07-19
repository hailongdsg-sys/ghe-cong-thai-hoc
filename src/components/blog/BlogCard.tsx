import { CalendarBlank, Clock } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import type { BlogPost } from "@/lib/blog";

export function BlogCard({
  post,
  locale,
  readMoreLabel,
  minReadLabel,
}: {
  post: BlogPost;
  locale: string;
  readMoreLabel: string;
  minReadLabel: string;
}) {
  const date = new Date(post.date).toLocaleDateString(
    locale === "en" ? "en-US" : "vi-VN",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <Link
      href={`/kien-thuc/${post.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface-raised p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="flex items-center gap-4 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <CalendarBlank size={14} />
          {date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={14} />
          {post.minRead} {minReadLabel}
        </span>
      </div>
      <h3 className="mt-3 font-display text-lg text-primary">{post.title}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
        {post.description}
      </p>
      <span className="mt-4 text-sm font-semibold text-accent group-hover:underline">
        {readMoreLabel}
      </span>
    </Link>
  );
}
