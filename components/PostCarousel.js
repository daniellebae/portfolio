// one social post: its slides in a swipeable row, in order. clicking a slide opens it full size.
export default function PostCarousel({ post, onOpen }) {
  return (
    <section id={post.slug} className="post">
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <h3 className="text-base font-normal">{post.title}</h3>
        <span className="text-xs" style={{ color: '#6b6b6b' }}>{post.slides.length} {post.slides.length === 1 ? 'slide' : 'slides'}</span>
      </div>
      {post.caption && <p className="text-sm leading-7 mb-5" style={{ color: '#333', maxWidth: '62ch' }}>{post.caption}</p>}
      <div className="post-row" role="list">
        {post.slides.map((s, i) => (
          <button key={s.src} role="listitem" className="post-slide zoomable" onClick={() => onOpen(i)} aria-label={`Enlarge slide ${i + 1}: ${s.alt}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading={i < 4 ? 'eager' : 'lazy'} width="1080" height="1350" />
          </button>
        ))}
      </div>
    </section>
  )
}
