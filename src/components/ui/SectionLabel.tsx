interface Props {
  index: string
  label: string
  align?: 'left' | 'right'
  className?: string
}

export default function SectionLabel({ index, label, align = 'left', className = '' }: Props) {
  return (
    <div className={`flex items-center gap-3 ${align === 'right' ? 'justify-end' : ''} ${className}`}>
      <span className="font-display text-[11px] tracking-[0.2em] uppercase text-terracotta font-semibold">
        § {index}
      </span>
      <span className="block flex-1 max-w-[80px] h-px bg-ink/30" />
      <span className="font-display text-[12px] tracking-[0.15em] uppercase text-ink-soft">
        {label}
      </span>
    </div>
  )
}
