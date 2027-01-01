import { createAuthClient } from "better-auth/react"
/**
 * ----------------------------------------------------------
 * Better auth client hook
 */
export const { signIn, signUp, signOut, useSession } = createAuthClient({
  baseURL: `${window.__ENV__?.VITE_CLIENT_BASEURL || import.meta.env.VITE_CLIENT_BASEURL}/api/api/auth` // no other choice
})