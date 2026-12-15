import Image from "next/image";
import { photo } from "@/config/alpha-human-photos";
import { PhotoButton } from "./lightbox";

/**
 * One training photo inside a section, so a page is never only words. Tap opens the album.
 * `aspect` sets the frame, `pos` where the faces sit in it, `corner` adds the gold corner line.
 */
export function Shot({
  id,
  aspect = "aspect-[3/2]",
  pos = "50% 50%",
  sizes = "(min-width: 768px) 520px, 92vw",
  corner,
  className = "",
}: {
  id: string;
  aspect?: string;
  pos?: string;
  sizes?: string;
  corner?: "left" | "right";
  className?: string;
}) {
  const p = photo(id);
  return (
    <figure className={`relative ${className}`}>
      <PhotoButton id={id} className={`${aspect} bg-ah-sand`}>
        <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: pos }} />
      </PhotoButton>
      {corner && (
        <span
          aria-hidden
          className={`absolute -bottom-3 h-16 w-16 border-b border-ah-gold md:-bottom-4 md:h-20 md:w-20 ${
            corner === "left" ? "-left-3 border-l md:-left-4" : "-right-3 border-r md:-right-4"
          }`}
        />
      )}
    </figure>
  );
}
