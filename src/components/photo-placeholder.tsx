export function PhotoPlaceholder({
  label, ratio = "4/3", tone = "warm", className = "",
}: {
  label: string;
  ratio?: string;
  tone?: string;
  className?: string;
}) {
  return (
    <div className={`photo-ph ${className}`} style={{ aspectRatio: ratio }} data-tone={tone}>
      <div className="photo-ph-grain" />
      <div className="photo-ph-label">{label}</div>
    </div>
  );
}
