import { useState } from "react";
import useAlert from "@/hooks/use-alert";
import { useSheet } from "@/hooks/use-sheet";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { useOutfits } from "@/hooks/use-outfits";
import OutfitFormSheet from "./outfit-form-sheet";
import { OutfitItems } from "@/components/outfit";
import { deleteOutfit, updateOutfit } from "@/lib/outfits";
import { SheetClose, SheetContentBody } from "@/components/ui/sheet";
import { ChevronLeft, Edit, Heart, Loader, Trash, X } from "lucide-react";
import { allOutfitCategories, type OutfitWithItems } from "@customTypes/outfits";

export default function OutfitSheet({ outfit }: { outfit: OutfitWithItems }) {

  // ### STATES

  const [isLoading, setIsLoading] = useState(false);
  const [outfitIsFavorite, setOutfitIsFavorite] = useState<boolean>(outfit.favorite)

  // ### HOOKS

  const outfits = useOutfits();
  const sheet = useSheet();
  const alert = useAlert();

  // ### HANDLERS

  const handleDeleteOutfit = async () => {
    setIsLoading(true);
    const result = await deleteOutfit(outfit.id);
    setIsLoading(false);
    if (!result.success) {
      alert.setAlert(result.error)
    }
    else {
      outfits.dispatch({ action: "DELETE", id: outfit.id })
      sheet.closeSheet();
    }
  }
  const handleEditOutfit = (goToItemsSelection?: boolean) => {
    sheet.openSheet(<OutfitFormSheet outfit={outfit} openItemsSelection={goToItemsSelection} />)
  }
  const handleToggleFavorite = async () => {
    const result = await updateOutfit(outfit.id, { favorite: !outfitIsFavorite });
    if (result.success) {
      outfits.dispatch({
        action: "UPDATE",
        id: outfit.id,
        outfit: result.data
      })
      setOutfitIsFavorite(result.data.favorite);
    }
  }

  // ### COMPONENT

  return (
    <>
      <SheetContentBody>
        <SheetClose
          render={
            <Button className="absolute top-3 left-3 z-10 bg-black text-white" variant={"ghost"} size={"icon-lg"}>
              <ChevronLeft />
            </Button>
          }
        />
        <div className="relative h-full">
          <img className="w-full h-full object-cover object-bottom -z-10 relative" src={`${API_BASEURL_UPLOADS}outfits/${outfit.image}`} />
          <OutfitItems
            size="large"
            max={4}
            className="absolute top-5 right-5 rounded-sm flex items-center justify-end max-w-30 flex-wrap gap-3 "
            items={outfit.items}
            onClick={() => handleEditOutfit(true)}
          />
          <div className="absolute bottom-5 left-5 right-5 px-4 py-3 flex justify-between items-center bg-background rounded-2xl" >
            <div className="space-y-1">
              <p>{allOutfitCategories[outfit.category]} / {outfit.name}</p>
              <p className="text-xs opacity-60">created {new Date(outfit.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-0">
              <Button variant={"ghost"} size={"icon"} onClick={handleToggleFavorite}>
                <Heart className={outfitIsFavorite ? `fill-primary stroke-primary ` : ``} />
              </Button>
              <Button variant={"ghost"} size={"icon"} onClick={() => handleEditOutfit(false)} >
                <Edit />
              </Button>
              <Button variant={"ghost"} size={"icon"} onClick={handleDeleteOutfit} disabled={isLoading} >
                {isLoading ? <Loader className="animate-spin" /> : <><Trash className="stroke-destructive" /></>}
              </Button>
              <Button onClick={() => sheet.closeSheet()} variant={"ghost"} size={"icon"}>
                <X />
              </Button>
            </div>
          </div>
        </div>

      </SheetContentBody>
    </>
  );
}