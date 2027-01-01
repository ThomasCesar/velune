// ######################################################################## FROM SCHEMA
/**
 * ------------------------------------------------------------
 * Default type from schema : Profile
 */
export type Profile = {
  id: string;
  gender: ProfileGender | null;
  birthYear: number | null;
  height: number | null;
  weight: number | null;
  image: string | null;
  skinHex: string | null;
  contrast: ProfileContrast | null;
  lightness: ProfileLightness | null;
  undertone: ProfileUndertone | null;
  season: ProfileSeason | null;
  subSeason: ProfileSubSeason | null;
  userId: string;
  createdAt: Date;
}
/**
 * ------------------------------------------------------------
 * Default type from schema : seasons
 */
export type ProfileSeason = "Spring" | "Summer" | "Autumn" | "Winter";
/**
 * --------------------------------------------------------------
 * Default type from schema : gender
 */
export type ProfileGender = "Male" | "Female" | "Robot";
/**
 * ------------------------------------------------------------
 * Default type from schema : sub seasons
 */
export type ProfileSubSeason = "Light" | "Warm" | "True" | "Soft" | "Dark" | "Bright";
/**
 * ------------------------------------------------------------
 * Default type from schema : skin contrast
 */
export type ProfileContrast = "Low" | "Medium" | "High";
/**
 * ------------------------------------------------------------
 * Default type from schema : skin lightness
 */
export type ProfileLightness = "Medium" | "Light" | "Deep";
/**
 * ------------------------------------------------------------
 * Default type from schema : skin undertone
 */
export type ProfileUndertone = "Warm" | "Cool" | "Neutral";
// ######################################################################## CUSTOM TYPES
/**
 * --------------------------------------------------------------
 * Custom type : when creating a profile
 */
export type ProfileForCreate = Omit<Profile, "id" | "userId" | "createdAt" | "image"> & { image: File }
/**
 * -------------------------------------------------------------
 * Custom type : when updating a profile
 */
export type ProfileForUpdate = Partial<ProfileForCreate>;

/**
 * ------------------------------------------------------------
 * Custom type : the colorimetry data within the profile
 */
export type ProfileColorimtery = Required<Omit<Profile, "id" | "gender" | "image" | "birthYear" | "height" | "weight" | "userId" | "createdAt">>
/**
 * ------------------------------------------------------------
 * Custom type : the simple infos in the profile
 */
export type ProfileInformations = Required<Pick<Profile, "gender" | "birthYear" | "height" | "weight">>

