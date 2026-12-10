import { useCallback, useEffect, useRef, useState } from 'react'
import { loadGlowRunner } from '../lib/glowRunner'
import { typeDelay } from '../lib/typing'

const LINES = ['Hi!', "You're still here?", 'Click on me :)']
const GAME_LINE = ['Another fun fact about me is that I love Smiskis :) Feel free to stick around and play the Smiski game']

// types each line with the same choppy rhythm as the hero, backspaces, then types the next
// pace: { speed: multiplier on the typing delay, lead: ms before typing, hold: ms a line stays, erase: ms per backspace }
const NORMAL = { speed: 1, lead: 500, hold: 1300, erase: 34 }
const QUICK = { speed: 0.45, lead: 120, hold: 750, erase: 16 } // the footer line: done before anyone scrolls away
function useTyping(LINES, start, pace = NORMAL) {
  const [line, setLine] = useState(0); const [n, setN] = useState(0); const [erasing, setErasing] = useState(false)
  useEffect(() => {
    if (!start) return
    const text = LINES[line]; let t
    if (!erasing) {
      if (n < text.length) t = setTimeout(() => setN(n + 1), n === 0 ? pace.lead : typeDelay(text, n) * pace.speed)
      else if (line < LINES.length - 1) t = setTimeout(() => setErasing(true), pace.hold)
    } else if (n > 0) t = setTimeout(() => setN(n - 1), pace.erase)
    else { setErasing(false); setLine(line + 1) }
    return () => clearTimeout(t)
  }, [start, line, n, erasing, pace])
  return LINES[line].slice(0, n)
}

// a red seal (dojang) with a rooster drawn in single brush lines: born in the year of the wood rooster
function RoosterSeal() {
  const RED = '#E8675B' // lighter red, easier to see on dark stone
  return (
    <svg viewBox="0 0 100 100" className="name-seal" aria-hidden="true">
      <defs>
        <filter id="seal-worn">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="11" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -9 0 0 0 6" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </defs>
      <g filter="url(#seal-worn)">
        <rect x="4" y="4" width="92" height="92" rx="5" fill={RED} />
        <rect x="13" y="13" width="74" height="74" rx="2" style={{ fill: 'var(--bg)' }} />
        <g fill="none" stroke={RED} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M35 27 C33 21 37 19 39 24 C39 18 44 18 44 24 C46 19 50 21 46 28" />
          <path d="M37 41 C31 38 31 28 38 27 C43 26 47 28 47 32" />
          <path d="M37 41 C33 50 34 59 41 65 C47 70 58 70 65 64" />
          <path d="M33 31 L27 33.5 L33 35" />
          <path d="M34 36 C32 40 35 42 37 39" />
          <path d="M47 32 C50 39 53 45 60 46 C63 46 65 44 66 41" />
          <path d="M66 41 C67 29 77 23 83 31" />
          <path d="M65 47 C71 36 81 37 82 46" />
          <path d="M65 54 C74 47 82 53 78 63" />
          <path d="M78 63 C74 66 69 66 65 64" />
          <path d="M46 51 C53 46 61 50 59 58 C55 61 50 59 46 54" />
          <path d="M48 69 L47 78 M47 78 L43 81 M47 78 L51 81" />
          <path d="M57 69 L58 78 M58 78 L54 81 M58 78 L62 81" />
        </g>
        <circle cx="39" cy="31" r="1.6" fill={RED} />
      </g>
    </svg>
  )
}

function GameModal({ onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    let game = null, alive = true
    loadGlowRunner().then(() => {
      if (!alive || !ref.current) return
      game = window.GlowRunner.mount(ref.current, { background: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#2E2C29' })
      ref.current.focus({ preventScroll: true })
    })
    const k = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => { alive = false; game && game.destroy(); window.removeEventListener('keydown', k); document.body.style.overflow = overflow }
  }, [onClose])
  const line = useTyping(GAME_LINE, true)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6" style={{ background: 'rgba(var(--bg-rgb),.9)', backdropFilter: 'blur(18px)' }}
      role="dialog" aria-modal="true" aria-label="Glow Runner game" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-3xl bg-[var(--bg)] rounded-3xl p-6 md:p-10" style={{ border: '1px solid var(--line)', boxShadow: '0 30px 80px rgba(0,0,0,.35)' }}>
        <div className="flex justify-between items-start mb-6">
          <div className="pr-6"><p className="game-line" aria-label={GAME_LINE[0]}><span aria-hidden="true">{line}<span className="caret" /></span></p><h2 className="text-2xl font-normal">Glow Runner</h2></div>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
        <canvas ref={ref} />
        <p className="text-center text-[11px] mt-5" style={{ color: 'var(--faint)' }}>Space / ↑ jump · ↓ duck (swipe down on mobile) · A new friend every round</p>
      </div>
    </div>
  )
}

export default function EasterEgg() {
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(false)
  const btn = useRef(null)
  const text = useTyping(LINES, seen, QUICK)

  useEffect(() => { loadGlowRunner().catch(() => {}) }, []) // warm up the game in the background
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.1 })
    btn.current && io.observe(btn.current); return () => io.disconnect()
  }, [])

  const close = useCallback(() => { setOpen(false); btn.current && btn.current.focus({ preventScroll: true }) }, [])

  return (
    <div data-no-decrypt>
      <button ref={btn} onClick={() => setOpen(true)} className="egg" aria-label="Hi! You're still here? Click on me to play a little game. Fun fact: I was born in the year of the Wood Rooster">
        <span className="egg-line" aria-hidden="true">{text}<span className="caret" /></span>
        <span className="egg-row">
          <span />
          <RoosterSeal />
          <span className="egg-fact" aria-hidden="true">Born in the year<br />of the Wood Rooster</span>
        </span>
      </button>
      {open && <GameModal onClose={close} />}
    </div>
  )
}
