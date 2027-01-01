import { cn } from "cn";
import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { AlertContext } from "./alert-context";
/**
 * ------------------------------------------------------------
 * dfgdfg
 */
export default function AlertProvider({ children }: { children: React.ReactNode }) {

  // ### STATES

  const [alertVisible, setAlertVisible] = useState<boolean>(false);
  const [alert, setAlert] = useState<string | null>(null);

  // ### HANDLERS

  const handleTriggerAlert = (s: string | null): void => {
    setAlert(s);
    setAlertVisible(true);
    setTimeout(() => setAlertVisible(false), 3000);
  }

  // ### COMPONENTS

  return (
    <AlertContext.Provider value={{ setAlert: handleTriggerAlert }}>
      <div className={cn("fixed top-0 left-0 right-0 bg-popover border-b p-4 z-100 ease-in-out duration-150", (!alertVisible ? "-translate-y-full" : "translate-y-0"))}>
        <div className="flex items-center gap-2">
          <TriangleAlert className="stroke-destructive" />
          <p className="text-destructive">{alert}</p>
        </div>
      </div>
      {children}
    </AlertContext.Provider>
  )
}