export default function SectionLabel({ index, children, className = '', tone = 'dark' }) {
  return (
    <p className={`hud flex items-center gap-3 ${tone === 'light' ? 'text-[#8A8A8F]' : 'text-[#8A8A90]'} ${className}`}>
      <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-penny" aria-hidden="true" />
      {index ? <span className="tabular-nums">{index}</span> : null}
      {index ? <span className="h-px w-6 bg-current opacity-30" aria-hidden="true" /> : null}
      <span>{children}</span>
    </p>
  );
}
