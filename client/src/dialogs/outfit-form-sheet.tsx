import { cn } from "cn";
import useAlert from "@/hooks/use-alert";
import useItems from "@/hooks/use-items";
import { Activity, useState } from "react";
import { useSheet } from "@/hooks/use-sheet";
import { Input } from "@/components/ui/input";
import type { Item } from "@customTypes/items";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { useOutfits } from "@/hooks/use-outfits";
import { OutfitItems } from "@/components/outfit";
import { Textarea } from "@/components/ui/textarea";
import { BadgesSelector } from "@/components/selector";
import { ItemsGridWithFilter } from "@/components/item";
import { Table, TableBody } from "@/components/ui/table";
import { UploadImageZone } from "@/components/upload-zone";
import TableDetailRow from "@/components/table-detail-row";
import { ItemsSelectContext } from "@/contexts/items-select-context";
import { createOutfit, generateOutfitPicture, updateOutfit } from "@/lib/outfits";
import { SheetContentBody, SheetFooter, SheetHeader } from "@/components/ui/sheet";
import { ArrowRight, CheckCircle, Loader, Loader2, Shirt, Sparkle } from "lucide-react";
import { allOutfitCategories, type Outfit, type OutfitCategory, type OutfitForCreate, type OutfitForUpdate, type OutfitWithItems } from "@customTypes/outfits";
/**
 * ------------------------------------------------------
 * The full outfit form
 */
