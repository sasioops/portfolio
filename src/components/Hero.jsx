import { motion, useReducedMotion } from 'motion/react'
import Pipeline from './Pipeline'
import { profile } from '../data/site'

export default function Hero() {
  const reduced = useReducedMotion()
  const rise = (delay) =>
    reduced
      ? {}
      : {
          initial: { y: '108%' },
          animate: { y: 0 },
          transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 sm:pt-24 lg:pb-32">
      <motion.p
        className="text-[15px] tracking-wide text-muted"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {profile.role}, {profile.location}
      </motion.p>

      <h1 className="display mt-6 text-[clamp(4.2rem,15vw,12.5rem)]">
        <span className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" {...rise(0.1)}>
            {profile.firstName}
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.08em] sm:pl-[12%]">
          <motion.span className="block" {...rise(0.22)}>
            {profile.lastName}
          </motion.span>
        </span>
      </h1>

      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <motion.p
          className="max-w-[34ch] text-xl leading-relaxed sm:text-[1.4rem]"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          {profile.intro}
        </motion.p>
        <motion.div
          className="flex gap-8 text-[17px]"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <a href={`mailto:${profile.email}`} className="fine-link">
            Email
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="fine-link">
            LinkedIn
          </a>
          <a href="#contact" className="fine-link">
            Contact
          </a>
        </motion.div>
      </div>

      <div className="mt-20 border-t border-line pt-10 sm:mt-24">
        <p className="mb-8 text-[15px] text-muted">How a change reaches production</p>
        <Pipeline />
      </div>
    </section>
  )
}
