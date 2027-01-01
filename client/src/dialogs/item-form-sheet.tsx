
import { useState } from "react";
import useItems from "@/hooks/use-items";
import useAlert from "@/hooks/use-alert";
import useBrands from "@/hooks/use-brands";
import { useSheet } from "@/hooks/use-sheet";
import { Input } from "@/components/ui/input";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { createItem, updateItem } from "@/lib/items";
import { Table, TableBody } from "@/components/ui/table";
import { UploadImageZone } from "@/components/upload-zone";
import TableDetailRow from "@/components/table-detail-row";
import { SheetContentBody, SheetFooterWithClose, SheetHeaderWithClose } from "@/components/ui/sheet";
import { BadgesSelector, BadgesSelectorMultiple, Selector, type SelectorOptions } from "@/components/selector";
import { type ItemType, type ItemMaterial, type ItemWithBrand, defaultItemType, type ItemForUpdate, type ItemForCreate, allItemTypes, allItemMaterials } from "@customTypes/items";

export default function ItemFormSheet({ item }: { item?: ItemWithBrand }) {

  // ### STATES

  const [itemName, setItemName] = useState(item?.name || '');
  const [itemDescription, setItemDescription] = useState(item?.description || '');
  const [itemImage, setItemImage] = useState<File | undefined>(undefined);
  const [itemType, setItemType] = useState<ItemType>(item?.type || defaultItemType);
  const [itemMaterials, setItemMaterials] = useState<string[]>(item?.materials || []);
  const [itemBrandId, setItemBrandId] = useState<string | null>(item?.brandId || null);
  const [isLoading, setIsLoading] = useState(false);

  // ### HOOKS

  const items = useItems();
  const brands = useBrands();
  const sheet = useSheet();
  const alert = useAlert();

  // --- DERIVED STATES

  const allBrandsForSelect: SelectorOptions = Object.fromEntries(brands.brands.map((b) => [b.id, b.name]));

  // ### HANDLERS

  const handleSelectMaterial = (v: string) => {
    setItemMaterials(prev => itemMaterials.includes(v) ? prev.filter(k => k != v) : [...prev, v])
  }
  const handleSaveItem = async () => {

    setIsLoading(true);

    // --> verification

    if (!itemMaterials.length || !itemBrandId) {
      alert.setAlert('Missing info !');
      setIsLoading(false);
      return;
    }

    // --> update the item (PATCH) if it exists

    if (item) {
      const partialItem: ItemForUpdate = {
        name: itemName,
        description: itemDescription,
        materials: itemMaterials as ItemMaterial[],
        type: itemType
      };
      if (itemImage) {
        partialItem.image = itemImage;
      }
      const result = await updateItem(item.id, partialItem);
      setIsLoading(false);
      if (!result.success) {
        alert.setAlert(result.error)
      }
      else {
        items.dispatch({
          action: "UPDATE",
          id: item.id,
          item: result.data
        })
      }
    }

    // --> or create a new item (POST)

    else {
      if (!itemImage) {
        setIsLoading(false);
        alert.setAlert("Missing stuff image !")
        return;
      }
      const newItem: ItemForCreate = {
        name: itemName,
        description: itemDescription,
        materials: itemMaterials as ItemMaterial[],
        type: itemType,
        brandId: itemBrandId,
        image: itemImage
      }
      const result = await createItem(newItem);
      setIsLoading(false);
      if (!result.success) {
        alert.setAlert(result.error);
      }
      else {
        items.dispatch({
          action: "ADD",
          items: [result.data]
        })
      }
    }
    sheet.closeSheet();
  }

  // ### COMPONNENT

  return (
    <>
      <SheetHeaderWithClose title={item ? `Edit item` : `Add item`} />
      <SheetContentBody>
        <div className="flex flex-col gap-3 justify-start px-6">
          <UploadImageZone initialImageUrl={item?.image ? `${API_BASEURL_UPLOADS}items/${item.image}` : undefined} onLoadFile={setItemImage} />
          <Table>
            <TableBody>
              <TableDetailRow >
                <BadgesSelector options={allItemTypes} optionSelected={itemType} onSelect={(v) => setItemType(v as ItemType)} />
              </TableDetailRow>
              <TableDetailRow >
                <BadgesSelectorMultiple
                  options={allItemMaterials}
                  optionsSelected={itemMaterials}
                  placeholder="Select material"
                  onSelect={handleSelectMaterial}
                  className="justify-end"
                />
              </TableDetailRow>
              <TableDetailRow title="Brand">
                <Selector options={allBrandsForSelect} optionSelected={itemBrandId} placeholder="Select Brand" onSelect={setItemBrandId} />
              </TableDetailRow>
              <TableDetailRow title="Title">
                <Input placeholder="Title of item" value={itemName} onChange={e => setItemName(e.target.value)} />
              </TableDetailRow>
              <TableDetailRow title="Description">
                <Textarea placeholder="Type your message here." value={itemDescription} onChange={e => setItemDescription(e.target.value)} />
              </TableDetailRow>
            </TableBody>
          </Table>
        </div>
      </SheetContentBody>
      <SheetFooterWithClose closeText="CANCEL">
        <Button
          variant={"default"}
          onClick={handleSaveItem}
          disabled={isLoading}
        >
          {isLoading ? <>LOADING <Loader className="animate-spin" /></> : <>SAVE ITEM<CheckCircle /></>}
        </Button>
      </SheetFooterWithClose>
    </>
  )
}