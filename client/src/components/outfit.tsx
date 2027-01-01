import { cn } from "cn";
import { Heart } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import { useSheet } from "@/hooks/use-sheet";
import type { Item } from "@customTypes/items";
import OutfitSheet from "@/dialogs/outfit-sheet";
import { useOutfits } from "@/hooks/use-outfits";
import { allOutfitCategories, type OutfitWithItems } from "@customTypes/outfits";
/**
 * ------------------------------------------------------
 * Small row of the items pictures 
 */
export function OutfitItems({ items, max = 2, size = 'default', ...props }: { items: Item[], max?: number, size?: 'small' | 'default' | 'large' } & React.ComponentProps<"div">) {
  const boxClasses: Record<typeof size, string> = {
    large: 'w-15 h-15 leading-15',
    default: 'w-10 h-10 leading-10',
    small: 'w-8 h-8 leading-8'
  }
  return (
    <div {...props}>
      {items.slice(0, max).map((i, idx) => <img src={`${API_BASEURL_UPLOADS}items/${i.image}`} key={idx} className={cn("rounded-sm object-cover shadow-lg border", boxClasses[size])} />)}
      {items.length > max && <span className={cn("rounded-sm bg-background border-2 text-center text-sm text-muted-foreground box-border", boxClasses[size])}>+{items.length - max}</span>}
    </div>
  )
}
/**
 * ---------------------------------------------------------------------
 * Main card component for an outfit
 */
export function OutfitCard({ outfit, scrollview = true }: { outfit: OutfitWithItems, scrollview?: boolean }) {
  const sheet = useSheet();
  return (
    <div
      className={cn((scrollview ? 'min-w-35 max-w-35 snap-end' : ''))}
      onClick={() => sheet.openSheet(<OutfitSheet outfit={outfit} />)}
    >
      <div className="relative w-full h-50 rounded-sm overflow-clip">
        <img src={`${API_BASEURL_UPLOADS}outfits/${outfit.image}`} className="w-full h-full object-cover" />
        {outfit.favorite && <Heart size={20} className="fill-primary stroke-primary absolute top-1 right-1" />}
        <div className="absolute bottom-0 w-full p-1">
          <OutfitItems size="small" className="flex items-center justify-end gap-1" items={outfit?.items || []} />
        </div>
      </div>
      <div className="space-y-0 py-1">
        <p className="text-sm">{outfit.name}</p>
      </div>
    </div>
  )
}
/**
 * ---------------------------------------------------------------------
 * skeleton for a row
 */
export function OutfitsCategoriesSkeleton() {
  return (
    <div className="flex items-top gap-3 flex-nowrap overflow-auto snap-x snap-mandatory scrollbar-none">
      {Array.from(Array(3).keys()).map(i => <Skeleton key={i} className="h-50 w-35" />)}
    </div>
  )
}
/**
 * ---------------------------------------------------------------------
 * all rows, one for each category
 */
export function OutfitsCategories() {

  // ### HOOKS

  const outfits = useOutfits();

  // ### COMPONENT

  return (
    Array.from(new Set(outfits.outfits.map(o => o.category))).map(cat => {
      const categoryOutfits = outfits.outfits.filter(o => o.category == cat)
      return (
        <div key={cat} className="space-y-2">
          <p className="">
            {allOutfitCategories[cat]}
            <span className="text-muted-foreground"> ({categoryOutfits.length})</span>
          </p>
          <div className="flex items-top gap-3 flex-nowrap overflow-auto snap-x snap-mandatory scrollbar-none">
            {(categoryOutfits).sort((o1, o2) => new Date(o2.createdAt).getTime() - new Date(o1.createdAt).getTime()).map(outfit => <OutfitCard key={outfit.id} outfit={outfit} />)}
          </div>
        </div>
      )
    })
  )

}