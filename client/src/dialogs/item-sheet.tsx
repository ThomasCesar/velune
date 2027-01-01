import { useState } from "react";
import useAlert from "@/hooks/use-alert";
import useItems from "@/hooks/use-items";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import { useSheet } from "@/hooks/use-sheet";
import ItemFormSheet from "./item-form-sheet";
import BrandLogo from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { deleteItem, updateItem } from "@/lib/items";
import type { ItemWithBrand } from "@customTypes/items";
import { Table, TableBody } from "@/components/ui/table";
import TableDetailRow from "@/components/table-detail-row";
import { ChevronLeft, Edit, Heart, Loader, Trash } from "lucide-react";
import { SheetClose, SheetContentBody, SheetFooterWithClose } from "@/components/ui/sheet";
/**
 * ---------------------------------------------------------
 * sdgdf
 */
export default function ItemSheet({ item }: { item: ItemWithBrand }) {

  // ##### STATES

  const [isLoading, setIsLoading] = useState(false);
  const [itemIsFavorite, setItemIsFavorite] = useState<boolean>(item.favorite)

  const items = useItems();
  const sheet = useSheet();
  const alert = useAlert();

  // ##### HANDLERS

  const handleDeleteItem = async () => {
    setIsLoading(true);
    const result = await deleteItem(item.id);
    setIsLoading(false);
    if (!result.success) {
      alert.setAlert(result.error);
    }
    else {
      items.dispatch({ action: "DELETE", id: item.id });
      sheet.closeSheet();
    }
  }
  const handleToggleFavorite = async () => {
    const result = await updateItem(item.id, { favorite: !itemIsFavorite });
    if (!result.success) {
      alert.setAlert(result.error);
    } else {
      items.dispatch({
        action: "UPDATE",
        id: item.id,
        item: result.data
      })
      setItemIsFavorite(result.data.favorite);
    }
  }
  const handleEditItem = () => {
    sheet.openSheet(<ItemFormSheet item={item} />)
  }

  // ##### COMPONENT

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
        <div className="w-full h-[60vh] relative">
          <img className="w-full h-full object-cover object-center -z-10" src={`${API_BASEURL_UPLOADS}items/${item.image}`} />
          {item.brand && <BrandLogo brand={item.brand} className="absolute bottom-2 right-5 z-100" />}
        </div>
        <div className="p-6 bg-popover z-10 -mt-6 relative rounded-t-4xl flex flex-col gap-3">
          <div className="flex justify-between items-center mb-5">
            <p className="text-2xl ">{item.name}</p>
            <Button size={"icon"} variant={"ghost"} onClick={handleToggleFavorite}>
              <Heart className={itemIsFavorite ? `fill-primary stroke-primary scale-150` : `opacity-50 scale-150`} />
            </Button>
          </div>
          <Table>
            <TableBody>
              <TableDetailRow title="Type">
                {item.type}
              </TableDetailRow>
              <TableDetailRow title="Material">
                <p className="text-wrap">
                  {item.materials.join(' / ')}
                </p>
              </TableDetailRow>
              <TableDetailRow title="Description">
                <p className="text-wrap">{item.description}</p>
              </TableDetailRow>
              {
                item.brand &&
                <TableDetailRow title="Brand">{item.brand.name}</TableDetailRow>
              }
              <TableDetailRow title="Created">
                <p className="text-wrap">{new Date(item.createdAt).toLocaleDateString()}</p>
              </TableDetailRow>
              <TableDetailRow>
                <div className="flex justify-end gap-1">
                  <Button variant={"secondary"} size={"lg"} onClick={handleEditItem} >EDIT<Edit /></Button>
                  <Button variant={"destructive"} size={"lg"} onClick={handleDeleteItem} disabled={isLoading} > {isLoading ? <Loader className="animate-spin" /> : <>DELETE<Trash /></>}</Button>
                </div>
              </TableDetailRow>
            </TableBody>
          </Table>
        </div>
      </SheetContentBody>
      <SheetFooterWithClose />
    </>
  )

}