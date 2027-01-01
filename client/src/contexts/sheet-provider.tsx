import { useState } from "react";
import { SheetContext } from "./sheet-context";
import { Sheet, SheetContent } from "@/components/ui/sheet";


export function SheetProvider({ children }: { children: React.ReactNode }) {

  const [sheetIsOpen, setSheetIsOpen] = useState(false);
  const [sheetContent, setSheetContent] = useState<React.ReactNode>(<></>);

  return (
    <SheetContext.Provider value={{
      openSheet: (content) => {
        setSheetContent(content);
        setSheetIsOpen(true);
      },
      closeSheet: () => setSheetIsOpen(false)
    }}>
      {children}
      <Sheet
        defaultOpen={false}
        open={sheetIsOpen}
        onOpenChange={setSheetIsOpen}
      >
        <SheetContent side="right" className="min-w-full sm:min-w-auto">
          {sheetContent}
        </SheetContent>
      </Sheet>
    </SheetContext.Provider>
  );
}