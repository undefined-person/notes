import { NextRequest } from "next/server"
import { getUserFromRequest } from "@/features/auth"
import { CreateNoteSchema, UpdateNoteSchema, notesApi } from "@/features/notes"
import {
  createSuccessResponse,
  handleValidationError,
  handleServiceError,
  parseQueryParams,
  requireAuth,
} from "@/shared"

export async function GET(req: NextRequest) {
  try {
    const user = await getUserFromRequest()
    const authResult = requireAuth(user)

    if ("error" in authResult) {
      return authResult.error
    }

    const { archived } = parseQueryParams(req)
    const notes = await notesApi.getNotes(authResult.user.id, { archived })

    return createSuccessResponse({ notes })
  } catch (error) {
    return handleServiceError(error as Error)
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getUserFromRequest()
    const authResult = requireAuth(user)

    if ("error" in authResult) {
      return authResult.error
    }

    const parsed = CreateNoteSchema.safeParse(await req.json())
    if (!parsed.success) {
      return handleValidationError(parsed.error)
    }

    const result = await notesApi.createNote(parsed.data, authResult.user.id)
    return createSuccessResponse(result, 201)
  } catch (error) {
    return handleServiceError(error as Error)
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = await getUserFromRequest()
    const authResult = requireAuth(user)

    if ("error" in authResult) {
      return authResult.error
    }

    const parsed = UpdateNoteSchema.safeParse(await req.json())
    if (!parsed.success) {
      return handleValidationError(parsed.error)
    }

    const { id, ...updateData } = parsed.data
    await notesApi.updateNote(id, updateData, authResult.user.id)
    return createSuccessResponse()
  } catch (error) {
    return handleServiceError(error as Error)
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getUserFromRequest()
    const authResult = requireAuth(user)

    if ("error" in authResult) {
      return authResult.error
    }

    const parsed = UpdateNoteSchema.pick({ id: true }).safeParse(await req.json())
    if (!parsed.success) {
      return handleValidationError(parsed.error)
    }

    const { id } = parsed.data
    await notesApi.deleteNote(id, authResult.user.id)
    return createSuccessResponse()
  } catch (error) {
    return handleServiceError(error as Error)
  }
}
