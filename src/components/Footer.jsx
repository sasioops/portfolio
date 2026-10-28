import { profile } from '../data/site'

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-[15px] text-muted sm:flex-row sm:justify-between sm:px-10">
      <p>
        © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
      </p>
      <p>{profile.location}</p>
    </footer>
  )
}
