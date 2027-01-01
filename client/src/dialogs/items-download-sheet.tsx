
import { cn } from "cn";
import { useState } from "react";
import { Loader } from "lucide-react";
import useAlert from "@/hooks/use-alert";
import useItems from "@/hooks/use-items";
import { importItems } from "@/lib/items";
import useBrands from "@/hooks/use-brands";
import { useSheet } from "@/hooks/use-sheet";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/brand-logo";
import type { Brand } from "@customTypes/brands";
import { allItemTypes, type ItemType } from "@customTypes/items";
import { BadgesSelectorMultiple } from "@/components/selector";
import { SheetContentBody, SheetFooterWithClose, SheetHeaderWithClose } from "@/components/ui/sheet";
/**
 * -------------------------------------------------------------
 * Modal for downloading items
 */
export default function ItemsImportSheet() {

  // ### STATES

  const [brandsSelected, setBrandsSelected] = useState<Brand['id'][]>([]);
  const [itemsTypesSelected, setItemsTypesSelected] = useState<string[]>([]);
  const [isImportingItems, setIsImportingItems] = useState<boolean>(false);

  // ### HOOKS

  const alert = useAlert();
  const sheet = useSheet();
  const items = useItems();
  const brands = useBrands();

  // ### HANDLERS

  const handleSelectItemType = (v: string) => {
    setItemsTypesSelected(prev => (itemsTypesSelected.includes(v) ? prev.filter(k => k != v) : [...prev, v]));
  }
  const handleSelectBrand = (v: Brand['id']) => {
    setBrandsSelected(prev => (brandsSelected.includes(v) ? prev.filter(k => k != v) : [...prev, v]));
  }
  const handleImportItems = async () => {
    setIsImportingItems(true);
    const result = await importItems(brandsSelected, itemsTypesSelected as ItemType[]);
    if (!result.success) {
      alert.setAlert(result.error);
      setIsImportingItems(false);
    }
    else {
      items.dispatch({
        action: "LOAD",
        items: result.data
      })
    }
    sheet.closeSheet();
  }

  // ### COMPONENT

  return (
    <>

      <SheetHeaderWithClose title='Import some items' />

      <SheetContentBody>
        <div className="space-y-1 px-5">
          <div className="p-5">
            <p className="mb-5">what brand(s) do you like ?</p>
            <div className="grid grid-cols-3 gap-4">
              {brands.brands.map((brand) => (
                <div
                  key={brand.id}
                  className={cn("h-25 bg-white rounded-md flex flex-col justify-center align-middle box-border p-0 shadow-2xl/10", brandsSelected.includes(brand['id']) && 'border-5 border-primary')}
                  onClick={() => handleSelectBrand(brand['id'])}
                >
                  <BrandLogo brand={brand} className="" />
                </div>
              ))}
            </div>
          </div>
          <div className="border-t p-5">
            <p className="mb-5">what do you need ?</p>
            <BadgesSelectorMultiple
              optionsSelected={itemsTypesSelected}
              options={allItemTypes}
              onSelect={(v) => handleSelectItemType(v)}
              className="gap-2"
              size="large"
            />
          </div>
        </div>
      </SheetContentBody>

      <SheetFooterWithClose closeText="CANCEL">
        <Button variant={"default"} size={"lg"} onClick={() => handleImportItems()}>
          {isImportingItems ? <>LOADING<Loader className="animate-spin" /></> : <>IMPORT ITEMS</>}
        </Button>
      </SheetFooterWithClose>

    </>
  )
}