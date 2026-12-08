import Image from "next/image";

export function GoogleFavoritesBadge({
  className = "",
  openInNewTab = false,
}: {
  className?: string;
  openInNewTab?: boolean;
}) {
  return (
    <a
      href="https://www.google.com/preferences/favorites?q=www.squarepic.io"
      target={openInNewTab ? "_blank" : undefined}
      rel={openInNewTab ? "noopener" : undefined}
      className={`inline-flex w-fit max-w-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${className}`}
    >
      <Image
        src="/images/google-favorites-dark.png"
        alt="Add to favorites on Google"
        width={453}
        height={110}
        className="h-auto w-[226px]"
        unoptimized
      />
    </a>
  );
}
