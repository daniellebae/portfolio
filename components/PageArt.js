import { useEffect } from 'react'
// faint ink-wash painting in the corner and the page name written down the left margin (Korean, top to bottom)
export default function PageArt({ art, label }) {
  // brush dividers outside a Reveal block paint in when they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('drawn'); io.unobserve(e.target) } }), { threshold: .4 })
    document.querySelectorAll('.brush-top').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <>
      {/* one painting in the corner, or a pair split across both edges as if it continues behind the page */}
      {art && (Array.isArray(art)
        ? art.map((a, i) => <img key={a} className={`page-art pair ${i === 0 ? 'left' : ''}`} src={`/images/art/${a}`} alt="" aria-hidden="true" />)
        : <img className="page-art" src={`/images/art/${art.includes('.') ? art : art + '.svg'}`} alt="" aria-hidden="true" />)}
      {label && <div className="side-label" lang="ko" aria-hidden="true"><span>{label}</span><i className="side-seal" /></div>}
    </>
  )
}
