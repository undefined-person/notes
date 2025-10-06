export interface User {
  id: string
  email: string
  name?: string
  image?: string
  createdAt: Date
  updatedAt: Date
}

export interface UserCreateInput {
  email: string
  name?: string
  image?: string
}

export interface UserUpdateInput {
  name?: string
  image?: string
}
