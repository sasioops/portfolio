import { Award } from 'lucide-react'
import Section from './Section'
import { credentials, toolkit } from '../data/site'

export default function Toolkit() {
  const c = credentials.certification
  return (
    <Section id="toolkit" title="Toolkit">
      <dl className="divide-y divide-line border-b border-line">
        {toolkit.map((t) => (
          <div key={t.group} className="grid gap-1 py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8">
            <dt className="text-muted">{t.group}</dt>
            <dd className="leading-relaxed">{t.items}</dd>
          </div>
        ))}
      </dl>

      <div id="credentials" className="mt-20 grid gap-14 md:grid-cols-2">
        <div>
          <h3 className="heading text-2xl">Certification</h3>
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 flex items-start gap-4 border border-line p-6 transition-colors hover:border-brass"
          >
            <Award size={28} strokeWidth={1} className="mt-0.5 shrink-0 text-brass" aria-hidden="true" />
            <span>
              <span className="heading block text-xl">{c.name}</span>
              <span className="mt-1 block text-muted">
                {c.code}. <span className="fine-link">View credential</span>
              </span>
            </span>
          </a>
        </div>
        <div>
          <h3 className="heading text-2xl">Education</h3>
          <ol className="mt-6 space-y-6">
            {credentials.education.map((e) => (
              <li key={e.school}>
                <p className="leading-snug">{e.school}</p>
                <p className="mt-1 text-[15px] text-muted">
                  {e.detail}, {e.years}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
