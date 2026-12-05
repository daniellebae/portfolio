import { useEffect, useState } from 'react'
// full-screen viewer for graphics and photos. the arrows stay pinned to the screen edges
// so they never move between images; arrow keys flip, esc closes.
export default function Lightbox({ items, index, onClose }) {
  const shown = items.filter(x => x.src)
  const start = Math.max(0, shown.indexOf(items[index]))
  const [i, setI] = useState(start)
  const many = shown.length > 1
  const prev = () => setI(n => (n - 1 + shown.length) % shown.length)
  const next = () => setI(n => (n + 1) % shown.length)
  useEffect(() => {
    const k = e => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev() }
    window.addEventListener('keydown', k); const o = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = o }
  }, [onClose, shown.length]) // eslint-disable-line react-hooks/exhaustive-deps
  const it = shown[i]; if (!it) return null
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <button className="btn lightbox-close" onClick={onClose}>Close</button>
      {many && <button className="lightbox-arrow left" onClick={prev} aria-label="Previous">←</button>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={it.src} alt={it.caption || it.alt || ''} className="lightbox-img" />
      {many && <button className="lightbox-arrow right" onClick={next} aria-label="Next">→</button>}
      {many && <span className="lightbox-count" aria-live="polite">{i + 1} / {shown.length}</span>}
    </div>
  )
}
