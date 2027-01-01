import { createContext } from "react";

type AlertContextProps = {
  setAlert: (s: string | null) => void
}

export const AlertContext = createContext<AlertContextProps | null>(null);