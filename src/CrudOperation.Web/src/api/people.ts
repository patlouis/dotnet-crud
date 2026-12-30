import type { Person, PersonInput } from '../types/person'

const baseUrl = '/api/people'

// ASP.NET Core sends errors as ProblemDetails JSON. Validation errors (400) also include "errors".
type ProblemDetails = {
  title?: string
  errors?: Record<string, string[]>
}

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const problem = (await response.json()) as ProblemDetails
    const validationMessages = Object.values(problem.errors ?? {}).flat()

    if (validationMessages.length > 0) {
      return validationMessages.join(' ')
    }

    if (problem.title) {
      return problem.title
    }
  } catch {
    // The body wasn't JSON, for example when the API isn't running.
  }

  return response.status >= 500
    ? 'The server could not be reached. Is the API running?'
    : `Request failed with status ${response.status}.`
}

async function request(url: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(url, init)

  if (!response.ok) {
    throw new ApiError(response.status, await readErrorMessage(response))
  }

  return response
}

function jsonBody(method: 'POST' | 'PUT', input: PersonInput): RequestInit {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  }
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

export async function getPeople(): Promise<Person[]> {
  const response = await request(baseUrl)

  return response.json()
}

export async function createPerson(input: PersonInput): Promise<Person> {
  const response = await request(baseUrl, jsonBody('POST', input))

  return response.json()
}

export async function updatePerson(id: number, input: PersonInput): Promise<void> {
  await request(`${baseUrl}/${id}`, jsonBody('PUT', input))
}

export async function deletePerson(id: number): Promise<void> {
  await request(`${baseUrl}/${id}`, { method: 'DELETE' })
}
