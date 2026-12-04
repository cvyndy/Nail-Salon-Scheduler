import Image from "next/image";

type ImageSlotProps = {
  /** Path to an image in /public (e.g. "/images/hero.jpg"). Leave empty to show a placeholder. */
  src?: string;
  alt: string;
  /** Short caption shown on the placeholder so you know which photo goes where. */
  label?: string;
  /** Tailwind aspect ratio class, e.g. "aspect-square", "aspect-[4/5]". */
  aspect?: string;
  /** Placeholder color. */
  tone?: "blush" | "petal";
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** "contain" shows the whole image (good for product shots) instead of cropping it. */
  fit?: "cover" | "contain";
};

/**
 * A spot for a photo. Drop an image into client/public/images/ and pass its path as `src`;
 * until then a flat colored block with a caption is shown.
 */
export default function ImageSlot({
  src,
  alt,
  label,
  aspect = "aspect-[4/3]",
  tone = "blush",
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  fit = "cover",
}: ImageSlotProps) {
  return (
    <div
      className={`group relative overflow-hidden ${tone === "petal" ? "bg-petal" : "bg-blush"} ${aspect} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`${fit === "contain" ? "object-contain p-[6%]" : "object-cover"} transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]`}
        />
      ) : (
        <span className="absolute bottom-3 left-3 font-mono text-[11px] uppercase tracking-wide text-ink/45">
          {label ?? alt}
        </span>
      )}
    </div>
  );
}
