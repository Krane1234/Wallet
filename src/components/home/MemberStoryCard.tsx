import Image from "next/image";
import { Play } from "lucide-react";

export interface MemberStoryItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  href: string;
  imageSrc?: string;
  imageAlt: string;
  accentBgClass: string;
  /** YouTube video ID – when provided the thumbnail is used and the play button links to YouTube. */
  youtubeId?: string;
}

export interface MemberStoryCardProps {
  story: MemberStoryItem;
}

/**
 * Video-story card used inside MemberStoriesSection.
 * When a youtubeId is supplied the HQ thumbnail is shown and the play button
 * opens the video on YouTube in a new tab. Otherwise the gradient placeholder
 * is shown and the card links to the internal href.
 */
export function MemberStoryCard({ story }: MemberStoryCardProps) {
  const youtubeHref = story.youtubeId
    ? `https://www.youtube.com/watch?v=${story.youtubeId}`
    : story.href;

  const thumbnailSrc = story.youtubeId
    ? `https://img.youtube.com/vi/${story.youtubeId}/hqdefault.jpg`
    : story.imageSrc;

  const isExternal = Boolean(story.youtubeId);

  return (
    <article className="h-full w-full">
      <a
        href={youtubeHref}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border-default/60 bg-white shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)] focus-visible:shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
      >
        {/* Thumbnail / video area: 398×280 */}
        <div className="relative h-[280px] w-full overflow-hidden bg-[#E2E4E7]">
          {thumbnailSrc ? (
            <Image
              src={thumbnailSrc}
              alt={story.imageAlt}
              fill
              sizes="398px"
              className="object-cover object-center"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-end pb-7 text-center ${story.accentBgClass}`}
              role="img"
              aria-label={story.imageAlt}
            >
              <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold tracking-wide text-text-primary backdrop-blur-xs">
                Member Video Story
              </span>
            </div>
          )}

          {/* Centered YouTube-style play badge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 inline-flex h-10 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#FF0000] shadow-md transition-transform duration-200 group-hover:scale-105"
          >
            <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
          </span>
        </div>

        {/* Text area */}
        <div className="flex min-h-[267px] w-full flex-col px-6 py-6">
          <div className="w-full max-w-[298px]">
            <p className="text-xs font-medium tracking-wider text-text-secondary uppercase">
              {story.category}
            </p>
            <h3 className="mt-3 text-[22px] leading-snug font-bold text-[#22252A] transition-colors group-hover:text-brand-blue">
              {story.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed font-bold text-[#374151]">
              {story.excerpt}
            </p>
          </div>
        </div>
      </a>
    </article>
  );
}
