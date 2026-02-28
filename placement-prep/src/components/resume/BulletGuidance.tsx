import { getBulletGuidance, getBulletsFromText } from '@/lib/bulletGuidance'

export default function BulletGuidance({ text }: { text: string }) {
  const bullets = getBulletsFromText(text)
  if (bullets.length === 0) return null

  const items = bullets
    .map((bullet, i) => {
      const hints = getBulletGuidance(bullet)
      if (hints.length === 0) return null
      return { index: i + 1, hints }
    })
    .filter(Boolean) as { index: number; hints: string[] }[]

  if (items.length === 0) return null

  return (
    <div
      style={{
        marginTop: 'var(--space-1)',
        fontSize: 'var(--text-small)',
        color: 'var(--color-muted)',
        lineHeight: 1.5,
      }}
    >
      {items.map(({ index, hints }) => (
        <div key={index}>
          Bullet {index}: {hints.join(' ')}
        </div>
      ))}
    </div>
  )
}
