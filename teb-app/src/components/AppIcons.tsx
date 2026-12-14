import { useAuth } from '../auth/AuthContext'
import { APPS } from '../lib/apps'

// The other apps as icons under the hero, for members who are logged in
const AppIcons = () => {
  const { user } = useAuth()
  const groups = user?.profile.groups
  if (!Array.isArray(groups) || !groups.includes('medlemmer')) return null

  return (
    <nav aria-label="Appene" className="mt-8 mb-4 flex flex-wrap justify-center gap-1.5 sm:gap-10">
      {APPS.map(app => (
        <a key={app.href} href={app.href} title={app.title} className="group flex w-14 flex-col items-center gap-2 sm:w-20">
          <img
            src={app.icon}
            alt=""
            className="h-12 w-12 rounded-xl shadow-lg shadow-black/40 sm:h-16 sm:w-16 sm:rounded-2xl ring-1 ring-white/10 transition-transform group-hover:-translate-y-0.5"
          />
          <span className="text-center text-[11px] font-medium sm:text-[13px] text-white/70 group-hover:text-white">{app.name}</span>
        </a>
      ))}
    </nav>
  )
}

export default AppIcons
