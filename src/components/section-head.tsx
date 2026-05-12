import type { ReactNode } from "react";

export function SectionHead({
  num, kicker, title, lede, align = "left",
}: {
  num?: string;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-head section-head--${align}`}>
      <div className="section-kicker">
        {num && <span className="section-num">{num}</span>}
        <span>{kicker}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  );
}
