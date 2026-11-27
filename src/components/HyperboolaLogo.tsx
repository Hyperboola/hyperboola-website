import Image from 'next/image'

interface HyperboolaLogoProps {
  size?: 'sm' | 'lg'
}

export default function HyperboolaLogo({ size = 'sm' }: HyperboolaLogoProps) {
  const isLarge = size === 'lg'
  const iconSize = isLarge ? 64 : 26

  return (
    <span className={`flex items-center ${isLarge ? 'gap-5' : 'gap-2.5'}`}>
      <Image src="/logo-noback.png" alt="" width={iconSize} height={iconSize} className="shrink-0" />
      <span
        className={`font-semibold text-ink tracking-[-0.02em] ${isLarge ? 'text-[48px] leading-none' : 'text-[19px]'}`}
      >
        Hyperboola
      </span>
    </span>
  )
}
