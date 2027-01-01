import { useState } from "react";
import { Link } from "react-router";
import useItems from "@/hooks/use-items";
import useAlert from "@/hooks/use-alert";
import Header from "@/components/header";
import { useSheet } from "@/hooks/use-sheet";
import { Button } from "@/components/ui/button";
import { useOutfits } from "@/hooks/use-outfits";
import EmptyState from "@/components/empty-state";
import { getExampleOutfits } from "@/lib/outfits";
import { Separator } from "@/components/ui/separator";
import OutfitFormSheet from "@/dialogs/outfit-form-sheet";
import { OutfitsCategories, OutfitsCategoriesSkeleton } from "@/components/outfit";
import { ArrowLeft, Download, Loader, PlusCircleIcon, PlusIcon } from "lucide-react";
/**
 * ------------------------------------------------
 * dfgdf
 */
export default function OutfitsPage() {

  // ### STATES

  const [isGetingOutfits, setIsGetingOutfits] = useState(false);

  // ### HOOKS

  const outfits = useOutfits();
  const items = useItems();
  const sheet = useSheet();
  const alert = useAlert();

  // ### HANDLERS

  const handleGetExampleOutfits = async () => {
    setIsGetingOutfits(true);
    const result = await getExampleOutfits();
    if (!result.success) {
      alert.setAlert(result.error);
    }
    else {
      outfits.dispatch({
        action: "LOAD",
        outfits: result.data
      })
    }
    setIsGetingOutfits(false);
  }

  // ### COMPONENT

  return (
    <div className="space-y-8 pb-8">

      <Header text="Your outfits !">
        {
          outfits.outfits.length ?
            <Button variant={"outline"} size={"sm"} className="uppercase" onClick={handleGetExampleOutfits} disabled={isGetingOutfits} >
              {isGetingOutfits ? <>Loading <Loader className="animate-spin" /></> : <>Get more <Download /></>}
            </Button> :
            <></>
        }
      </Header>

      {
        !outfits.loaded ?
          <OutfitsCategoriesSkeleton /> :
          !outfits.outfits.length ?
            <EmptyState title="No outfit" message="You have no outfit.">
              <Separator />
              {
                items.items.length ?
                  (
                    <>
                      <Button disabled={isGetingOutfits} size={"lg"} onClick={() => sheet.openSheet(<OutfitFormSheet />)} >
                        Add your first <PlusCircleIcon />
                      </Button>
                      <Button variant={"secondary"} size={"lg"} disabled={isGetingOutfits} onClick={handleGetExampleOutfits} >
                        {isGetingOutfits ? <>Loading <Loader className="animate-spin" /></> : <>Or generate some <Download /></>}
                      </Button>
                    </>
                  ) :
                  <Link to={'/wardrobe'}>
                    <Button variant={"secondary"} size={"lg"}>
                      <ArrowLeft />Add Some items first
                    </Button>
                  </Link>
              }
            </EmptyState> :
            <OutfitsCategories />
      }

      {
        outfits.outfits.length ?
          <div className="absolute bottom-20 right-3 flex items-center gap-1">
            <Button
              variant={"default"}
              size={"lg"}
              className="uppercase"
              onClick={() => sheet.openSheet(<OutfitFormSheet />)}
            >
              New <PlusIcon />
            </Button>
          </div>
          :
          <></>
      }

    </div>
  )

}