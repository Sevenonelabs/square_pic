import { JSX } from "react";

interface PlatformIconProps {
  platform: string;
  className?: string;
  size?: number | string;
}

export function PlatformIcon({
  platform,
  className = "",
  size,
}: PlatformIconProps): JSX.Element | null {
  const normalized = platform
    .toLowerCase()
    .replace(/^x-twitter$/, "twitter")
    .replace(/^x$/, "twitter");

  const style = size !== undefined ? { width: size, height: size } : undefined;
  const baseClass = `inline-block size-[1.25em] shrink-0 align-[-0.15em] ${className}`;

  switch (normalized) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <radialGradient id="sp-ig-grad" cx="20%" cy="100%" r="130%">
              <stop offset="0%" stopColor="#ffdb55" />
              <stop offset="25%" stopColor="#f58529" />
              <stop offset="50%" stopColor="#dd2a7b" />
              <stop offset="75%" stopColor="#8134af" />
              <stop offset="100%" stopColor="#515bd4" />
            </radialGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#sp-ig-grad)" />
          <rect
            x="5.25"
            y="5.25"
            width="13.5"
            height="13.5"
            rx="3.75"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.8"
          />
          <circle
            cx="12"
            cy="12"
            r="3.3"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.8"
          />
          <circle cx="16" cy="8" r="1" fill="#ffffff" />
        </svg>
      );

    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="12" fill="#1877F2" />
          <path
            fill="#ffffff"
            d="M15.12 8.52h-2.12c-.28 0-.59.37-.59.85v1.73h2.71l-.36 2.76h-2.35v7.14h-2.85v-7.14H7.2V11.1h2.36V9.43c0-2.32 1.39-3.58 3.48-3.58 1 0 1.86.07 2.11.1v2.57h-.03Z"
          />
        </svg>
      );

    case "twitter":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <rect width="24" height="24" rx="5" fill="#000000" />
          <path
            fill="#ffffff"
            d="M17.8 4.5h2.44l-5.33 6.1 6.27 8.3h-4.91l-3.85-5.03-4.4 5.03H5.58l5.7-6.52L5.25 4.5h5.04l3.48 4.6 4.03-4.6Zm-.86 12.93h1.35L8.76 5.88H7.31l9.63 11.55Z"
          />
        </svg>
      );

    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
          <path
            fill="#ffffff"
            d="M7.4 19H4.8V10.4h2.6V19ZM6.1 9.2c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5Zm13.1 9.8h-2.6v-4.2c0-1-.02-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.2V19H11V10.4h2.5v1.2h.04c.35-.7 1.2-1.4 2.5-1.4 2.7 0 3.2 1.8 3.2 4.1V19Z"
          />
        </svg>
      );

    case "tiktok":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <rect width="24" height="24" rx="5" fill="#010101" />
          <path
            fill="#25F4EE"
            d="M15.4 5.6a4.2 4.2 0 0 0 2.8 1.4v2.3a6.5 6.5 0 0 1-2.8-.7v5.5a4.5 4.5 0 1 1-4.5-4.5c.3 0 .7 0 1 .1v2.4a2.2 2.2 0 1 0 1.2 2V3h2.3c0 .9.3 1.8 1 2.6Z"
          />
          <path
            fill="#FE2C55"
            d="M16.4 4.6a4.2 4.2 0 0 0 2.8 1.4v2.3a6.5 6.5 0 0 1-2.8-.7v5.5a4.5 4.5 0 1 1-4.5-4.5c.3 0 .7 0 1 .1v2.4a2.2 2.2 0 1 0 1.2 2V2h2.3c0 .9.3 1.8 1 2.6Z"
          />
          <path
            fill="#FFFFFF"
            d="M15.9 5.1a4.2 4.2 0 0 0 2.8 1.4v2.3a6.5 6.5 0 0 1-2.8-.7v5.5a4.5 4.5 0 1 1-4.5-4.5c.3 0 .7 0 1 .1v2.4a2.2 2.2 0 1 0 1.2 2V2.5h2.3c0 .9.3 1.8 1 2.6Z"
          />
        </svg>
      );

    case "youtube":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#FF0000"
            d="M23.5 6.2c-.3-1.1-1.1-1.9-2.2-2.2C19.3 3.5 12 3.5 12 3.5s-7.3 0-9.3.5c-1.1.3-1.9 1.1-2.2 2.2C0 8.2 0 12 0 12s0 3.8.5 5.8c.3 1.1 1.1 1.9 2.2 2.2 2 .5 9.3.5 9.3.5s7.3 0 9.3-.5c1.1-.3 1.9-1.1 2.2-2.2.5-2 .5-5.8.5-5.8s0-3.8-.5-5.8Z"
          />
          <polygon fill="#FFFFFF" points="9.6,15.6 15.8,12 9.6,8.4" />
        </svg>
      );

    case "pinterest":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="12" fill="#E60023" />
          <path
            fill="#ffffff"
            d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.4 9.2-.1-.8-.2-2 .04-2.9.2-.8 1.4-5.9 1.4-5.9s-.35-.7-.35-1.8c0-1.7 1-2.9 2.2-2.9 1 0 1.5.8 1.5 1.7 0 1-.6 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.2 3.8-5.5 0-2.9-2.1-4.9-5-4.9-3.4 0-5.4 2.5-5.4 5.2 0 1 .4 2.1.9 2.7.1.1.1.2.08.3-.1.4-.3 1.2-.3 1.4-.05.2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.4 3 7.4 6.9 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.3-.6-2.7-1.4 0 0-.6 2.3-.7 2.8-.3 1.1-1.1 2.5-1.5 3.2 1.1.3 2.2.5 3.4.5 5.5 0 10-4.5 10-10S17.5 2 12 2Z"
          />
        </svg>
      );

    case "snapchat":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <rect width="24" height="24" rx="5" fill="#FFFC00" />
          <path
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="1.1"
            strokeLinejoin="round"
            d="M12 4.2c-2.4 0-4.1 1.7-4.1 4.1 0 .6.1 1.5.3 2.1l-.8.3c-.5.2-.6.5-.4.8.2.3.6.4 1.1.3.2.7.6 1.4 1.2 1.8-.7.2-1.4.6-1.7 1-.2.3 0 .7.4.7.4 0 .9-.1 1.4-.3.3.6.8 1 1.5 1.1-.3.3-.6.6-1 .8-.5.2-.9.5-.7.9.2.4.9.4 1.7.3.3.5.7.8 1.4.8s1.1-.3 1.4-.8c.8.1 1.5.1 1.7-.3.2-.4-.2-.7-.7-.9-.4-.2-.7-.5-1-.8.7-.1 1.2-.5 1.5-1.1.5.2 1 .3 1.4.3.4 0 .6-.4.4-.7-.3-.4-1-.8-1.7-1 .6-.4 1-1.1 1.2-1.8.5.1.9 0 1.1-.3.2-.3.1-.6-.4-.8l-.8-.3c.2-.6.3-1.5.3-2.1 0-2.4-1.7-4.1-4.1-4.1Z"
          />
        </svg>
      );

    case "whatsapp":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="12" fill="#25D366" />
          <path
            fill="#ffffff"
            d="M17.5 14.4c-.3-.1-1.8-.9-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5 0 1.5 1.1 2.9 1.2 3.1.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z"
          />
        </svg>
      );

    case "twitch":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <rect width="24" height="24" rx="5" fill="#9146FF" />
          <path
            fill="#ffffff"
            d="M5.5 4L4 7.8v11.4h4.1V22l2.9-2.8h2.3l4.7-4.7V4H5.5Zm11.1 9.7l-2.6 2.6h-2.6L8.8 19v-2.7H6.2V5.7h10.4v8Z"
          />
          <path
            fill="#9146FF"
            d="M10.1 8.5h1.7v4.6h-1.7zm3.8 0h1.7v4.6h-1.7z"
          />
        </svg>
      );

    case "reddit":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="12" fill="#FF4500" />
          <path
            fill="#ffffff"
            d="M19.7 10.3a1.8 1.8 0 0 0-3-.9 7.6 7.6 0 0 0-4.3-1.1l.8-3.7 2.6.6a1.4 1.4 0 1 0 .3-1.1l-3.3-.7a.5.5 0 0 0-.6.4l-1 4.5a7.6 7.6 0 0 0-4.4 1.1 1.8 1.8 0 0 0-3 1.9 4 4 0 0 0-.2 1.4c0 2.4 2.6 4.3 5.8 4.3s5.8-1.9 5.8-4.3a4 4 0 0 0-.2-1.4 1.8 1.8 0 0 0 2.4-1.9Zm-11.5 2.5a1.2 1.2 0 1 1 1.2 1.2 1.2 1.2 0 0 1-1.2-1.2Zm6.8 3.5a4.4 4.4 0 0 1-6 0 .5.5 0 0 1 .7-.7 3.5 3.5 0 0 0 4.6 0 .5.5 0 1 1 .7.7Zm-.4-2.3a1.2 1.2 0 1 1 1.2-1.2 1.2 1.2 0 0 1-1.2 1.2Z"
          />
        </svg>
      );

    case "telegram":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="12" fill="#24A1DE" />
          <path
            fill="#ffffff"
            d="M17.8 7.3c.1 0 .3 0 .4.2.1.1.2.3.2.4-.2 1.8-.9 6.2-1.3 8.3-.2.9-.5 1.2-.8 1.2-.7.1-1.2-.4-1.9-.9-1-.7-1.6-1.1-2.6-1.7-1.1-.7-.4-1.2.3-1.8.2-.2 3.1-2.9 3.2-3.1 0 0 0-.2-.1-.2-.1 0-.2 0-.3 0-.1 0-1.7 1.1-4.8 3.2-.5.3-.9.5-1.3.5-.4 0-1.2-.2-1.8-.4-.7-.2-1.3-.4-1.2-.8 0-.2.3-.4.8-.6 3.3-1.5 5.5-2.4 6.7-2.9 3.2-1.3 3.9-1.5 4.3-1.5Z"
          />
        </svg>
      );

    case "discord":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          aria-hidden="true"
          focusable="false"
        >
          <rect width="24" height="24" rx="5" fill="#5865F2" />
          <path
            fill="#ffffff"
            d="M17.6 6.5a14.7 14.7 0 0 0-3.6-1.1.1.1 0 0 0-.1 0c-.2.3-.3.6-.5.9-1.4-.2-2.8-.2-4.1 0-.2-.3-.3-.6-.5-.9 0 0-.1 0-.1 0a14.7 14.7 0 0 0-3.6 1.1.1.1 0 0 0 0 0C3 10.3 2.3 14 2.7 17.6a.1.1 0 0 0 0 0c1.6 1.2 3.1 1.9 4.6 2.4.1 0 .1 0 .1 0 .4-.5.7-1 1-1.6a.1.1 0 0 0 0-.1c-.5-.2-1-.4-1.5-.7a.1.1 0 0 1 0-.1c.1-.1.2-.2.3-.2a.1.1 0 0 1 .1 0c3.1 1.4 6.4 1.4 9.5 0a.1.1 0 0 1 .1 0c.1.1.2.1.3.2a.1.1 0 0 1 0 .1c-.5.3-1 .5-1.5.7a.1.1 0 0 0 0 .1c.3.5.6 1.1 1 1.6 0 0 .1 0 .1 0 1.5-.5 3-1.2 4.6-2.4a.1.1 0 0 0 0 0c.5-4.2-.6-7.8-2.8-11.1 0 0 0 0 0 0ZM8.6 15c-.8 0-1.5-.7-1.5-1.6s.7-1.6 1.5-1.6 1.5.7 1.5 1.6-.7 1.6-1.5 1.6Zm6.8 0c-.8 0-1.5-.7-1.5-1.6s.7-1.6 1.5-1.6 1.5.7 1.5 1.6-.7 1.6-1.5 1.6Z"
          />
        </svg>
      );

    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );

    case "vercel":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M24 22.525H0l12-21.05 12 21.05z" />
        </svg>
      );

    case "unsplash":
      return (
        <svg
          viewBox="0 0 24 24"
          className={baseClass}
          style={style}
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M7.5 6.75V0h9v6.75h-9zm9 3.75H24V24H0V10.5h7.5v6.75h9V10.5z" />
        </svg>
      );

    case "google":
    case "chrome":
    case "firefox":
    case "safari":
    case "edge":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/images/logos/${normalized}.svg`}
          alt=""
          width={24}
          height={24}
          className={`inline-block size-[1.25em] shrink-0 object-contain align-[-0.15em] ${className}`}
          style={style}
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      );

    default:
      return null;
  }
}

export function PlatformTitle({ title }: { title: string }) {
  const platforms = [
    "instagram",
    "facebook",
    "twitter",
    "linkedin",
    "tiktok",
    "youtube",
    "pinterest",
    "snapchat",
    "whatsapp",
    "twitch",
    "reddit",
    "telegram",
    "discord",
  ];
  const key = platforms.find((p) => new RegExp(`\\b${p}\\b`, "i").test(title));
  return (
    <>
      {key && (
        <>
          <PlatformIcon platform={key} />{" "}
        </>
      )}
      {title}
    </>
  );
}
