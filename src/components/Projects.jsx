import Section from './Section'
import { VmDiagram, VnetDiagram } from './Diagrams'
import { projects } from '../data/site'

const diagrams = { vm: VmDiagram, vnet: VnetDiagram }

export default function Projects() {
  return (
    <Section id="projects" title="Projects" aside="Built on Azure to practise production-grade setups end to end.">
      <div className="space-y-20">
        {projects.map((p, i) => {
          const Diagram = diagrams[p.id]
          return (
            <article
              key={p.id}
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-14 ${i % 2 ? 'md:[&>figure]:order-2' : ''}`}
            >
              <figure className="border border-line bg-panel/60 p-5 sm:p-7">
                <Diagram />
              </figure>
              <div>
                <h3 className="heading text-[1.9rem]">{p.title}</h3>
                <ul className="mt-6 space-y-3.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="relative pl-6 leading-relaxed">
                      <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-3 bg-brass" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[15px] text-muted">{p.stack.join(', ')}</p>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
