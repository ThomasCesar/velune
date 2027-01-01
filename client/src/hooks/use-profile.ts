import { useContext } from "react";
import { ProfileContext } from "@/contexts/profile-context";
/**
 * ----------------------------------------------------
 * Custom hook to use the user's profile
 */
export default function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error("useProfile error");
  }
  return ctx;
}