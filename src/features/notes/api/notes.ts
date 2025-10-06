import { prisma } from "@/shared/lib/prisma"
import { CreateNoteInput, UpdateNoteInput } from "../lib/validation"
import { AppError } from "@/shared"

export interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  lastEdited: string
  isArchived: boolean
}

export interface NoteFilters {
  archived?: boolean
}

export class NotesApi {
  async getNotes(userId: string, filters: NoteFilters = {}): Promise<Note[]> {
    const where: { ownerId: string; isArchived?: boolean } = { ownerId: userId }

    if (filters.archived === true) {
      where.isArchived = true
    } else if (filters.archived === false) {
      where.isArchived = false
    }

    const notes = await prisma.note.findMany({
      where,
      orderBy: { lastEdited: "desc" },
    })

    return notes.map(this.mapNoteToResponse)
  }

  async getNoteById(id: string, userId: string): Promise<Note | null> {
    const note = await prisma.note.findFirst({
      where: { id, ownerId: userId },
    })

    return note ? this.mapNoteToResponse(note) : null
  }

  async createNote(data: CreateNoteInput, userId: string): Promise<{ id: string }> {
    const note = await prisma.note.create({
      data: {
        title: data.title,
        content: data.content,
        tags: data.tags.join(","),
        isArchived: data.isArchived ?? false,
        ownerId: userId,
      },
    })

    return { id: note.id }
  }

  async updateNote(id: string, data: Omit<UpdateNoteInput, "id">, userId: string): Promise<void> {
    const existing = await prisma.note.findFirst({
      where: { id, ownerId: userId },
    })

    if (!existing) {
      throw new AppError("Note not found", "NOT_FOUND")
    }

    const updateData: { title?: string; content?: string; tags?: string; isArchived?: boolean; lastEdited: Date } = {
      lastEdited: new Date(),
    }
    if (data.title !== undefined) {
      updateData.title = data.title
    }
    if (data.content !== undefined) {
      updateData.content = data.content
    }
    if (data.tags !== undefined) {
      updateData.tags = data.tags.join(",")
    }
    if (data.isArchived !== undefined) {
      updateData.isArchived = data.isArchived
    }

    await prisma.note.update({
      where: { id },
      data: updateData,
    })
  }

  async deleteNote(id: string, userId: string): Promise<void> {
    const existing = await prisma.note.findFirst({
      where: { id, ownerId: userId },
    })

    if (!existing) {
      throw new AppError("Note not found", "NOT_FOUND")
    }

    await prisma.note.delete({
      where: { id },
    })
  }

  private mapNoteToResponse(note: {
    id: string
    title: string
    content: string
    tags: string
    lastEdited: Date
    isArchived: boolean
  }): Note {
    return {
      id: note.id,
      title: note.title,
      content: note.content,
      tags: note.tags
        ? note.tags
            .split(",")
            .map((t: string) => t.trim())
            .filter(Boolean)
        : [],
      lastEdited: note.lastEdited.toISOString(),
      isArchived: note.isArchived,
    }
  }
}

export const notesApi = new NotesApi()
