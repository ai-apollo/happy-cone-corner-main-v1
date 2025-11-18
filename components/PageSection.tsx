// components/PageSection.tsx
type PageSectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

export function PageSection({ id, children, className }: PageSectionProps) {
  return (
    <section
      id={id}
      className={`
        relative
        py-20 md:py-28
        ${className ?? ""}
      `}
    >
      {/* 薄い波線 or ドット背景（既存パターンを重ねる想定） */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]">
        {/* ここは既存の背景クラスに合わせて調整 */}
        <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,#dde3eb_1px,transparent_0)] [background-size:32px_32px]" />
      </div>

      {/* コンテンツ本体 */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

// 見出しのスタイルを揃える用
type SectionTitleProps = {
  label?: string;
  title: string;
  align?: "left" | "center";
};

export function SectionTitle({ label, title, align = "center" }: SectionTitleProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <header className={`mb-12 sm:mb-16 ${alignClass}`}>
      {label && (
        <p className="text-sm tracking-[0.2em] text-slate-500 mb-2">
          {label}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
    </header>
  );
}
