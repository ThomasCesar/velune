import { AlertContext } from "@/contexts/alert-context"
import { useContext } from "react"

export default function useAlert() {
  const ctx = useContext(AlertContext);
  if (!ctx) {
    throw new Error("No context");
  }
  return ctx;
}