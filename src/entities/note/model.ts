export interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  isArchived: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface NoteCreateInput {
  title: string
  content: string
  tags?: string[]
  isArchived?: boolean
}

export interface NoteUpdateInput {
  title?: string
  content?: string
  tags?: string[]
  isArchived?: boolean
}
