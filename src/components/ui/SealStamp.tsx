interface Props {
  text: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  rotate?: number
}

export default function SealStamp({ text, size = 'md', className = '', rotate = -4 }: Props) {
  const sizes = {
    sm: 'w-12 h-12 text-[14px]',
    md: 'w-16 h-16 text-[18px]',
    lg: 'w-24 h-24 text-[24px]',
  }
  return (
    <span
      className={`seal ${sizes[size]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {text}
    </span>
  )
}
