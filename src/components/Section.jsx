// Shared section frame: serif title in a left rail, content to the right.
export default function Section({ id, title, aside, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:py-28 ${className}`}>
      <div className="grid gap-10 border-t border-ink pt-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className="heading text-4xl sm:text-5xl lg:text-[2.6rem]">{title}</h2>
          {aside && <div className="mt-4 text-[15px] leading-relaxed text-muted">{aside}</div>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}
