import type React from "react";
import { Card, CardContent } from "./ui/card";
import { cn } from "cn";
/**
 * -------------------------------------------------
 * Just restyle a little the card component
 */
export function Block({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <Card className={cn("ring-0 shadow-2xl/5", className)} >
      {children}
    </Card>
  )
}
/**
 * ---------------------------------------------------------
 * A card in the settings menu
 */
export function BlockContent({ children }: { children: React.ReactNode }) {
  return (
    <CardContent className="flex justify-between gap-5 items-center border-0 outline-0">
      {children}
    </CardContent>
  )
}