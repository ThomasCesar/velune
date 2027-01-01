import { apiDELETERequest, apiGETRequest, apiPUTRequest } from "./api";
import type { Profile, ProfileForUpdate } from "@customTypes/profiles";
/**
 * --------------------------------------------------------------
 * Save the user profile or update it ( one single enpoint ), 
 * pass it chunks
 */
export const updateProfile = async (partialProfile: ProfileForUpdate) => await apiPUTRequest<Profile>(`profiles`, partialProfile)
/**
 * -------------------------------------------------------------
 * Fetch it ( only one per user )
 */
export const getProfile = async () => await apiGETRequest<Profile>(`profiles`)
/**
 * ---------------------------------------------------------------
 * Delete all my data
 */
export const deleteAccountData = async () => await apiDELETERequest(`profiles/all`)