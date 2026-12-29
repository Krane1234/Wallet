import type { ReactNode } from "react";
import { ArticleCard } from "./ArticleCard";
import type { ArticleCardItem } from "./ArticleCard";
import { assetPath } from "@/lib/assetPath";

const DEFAULT_ARTICLES: readonly ArticleCardItem[] = [
  {
    id: "online-loan-payments",
    title: "Alternative ways to make your loan payment online",
    excerpt:
      "We appreciate your patience as we upgrade payment options. You can still stay on schedule using internal transfers, bill pay, or any local Solarity CU branch.",
    href: "#article-loan-payments",
    imageSrc: assetPath("/images/articles/article-1.jpg"),
    imageAlt: "Person holding a payment card while using a laptop",
    accentBgClass: "bg-gradient-to-br from-slate-200 via-sky-100 to-teal-100",
  },
  {
    id: "emergency-fund-guide",
    title: "How to build an emergency fund that works for you",
    excerpt:
      "Setting aside a small amount each paycheck can create real peace of mind. Explore practical USD savings milestones you can start right from your dashboard.",
    href: "#article-emergency-fund",
    imageSrc: assetPath("/images/articles/article-2.jpg"),
    imageAlt: "Digital security shield with a glowing padlock over a keyboard",
    accentBgClass:
      "bg-gradient-to-br from-orange-100 via-amber-50 to-slate-200",
  },
  {
    id: "card-security-tips",
    title: "Smart tips to protect your debit and credit cards",
    excerpt:
      "From instant card alerts to strong passphrases and safe online checkouts, learn simple habits that help keep your Solarity CU accounts protected.",
    href: "#article-card-security",
    imageSrc: assetPath("/images/articles/article-3.jpg"),
    imageAlt: "Credit Union Times Luminaries Awards 2026 recognition banner",
    accentBgClass: "bg-gradient-to-br from-teal-100 via-slate-100 to-sky-100",
  },
];

export interface HelpfulArticlesSectionProps {
  heading?: string;
  articles?: readonly ArticleCardItem[];
  children?: ReactNode;
}

/**
 * Full-width 714px white section showcasing 3 helpful article cards in a row
 * with 15px spacing between cards (382x230 image space, 382x375 text area).
 */
export function HelpfulArticlesSection({
  heading = "Helpful articles and information",
  articles = DEFAULT_ARTICLES,
  children,
}: HelpfulArticlesSectionProps) {
  return (
    <section
      id="helpful-articles"
      aria-labelledby="helpful-articles-heading"
      className="min-h-[714px] w-full bg-surface-card pt-16 pb-16 sm:pt-20"
    >
      <div className="w-full px-4 sm:px-6">
        <h2
          id="helpful-articles-heading"
          className="text-center text-[30px] font-bold tracking-tight text-[#22252A]"
        >
          {heading}
        </h2>

        <div className="mx-auto mt-10 flex flex-wrap justify-center gap-[15px]">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
