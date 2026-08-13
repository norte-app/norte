type MediaPlaceholderProps = {
  label?: string;
  className?: string;
  tone?: "product" | "hero" | "editorial";
};

const TONE_CLASS = {
  product: "media-ph",
  hero: "media-ph-hero",
  editorial: "media-ph-editorial",
} as const;

export function MediaPlaceholder({
  label = "foto producto",
  className = "",
  tone = "product",
}: MediaPlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center ${TONE_CLASS[tone]} ${className}`}
    >
      <span className="text-mute px-2 text-center font-mono text-[11px]">
        {label}
      </span>
    </div>
  );
}
