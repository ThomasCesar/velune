import axios from 'axios';
/**
 * ---------------------------------------------
 * export base urls used in the app to fetch 
 * static stuff ( /api to go to the reverse proxy )
*/
export const API_BASEURL = '/api'
export const API_BASEURL_UPLOADS = `${API_BASEURL}/uploads/`;
/**
 * --------------------------------------------------
 * A successful response from an API
 */
type APISuccess<T> = { success: true, data: T };
/**
 * --------------------------------------------------
 * An error response from an api
 */
type APIError = { success: false, error: string };
/**
 * ---------------------------------------------
 * the lib methods will return either
 */
type ApiResponse<T> = APISuccess<T> | APIError;
/**
 * ---------------------------------------------
 * Quckly build an APISuccess Response
 */
function newAPISuccess<T>(data: T): APISuccess<T> {
  return { success: true, data }
}
/**
 * ---------------------------------------------
 * Quckly build an APIError Response
 */
function newAPIError(error: unknown): APIError {
  const errorMessage = (
    axios.isAxiosError(error) ?
      (
        error.response ?
          (
            error.response?.data.error ?
              error.response.data.error :
              error.response.statusText
          )
          :
          'Unknown Axios error'
      ) :
      'Unknown error'
  );
  return { success: false, error: errorMessage }
}
/**
 * ---------------------------------------------
 * Build a formData from an object, every 
 * POST/PATCH/PUT Will use this to buid 
 * it's body
 */
function buildFormData(theObject: any): FormData {
  const formData = new FormData();
  if ('image' in theObject && theObject.image instanceof File) {
    formData.append('image', theObject['image']);
    delete theObject['image'];
  }
  formData.append('payload', JSON.stringify(theObject));
  return formData;
}
/**
 * ---------------------------------------------
 * Make a get request
 */
export async function apiGETRequest<T>(uri: string): Promise<ApiResponse<T>> {
  try {
    const response = await axios.get<T>(`${API_BASEURL}/${uri}`, { withCredentials: true });
    return newAPISuccess(response.data);
  } catch (error) {
    return newAPIError(error);
  }
}
/**
 * --------------------------------------------
 * make a post request
 */
export async function apiPOSTRequest<T>(uri: string, body: any): Promise<ApiResponse<T>> {
  try {
    const response = await axios.post<T>(`${API_BASEURL}/${uri}`, buildFormData(body), { withCredentials: true })
    return newAPISuccess(response.data);
  } catch (error) {
    return newAPIError(error);
  }
}
/**
 * --------------------------------------------
 * make a put request
 */
export async function apiPUTRequest<T>(uri: string, body: any): Promise<ApiResponse<T>> {
  try {
    const response = await axios.put<T>(`${API_BASEURL}/${uri}`, buildFormData(body), { withCredentials: true })
    return newAPISuccess(response.data);
  } catch (error) {
    return newAPIError(error);
  }
}
/**
 * ---------------------------------------------
 * make a patch request
 */
export async function apiPATCHRequest<T>(uri: string, body: any): Promise<ApiResponse<T>> {
  try {
    const response = await axios.patch<T>(`${API_BASEURL}/${uri}`, buildFormData(body), { withCredentials: true })
    return newAPISuccess(response.data);
  } catch (error) {
    return newAPIError(error);
  }
}
/**
 * ---------------------------------------------
 * Make a delete request
 */
export async function apiDELETERequest(uri: string): Promise<ApiResponse<boolean>> {
  try {
    await axios.delete(`${API_BASEURL}/${uri}`, { withCredentials: true })
    return newAPISuccess(true);
  } catch (error) {
    return newAPIError(error);
  }
}
/**
 * --------------------------------------------------
 * Make a test call to the api, no need to be logged in
 */
export const apiTest = async () => apiGETRequest<string>(`config`)