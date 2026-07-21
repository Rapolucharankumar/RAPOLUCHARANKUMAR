interface SectionLabelProps {
  index: string;
  label: string;
  className?: string;
}

export default function SectionLabel({ index, label, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 mb-6 ${className}`}>
      <span className="text-label" style={{ color: "var(--accent)" }}>
        {index}
      </span>
      <span
        className="h-px w-8"
        style={{ background: "var(--border-strong)" }}
      />
      <span className="text-label" style={{ color: "var(--text-muted)" }}>
        {label}
      </span>
    </div>
  );
}
