import Header from "@/components/header";
import useItems from "@/hooks/use-items";
import { useSheet } from "@/hooks/use-sheet";
import { Button } from "@/components/ui/button";
import { Download, PlusIcon } from "lucide-react";
import ItemFormSheet from "@/dialogs/item-form-sheet";
import ItemsImportSheet from "@/dialogs/items-download-sheet";
import { ItemsGridSkeleton, ItemsGridWithFilter } from "@/components/item";

export default function WardrobePage() {

  // ### HOOKS

  const sheet = useSheet();
  const items = useItems();

  // ### COMPONENT

  return (
    <div className="space-y-5 pb-8">

      <Header text="Wardrobe">
        {
          items.items.length ?
            <Button variant={"outline"} size={"sm"} className="uppercase" onClick={() => sheet.openSheet(<ItemsImportSheet />)} >
              Get more <Download />
            </Button> :
            <></>
        }
      </Header>

      {
        !items.loaded ?
          <ItemsGridSkeleton /> :
          <ItemsGridWithFilter />
      }

      {
        items.items.length ? (
          <div className="absolute bottom-20 right-3 flex items-center gap-1">
            <Button variant={"default"} size={"lg"} className="uppercase" onClick={() => sheet.openSheet(<ItemFormSheet />)} >
              Add <PlusIcon />
            </Button>
          </div>
        ) : <></>
      }

    </div>
  );
}