export default function OutfitFormSheet({ outfit, openItemsSelection }: { outfit?: OutfitWithItems, openItemsSelection?: boolean }) {

  // ### STATES

  const [outfitName, setOutfitName] = useState<Outfit['name']>(outfit?.name || '');
  const [outfitDescription, setOutfitDescription] = useState<Outfit['description']>(outfit?.description || null);
  const [outfitCategory, setOutfitCategory] = useState<string | null>(outfit?.category || null);
  const [OutfitItemsIds, setOutfitItemsIds] = useState<Item["id"][]>(outfit ? outfit.items.map(o => o.id) : [])

  const [outfitImageFile, setOutfitImageFile] = useState<File | undefined>(undefined);
  const [outfitGeneratedImage, setOutfitGeneratedImage] = useState<string | undefined>(undefined);

  const [selectingItems, setSelectingItems] = useState(openItemsSelection ? true : (!outfit ? true : false));
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // ### HOOKS

  const items = useItems();
  const outfits = useOutfits();
  const sheet = useSheet();
  const alert = useAlert();

  // ### HANDLERS

  const handleSelectItem = (item: Item) => {
    setOutfitItemsIds(prev => (prev.includes(item.id) ? prev.filter(itemId => itemId !== item.id) : [...prev, ...[item.id]]))
  }
  const handleSaveOutfit = async () => {

    setIsLoading(true);

    // edit existing outfit

    if (outfit) {
      const partialOutfit: OutfitForUpdate = {
        name: outfitName,
        description: outfitDescription,
        category: outfitCategory as OutfitCategory,
        itemsIds: OutfitItemsIds,
        image: outfitImageFile ?? outfitGeneratedImage
      }
      const result = await updateOutfit(outfit.id, partialOutfit);
      if (!result.success) {
        alert.setAlert(result.error);
        setIsLoading(false);
        return;
      }
      outfits.dispatch({
        action: "UPDATE",
        id: outfit.id,
        outfit: result.data
      });
      setIsLoading(false);
      sheet.closeSheet();
    }

    // add new outfit

    else {
      if (
        !outfitImageFile
        && !outfitGeneratedImage
      ) {
        alert.setAlert("Choose an image !");
        setIsLoading(false);
        return;
      }
      const newOutfit: OutfitForCreate = {
        name: outfitName,
        description: outfitDescription,
        category: outfitCategory as OutfitCategory,
        itemsIds: OutfitItemsIds,
        image: outfitImageFile ? outfitImageFile : outfitGeneratedImage as string
      }
      const result = await createOutfit(newOutfit);
      setIsLoading(false);
      if (!result.success) {
        alert.setAlert(result.error);
      }
      else {
        outfits.dispatch({
          action: "ADD",
          outfits: [result.data]
        })
        sheet.closeSheet();
      }
    }
  }
  const handleGenerateOutfit = async () => {
    setIsGeneratingImage(true);
    setIsLoading(true);
    const result = await generateOutfitPicture(OutfitItemsIds);
    if (result.success) {
      setOutfitImageFile(undefined);
      setOutfitGeneratedImage(result.data);
    }
    else {
      alert.setAlert(result.error)
    }
    setIsGeneratingImage(false);
    setIsLoading(false);
  }
  const handleLoadImage = (file: File) => {
    setOutfitImageFile(file);
    setOutfitGeneratedImage(undefined);
  }

  // ### COMPONENT

  return (
    <>

      {/* HEADER */}

      <SheetHeader>
        <span className="text-2xl">{outfit ? <>Edit outfit</> : <>New outfit</>}</span>
      </SheetHeader>

      <SheetContentBody>

        {/* -- STEP 1 : SELECT ALL THE CLOTHING ITEMS  -- */}

        <Activity mode={selectingItems ? "visible" : "hidden"}>
          <ItemsSelectContext.Provider value={{ selectedIds: OutfitItemsIds, action: handleSelectItem }}>
            <div className="space-y-5 px-6">
              <ItemsGridWithFilter viewSelected={outfit ? true : false} />
            </div>
          </ItemsSelectContext.Provider>
        </Activity>

        {/* -- STEP 2 : PHOTO, CATEGORY, SAVE -- */}

        <Activity mode={!selectingItems ? "visible" : "hidden"}>
          <div className="flex flex-col gap-3 justify-start px-6">
            <div className="flex flex-col gap-2">
              {
                isGeneratingImage || outfitGeneratedImage ?
                  <div className={cn("w-full h-[40vh] bg-muted-foreground/10 rounded-2xl overflow-clip p-3 mb-3 flex items-center justify-center", isGeneratingImage && "animate-pulse")}>
                    {
                      outfitGeneratedImage ?
                        <img
                          src={`${API_BASEURL_UPLOADS}outfits/${outfitGeneratedImage}`}
                          className="w-full h-full object-contain object-top duration-1000 fade-in"
                        /> :
                        <Loader2 className="animate-spin stroke-primary-foreground" />
                    }
                  </div> :
                  <UploadImageZone
                    initialImageUrl={outfit?.image ? `${API_BASEURL_UPLOADS}outfits/${outfit?.image}` : undefined}
                    onLoadFile={handleLoadImage}
                  />
              }
              <div className="flex justify-between items-center"  >
                <div onClick={() => setSelectingItems(true)}>
                  {
                    OutfitItemsIds.length > 0 ?
                      <OutfitItems className="flex rounded-sm items-center justify-end gap-1" items={items.items.filter(i => OutfitItemsIds.includes(i.id))} /> :
                      <Button variant={"secondary"} size={"lg"}>Select items <Shirt /></Button>
                  }
                </div>
                <Button
                  variant={"default"}
                  size={"default"}
                  onClick={handleGenerateOutfit}
                  disabled={isGeneratingImage}
                >
                  {isGeneratingImage ? <>LOADING <Loader className="animate-spin" /></> : <>GENERATE<Sparkle /></>}
                </Button>
              </div>
            </div>
            <Table>
              <TableBody>
                <TableDetailRow title="Category">
                  <div className="flex justify-end">
                    <BadgesSelector onSelect={setOutfitCategory} optionSelected={outfitCategory} options={allOutfitCategories} placeholder="Select category" />
                  </div>
                </TableDetailRow>
                <TableDetailRow title="Title">
                  <Input placeholder="Title of item" value={outfitName} onChange={e => setOutfitName(e.target.value)} />
                </TableDetailRow>
                <TableDetailRow title="Description">
                  <Textarea placeholder="Type your message here." className="w-full" value={outfitDescription || ''} onChange={e => setOutfitDescription(e.target.value)} />
                </TableDetailRow>
              </TableBody>
            </Table>
          </div>
        </Activity>

      </SheetContentBody >

      {/* FOOTER */}

      <SheetFooter>
        {
          selectingItems ?
            <>
              <Button variant={"default"} onClick={() => setSelectingItems(false)} >
                NEXT<ArrowRight />
              </Button>
              <Button variant={"outline"} onClick={() => sheet.closeSheet()} >
                CANCEL
              </Button>
            </>
            :
            <>
              <Button
                variant={"default"}
                onClick={handleSaveOutfit}
                disabled={isLoading}
              >
                {isLoading ? <>LOADING <Loader className="animate-spin" /></> : <>SAVE OUTFIT<CheckCircle /></>}
              </Button>
              <Button variant={"outline"} onClick={() => sheet.closeSheet()} >
                CANCEL
              </Button>
            </>
        }
      </SheetFooter >
    </>
  )

}