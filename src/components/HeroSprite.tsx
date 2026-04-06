import { useEffect, useRef } from 'react'

/** 16×16 pixel-style adventurer (SVG rects), framed like a JRPG portrait. */
export function HeroSprite({ xpPulse = 0 }: { xpPulse?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (xpPulse < 1) return
    const el = wrapRef.current
    if (!el) return
    el.classList.remove('hero-xp-bump')
    void el.offsetWidth
    el.classList.add('hero-xp-bump')
  }, [xpPulse])

  const px = (x: number, y: number, w: number, h: number, fill: string) => (
    <rect x={x} y={y} width={w} height={h} fill={fill} />
  )

  return (
    <div
      ref={wrapRef}
      className="hero-sprite-wrap"
      aria-hidden
      onAnimationEnd={(e) => {
        if (e.animationName === 'heroXpBump') {
          wrapRef.current?.classList.remove('hero-xp-bump')
        }
      }}
    >
      <svg
        className="hero-sprite"
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
      >
        {px(0, 0, 16, 7, '#3d2a5c')}
        {px(0, 7, 16, 9, '#1f1530')}
        {px(6, 9, 4, 5, '#c9a227')}
        {px(5, 10, 6, 4, '#a68419')}
        {px(6, 8, 4, 3, '#4a6fa5')}
        {px(6, 5, 4, 4, '#e8c4a0')}
        {px(6, 4, 4, 2, '#2c1810')}
        {px(5, 5, 1, 2, '#2c1810')}
        {px(10, 5, 1, 2, '#2c1810')}
        {px(7, 6, 1, 1, '#1a1020')}
        {px(9, 6, 1, 1, '#1a1020')}
        {px(10, 7, 1, 5, '#c0c8d8')}
        {px(11, 6, 1, 1, '#ffd43b')}
        {px(6, 13, 2, 2, '#3d2914')}
        {px(9, 13, 2, 2, '#3d2914')}
      </svg>
    </div>
  )
}
