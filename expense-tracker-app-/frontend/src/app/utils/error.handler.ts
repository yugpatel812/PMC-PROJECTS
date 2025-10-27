import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';

/**
 * Centralized function to handle HTTP errors consistently across the application.
 * This function displays a user-friendly alert and re-throws the error for local handling.
 * @param error The HttpErrorResponse object.
 * @returns An Observable that emits an error.
 */
export function handleHttpError(error: HttpErrorResponse) {
  let errorMessage: string;
  
  // PRIORITY 1: Connection Refused / Network Down (status 0)
  if (error.status === 0) {
      // This specifically targets the ERR_CONNECTION_REFUSED issue
      errorMessage = `Could not connect to the backend server . Please ensure the backend is running.`;
  } 
  // PRIORITY 2: Client-side/Network Error with response body (Less common low-level failure)
  else if (error.error instanceof ErrorEvent) {
    errorMessage = `A client-side error occurred: ${error.error.message}`;
  } 
  // PRIORITY 3: Server-side API error (4xx or 5xx)
  else {
    // Attempt to get the error message thrown by your backend's errorHandler middleware
    const backendMessage = error.error?.message || error.statusText;
    const status = error.status;

    errorMessage = `Error ${status}: ${backendMessage}`;
  }

  // Global Action: Alert the user about the failure
  alert(`Request Failed: ${errorMessage}`);

  // Re-throw the custom error object using the intended message
  return throwError(() => new Error(errorMessage));
}