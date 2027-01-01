import { cn } from "cn";
import { NavLink } from "react-router";
import { CircleUserRound, Home, MirrorRound, Shirt, type LucideIcon } from "lucide-react"

type NavigationLink = {
  label: string,
  icon: LucideIcon,
  link: string
}
const apps: NavigationLink[] = [
  { label: "Home", icon: Home, link: '' },
  { label: "Wardrobe", icon: Shirt, link: 'wardrobe' },
  { label: "Outfits", icon: MirrorRound, link: 'outfits' },
  { label: "Account", icon: CircleUserRound, link: 'account' }
]

export default function NavigationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between h-full">

      {/* To & content */}

      <div className="flex-1 overflow-auto px-3 py-5">
        {children}
      </div>

      {/* Footer buttons */}

      <div className="bg-black dark:bg-card px-2 py-2">
        <div className="flex gap-0 justify-between">
          {apps.map(app => (
            <NavLink
              key={app.label}
              to={`/${app.link}`}
              className={({ isActive }) => cn("flex-1 flex flex-col items-center gap-1 rounded-2xl mx-3 py-2", isActive ? "bg-primary-foreground/15 dark:bg-primary-foreground/5" : "opacity-55")}
            >
              <>
                <app.icon className="h-5 w-5 stroke-white" />
                <p className="text-xs text-white" >{app.label}</p>
              </>
            </NavLink>
          ))}
        </div>
      </div>

    </div>
  );

}