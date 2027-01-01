import { getProfile } from "@/lib/users";
import { useEffect, useState } from "react";
import { ProfileContext } from "./profile-context";
import type { Profile } from "@customTypes/profiles";
/**
 * ---------------------------------------------------------------------
 * Provide the user's profile data to child components
 */
export default function ProfileProvider({ children }: { children: React.ReactNode }) {

  // ### STATES

  const [loaded, setLoaded] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);

  // ### EFFECT

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await getProfile();
      setProfile(res.success ? res.data : null);
      setLoaded(true);
    }
    fetchProfile();
  }, [])

  // ### PROVIDER

  return (
    <ProfileContext.Provider value={{ loaded, profile, set: setProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}