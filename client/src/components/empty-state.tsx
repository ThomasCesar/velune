import type React from "react";
import { Ghost } from "lucide-react";

/**
 * ---------------------------------------------------------
 * Props for the empty state
 */
type EmptyStateProps = {
  title: string;
  message: string;
  children?: React.ReactNode
}
/**
 * ----------------------------------------------------------
 * Just a basic static empty state
 */
export default function EmptyState({ title, message, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col gap-5 items-center dark:bg-card dark:bg-linear-to-bl dark:from-accent dark:to-accent/50 p-10 dark:rounded-2xl">
      <Ghost size={50} className="stroke-primary/50 dark:stroke-primary-foreground/50" />
      <p>{title}</p>
      <p className="text-muted-foreground text-center text-balance">{message}</p>
      {children}
    </div>
  )
}