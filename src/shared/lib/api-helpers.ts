import { NextRequest, NextResponse } from "next/server"
import { ZodError } from "zod"

export interface ApiError {
  error: string
  details?: unknown
}

export interface ApiSuccess<T = unknown> {
  data?: T
  ok?: boolean
}

export class AppError extends Error {
  constructor(message: string, public code: "NOT_FOUND" | "UNAUTHORIZED" | "VALIDATION_ERROR" | "INTERNAL_ERROR") {
    super(message)
    this.name = "AppError"
  }
}

export function createErrorResponse(message: string, status: number = 400, details?: unknown): NextResponse<ApiError> {
  return NextResponse.json(
    {
      error: message,
      ...(details ? { details } : {}),
    },
    { status }
  )
}

export function createSuccessResponse<T>(data?: T, status: number = 200): NextResponse<ApiSuccess<T>> {
  return NextResponse.json(
    {
      ...(data && { data }),
      ...(data === undefined && { ok: true }),
    },
    { status }
  )
}

export function handleValidationError(error: ZodError): NextResponse<ApiError> {
  return createErrorResponse("Validation failed", 400, error.flatten())
}

const ERROR_MAP = {
  NOT_FOUND: { message: "Not found", status: 404 },
  UNAUTHORIZED: { message: "Unauthorized", status: 401 },
  VALIDATION_ERROR: { message: "Validation failed", status: 400 },
  INTERNAL_ERROR: { message: "Internal server error", status: 500 },
} as const

export function handleServiceError(error: Error): NextResponse<ApiError> {
  if (error instanceof AppError) {
    const errorConfig = ERROR_MAP[error.code]
    return createErrorResponse(errorConfig.message, errorConfig.status)
  }

  return createErrorResponse("Internal server error", 500)
}

export function parseQueryParams(req: NextRequest) {
  const search = new URL(req.url).searchParams
  return {
    archived: search.get("archived") === "true" ? true : search.get("archived") === "false" ? false : undefined,
  }
}

export function requireAuth(user: unknown): { error: NextResponse<ApiError> } | { user: { id: string } } {
  if (
    !user ||
    typeof user !== "object" ||
    !("id" in user) ||
    typeof (user as Record<string, unknown>).id !== "string"
  ) {
    return { error: createErrorResponse("Unauthorized", 401) }
  }
  return { user: user as { id: string } }
}
