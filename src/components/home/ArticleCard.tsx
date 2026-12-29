import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface ArticleCardItem {
  id: string;
  title: string;
  excerpt: string;
  href: string;
  imageSrc?: string;
  imageAlt: string;
  accentBgClass: string;
}

export interface ArticleCardProps {
  article: ArticleCardItem;
}

/**
 * Helpful article card used inside HelpfulArticlesSection.
 * Image area is 382x230px and the text area is 382x375px.
 */
export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="w-full max-w-[382px] shrink-0 sm:w-[382px]">
      <Link
        href={article.href}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border-default/60 bg-white shadow-[0_6px_22px_rgba(0,0,0,0.08)] transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)] focus-visible:shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
      >
        {/* Image space: 382x230 */}
        <div className="relative h-[230px] w-full overflow-hidden bg-slate-200">
          {article.imageSrc ? (
            <Image
              src={article.imageSrc}
              alt={article.imageAlt}
              fill
              sizes="382px"
              className="object-cover object-center"
            />
          ) : (
            <div
              role="img"
              aria-label={article.imageAlt}
              className={`flex h-full w-full items-center justify-center ${article.accentBgClass}`}
            >
              <span className="rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-text-primary backdrop-blur-xs">
                Article Image (382 &times; 230)
              </span>
            </div>
          )}
        </div>

        {/* Text area: 382x375 */}
        <div className="flex h-[375px] w-full flex-col justify-between px-9 py-8">
          <div>
            <h3 className="text-[24px] leading-snug font-bold text-[#22252A]">
              {article.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed font-bold text-[#374151]">
              {article.excerpt}
            </p>
          </div>

          <span className="inline-flex items-center gap-2.5 text-[15px] font-bold text-brand-blue transition-colors group-hover:text-brand-orange">
            <span>Read more</span>
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-white transition-colors group-hover:bg-brand-orange"
            >
              <ChevronRight className="ml-0.5 h-3.5 w-3.5" strokeWidth={3} />
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
