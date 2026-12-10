// one social post: a quietly bolded title, then all of its slides laid out in a grid (no scrolling).
// clicking a slide opens it full size.
export default function PostCarousel({ post, onOpen, first = false, showTitle = true }) {
  return (
    <section id={post.slug} className={`post${first ? ' first' : ''}`}>
      {showTitle && <h3 className="post-title">{post.title}</h3>}
      <div className={`post-grid${post.wide ? ' wide' : ''}`}>
        {post.slides.map((s, i) => (
          <button key={s.src} className="post-slide zoomable" onClick={() => onOpen(i)} aria-label={`Enlarge slide ${i + 1} of ${post.slides.length}: ${s.alt}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading="lazy" width="1080" height="1350" style={post.ratio ? { aspectRatio: post.ratio } : undefined} />
          </button>
        ))}
      </div>
    </section>
  )
}
