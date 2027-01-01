import { Outlet } from "react-router";

export default function MobileLayout() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-around relative bg-radial-[at_50%_75%] from-primary/70 to-black to-90%">
      <div className="@container relative w-full sm:max-w-100.5 h-full sm:max-h-218.5 sm:border border-foreground/80 dark:border-foreground/10 sm:rounded-2xl bg-accent dark:bg-black sm:overflow-clip sm:shadow-2xl sm:shadow-background/50">
        <Outlet />
      </div>
    </div>
  )
}