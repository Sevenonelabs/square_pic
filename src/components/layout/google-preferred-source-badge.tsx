import Image from "next/image";

export function GooglePreferredSourceBadge({
  className = "",
  openInNewTab = false,
}: {
  className?: string;
  openInNewTab?: boolean;
}) {
  return (
    <a
      href="https://www.google.com/preferences/source?q=www.squarepic.io"
      target={openInNewTab ? "_blank" : undefined}
      rel={openInNewTab ? "noopener" : undefined}
      className={`inline-flex w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${className}`}
    >
      <Image
        src="/images/google-preferred-source-dark.png"
        alt="Add SquarePic as a preferred source on Google"
        width={338}
        height={107}
        className="h-auto w-[169px]"
        unoptimized
      />
    </a>
  );
}
