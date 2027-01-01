import { Profile as PmProfile, ProfileGender as PmProfileGender, ProfileSeason as PmProfileSeason, ProfileSubSeason as PmProfileSubSeason, ProfileContrast as PmProfileContrast, ProfileLightness as PmProfileLightness, ProfileUndertone as PmProfileUndertone } from "../../generated/prisma/client";
// ######################################################################## FROM SCHEMA
/**
 * ------------------------------------------------------------
 * Default type from schema : Profile
 */
export type Profile = PmProfile;
/**
 * ------------------------------------------------------------
 * Default type from schema : seasons
 */
export type ProfileSeason = PmProfileSeason;
/**
 * --------------------------------------------------------------
 * Default type from schema : gender
 */
export type ProfileGender = PmProfileGender;
/**
 * ------------------------------------------------------------
 * Default type from schema : sub seasons
 */
export type ProfileSubSeason = PmProfileSubSeason;
/**
 * ------------------------------------------------------------
 * Default type from schema : skin contrast
 */
export type ProfileContrast = PmProfileContrast;
/**
 * ------------------------------------------------------------
 * Default type from schema : skin lightness
 */
export type ProfileLightness = PmProfileLightness;
/**
 * ------------------------------------------------------------
 * Default type from schema : skin undertone
 */
export type ProfileUndertone = PmProfileUndertone;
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

