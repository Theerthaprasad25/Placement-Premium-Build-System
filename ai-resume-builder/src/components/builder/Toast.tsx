import { useEffect } from 'react'

export default function Toast({
  message,
  onClose,
  duration = 3000,
}: {
  message: string
  onClose: () => void
  duration?: number
}) {
  useEffect(() => {
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [duration, onClose])

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        padding: 'var(--space-2) var(--space-3)',
        background: '#111',
        color: '#fff',
        borderRadius: 'var(--radius)',
        fontSize: 'var(--text-small)',
        fontWeight: 500,
        zIndex: 9999,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      }}
    >
      {message}
    </div>
  )
}
