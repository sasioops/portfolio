import Section from './Section'
import { experience } from '../data/site'

export default function Experience() {
  const e = experience
  return (
    <Section
      id="experience"
      title="Experience"
      aside={
        <>
          {e.period}
          <br />
          {e.location}
        </>
      }
    >
      <p className="heading text-3xl sm:text-[2.4rem]">{e.company}</p>
      <p className="mt-2 text-lg text-muted">{e.title}</p>

      <dl className="mt-12 grid border-y border-line sm:grid-cols-3">
        {e.results.map((r, i) => (
          <div
            key={r.text}
            className={`py-7 sm:px-7 ${i > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''} ${
              i === 0 ? 'sm:pl-0' : ''
            }`}
          >
            <dt className="display-md text-[3.4rem] text-brass">{r.figure}</dt>
            <dd className="mt-3 max-w-[26ch] leading-snug text-muted">{r.text}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
        {e.areas.map((a) => (
          <div key={a.name}>
            <h3 className="heading text-2xl">{a.name}</h3>
            <ul className="mt-5 space-y-3.5">
              {a.points.map((p) => (
                <li key={p} className="relative pl-6 leading-relaxed">
                  <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-3 bg-brass" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
