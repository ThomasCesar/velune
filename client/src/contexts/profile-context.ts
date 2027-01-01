import { createContext } from "react";
import type { Profile } from '@customTypes/profiles'
/**
 * --------------------------------------------------
 * define a context that holds the users profile information 
 * ( colorimetry & other )
 */
type ProfileContextProps = {
  loaded: boolean,
  profile: Profile | null,
  set: (c: Profile | null) => void
}
export const ProfileContext = createContext<ProfileContextProps | null>(null);