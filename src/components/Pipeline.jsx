import { motion, useReducedMotion } from 'motion/react'
import { pipeline } from '../data/site'

// The delivery path, engraved as a single hairline. It draws once on load,
// each station lights in turn, then a brass bead travels the line slowly.
export default function Pipeline() {
  const reduced = useReducedMotion()
  const start = 0.9
  const step = 0.28

  return (
    <figure aria-label="Delivery pipeline: commit, build, push, deploy, observe">
      <ol className="relative grid gap-7 pl-8 md:grid-cols-5 md:gap-6 md:pl-0 md:pt-10">
        {/* Hairline: vertical on phones, horizontal from md up */}
        <motion.span
          aria-hidden="true"
          className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-line md:hidden"
          initial={reduced ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.4, delay: start - 0.5, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-line md:block"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, delay: start - 0.5, ease: [0.65, 0, 0.35, 1] }}
        />
        {!reduced && (
          <motion.span
            aria-hidden="true"
            className="absolute top-[3px] hidden h-[5px] w-10 rounded-full bg-linear-to-r from-transparent via-brass to-transparent md:block"
            initial={{ left: '-5%', opacity: 0 }}
            animate={{ left: ['-5%', '100%'], opacity: [0, 1, 1, 0] }}
            transition={{
              delay: start + pipeline.length * step + 0.4,
              duration: 6,
              repeat: Infinity,
              repeatDelay: 2.5,
              ease: 'linear',
            }}
          />
        )}

        {pipeline.map((p, i) => (
          <li key={p.tool} className="relative">
            <motion.span
              aria-hidden="true"
              className="absolute -left-8 top-[7px] size-[11px] rounded-full border border-brass bg-paper md:-top-10 md:left-0"
              initial={reduced ? false : { scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: start + i * step }}
            >
              <motion.span
                className="absolute inset-[2px] rounded-full bg-brass"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: start + i * step + 0.15 }}
              />
            </motion.span>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: start + i * step + 0.1 }}
            >
              <p className="heading text-[1.35rem]">{p.tool}</p>
              <p className="mt-1 text-[15px] text-muted">{p.step}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </figure>
  )
}
