import { Link } from "react-router";
import { RotateCcw } from "lucide-react";
import { useSheet } from "@/hooks/use-sheet";
import { Button } from "@/components/ui/button";
import { ProfileColorimetry } from "@/components/profile";
import { SheetContentBody, SheetFooterWithClose, SheetHeaderWithClose } from "@/components/ui/sheet";
/**
 * ----------------------------------------------------------------------------
 * Sheet diialog with the user's profile colorimetry infos and a way 
 * to save a new one
 */
export function ProfileColorimetrySheet() {

  // ### HOOKS

  const sheet = useSheet();

  // ### COMPONENT

  return (
    <>
      <SheetHeaderWithClose title='Your color profile' />
      <SheetContentBody>
        <div className="px-5">
          <ProfileColorimetry />
        </div>
      </SheetContentBody>
      <SheetFooterWithClose>
        <Link to={`/onboarding?stage=upload`} >
          <Button variant={"outline"} onClick={() => sheet.closeSheet()} className="w-full">DO IT AGAIN <RotateCcw /></Button>
        </Link>
      </SheetFooterWithClose>
    </>
  )
}