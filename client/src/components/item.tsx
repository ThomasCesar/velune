import { cn } from "cn";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import EmptyState from "./empty-state";
import { Skeleton } from "./ui/skeleton";
import useItems from "@/hooks/use-items";
import { Separator } from "./ui/separator";
import useBrands from "@/hooks/use-brands";
import { useSheet } from "@/hooks/use-sheet";
import ItemSheet from "@/dialogs/item-sheet";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import type { Brand } from "@customTypes/brands";
import useItemsSelect from "@/hooks/use-items-select";
import ItemFormSheet from "@/dialogs/item-form-sheet";
import ItemsImportSheet from "@/dialogs/items-download-sheet";
import { Download, Heart, PlusCircleIcon } from "lucide-react";
import { allItemTypes, type ItemType, type ItemWithBrand } from "@customTypes/items";
/**
 * -----------------------------------------------------
 * Single item component
 */
export function ItemCard({ item, selected, action }: { item: ItemWithBrand, selected?: boolean, action: (item: ItemWithBrand) => void }) {
  return (
    <div
      className="overflow-clip flex flex-col justify-between relative p-1"
      onClick={() => action(item)}
    >
      {item.favorite && <Heart size={20} className="fill-primary stroke-primary absolute top-2 right-2" />}
      <img
        src={item.image.length ? `${API_BASEURL_UPLOADS}items/${item.image}` : undefined}
        alt={item.name}
        className={cn("w-full h-32 object-cover rounded-sm border", (selected ? 'border-5 border-primary' : 'border'))}
      />
      <div className="flex flex-col py-2 gap-0 flex-1">
        <div className="flex justify-between items-center">
          <p>{item.name}</p>
        </div>
        <p className="text-xs text-muted-foreground">{item?.brand?.name || ''}</p>
      </div>
    </div>
  );
}
/**
 * ----------------------------------------------------------
 * Just the skeleton
 */
export function ItemsGridSkeleton({ size }: { size?: number }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {Array.from(Array(size ?? 10).keys()).map(i => <Skeleton key={i} className="h-40" />)}
    </div>
  )
}
/**
 * ----------------------------------------------------------
 * The grid plus filters on top
 */
export function ItemsGridWithFilter({ viewSelected }: { viewSelected?: boolean }) {

  // ### STATES

  const [fitlerItemsSelected, setFilterItemSelected] = useState<boolean>(viewSelected ?? false);
  const [fitlerItemType, setFilterItemType] = useState<ItemType | null>(null);
  const [fitlerItemBrand, setFilterItemBrand] = useState<Brand['id'] | null>(null);

  // ### HOOKS

  const sheet = useSheet();
  const items = useItems();
  const brands = useBrands();
  const itemsSelect = useItemsSelect();

  // ### DERIVED STATES

  // compute all filters

  const allFilters_types = Array.from(new Set(items.items.map(i => i.type)));
  const allFilters_brands = Array.from(new Set(items.items.map(i => i.brandId)));

  // compute items filtered

  const itemsFiltered = items.items.filter(i => {
    if (
      itemsSelect
      && fitlerItemsSelected
      && !itemsSelect.selectedIds.includes(i.id)
    ) {
      return false;
    }
    if (
      (!fitlerItemType || (i.type === fitlerItemType))
      && (!fitlerItemBrand || (i.brandId === fitlerItemBrand))
    ) {
      return true;
    }
    return false;
  })

  // ### COMPONENT

  return (
    <>
      {/* ---- header when selecting */}
      {itemsSelect && (
        <div className="flex justify-between">
          <p>Select som clothes :</p>
          <p className={fitlerItemsSelected ? "text-primary" : "text-muted-foreground"} onClick={() => setFilterItemSelected(prev => !prev)}>{itemsSelect.selectedIds.length} selected</p>
        </div>
      )}
      {/* ---- filters : item types */}
      <div className="space-y-2">
        {/* types */}
        {allFilters_types.length > 1 && (
          <div className="flex gap-2 items-center flex-nowrap w-full overflow-auto scrollbar-none">
            {allFilters_types.length > 1 && allFilters_types.map(type => (
              <Badge
                className="uppercase p-4"
                key={type}
                variant={fitlerItemType === type ? 'default' : 'outline'}
                onClick={() => fitlerItemType === type ? setFilterItemType(null) : setFilterItemType(type)}
              >
                {allItemTypes[type]}
              </Badge>
            ))}
          </div>
        )}
        {/* brands */}
        {allFilters_brands.length > 1 && (
          <div className="flex gap-2 items-center flex-nowrap w-full overflow-auto scrollbar-none">
            {allFilters_brands.map(brandId => {
              const brand = brands.brands.find(b => b.id === brandId);
              return (
                brand &&
                <Badge
                  className="uppercase p-4"
                  key={brandId}
                  variant={fitlerItemBrand === brand.id ? 'default' : 'outline'}
                  onClick={() => fitlerItemBrand === brand.id ? setFilterItemBrand(null) : setFilterItemBrand(brand.id)}
                >
                  {brand.name}
                </Badge>
              )
            })}
          </div>
        )}
      </div>
      {/* ---- Display items */}
      {
        !itemsFiltered.length ?
          // --> empty state
          <EmptyState title="No item" message="No item found.">
            {
              !fitlerItemBrand && !fitlerItemType ?
                (
                  itemsSelect ?
                    <p className="text-muted-foreground text-center">You need to add some items first before creating outfits.</p> :
                    <>
                      <Separator />
                      <Button size={"lg"} onClick={() => sheet.openSheet(<ItemFormSheet />)} >
                        Add your first <PlusCircleIcon />
                      </Button>
                      <Button variant={"secondary"} size={"lg"} onClick={() => sheet.openSheet(<ItemsImportSheet />)} >
                        Or import some <Download />
                      </Button>
                    </>
                ) :
                <p className="text-muted-foreground text-center" >Change your filters.</p>
            }
          </EmptyState> :

          // --> or grid
          <>
            <p>{itemsFiltered.length} clothing item(s)</p>
            <div className="grid grid-cols-3">
              {
                itemsFiltered.sort((i1, i2) => new Date(i2.createdAt).getTime() - new Date(i1.createdAt).getTime())
                  .map(item => (
                    <ItemCard
                      selected={itemsSelect?.selectedIds.includes(item.id)}
                      key={item.id}
                      item={item}
                      action={itemsSelect ? () => itemsSelect.action(item) : () => sheet.openSheet(<ItemSheet item={item} />)}
                    />
                  ))
              }
            </div>
          </>
      }
    </>
  )
}
