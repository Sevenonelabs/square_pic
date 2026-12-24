export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="guide-pages flex w-full min-w-0 flex-1 justify-center">
      <div className="flex w-full max-w-[1140px] gap-10 px-4">
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
