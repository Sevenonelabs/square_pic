import { TOOL_CATALOG } from "@/data/tool-catalog";

export function ToolGlyph({
  path,
  size = 18,
  filled = false,
  className,
}: {
  path: string;
  size?: number;
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={path} />
    </svg>
  );
}

export function ToolIconByHref({
  href,
  size = 18,
  className,
}: {
  href: string;
  size?: number;
  className?: string;
}) {
  const tool = TOOL_CATALOG.find((t) => t.href === href);
  if (!tool) return null;
  return <ToolGlyph path={tool.icon} size={size} filled={tool.iconFilled} className={className} />;
}
