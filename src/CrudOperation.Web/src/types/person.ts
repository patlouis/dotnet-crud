// Matches PersonResponse in the API.
export type Person = {
  id: number
  firstName: string
  lastName: string
}

// Matches CreatePersonRequest and UpdatePersonRequest in the API.
export type PersonInput = {
  firstName: string
  lastName: string
}

// Must match [MaxLength(30)] in the API's request DTOs.
export const NAME_MAX_LENGTH = 30
