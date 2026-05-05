import { UserRole } from './shared'

export type LoginFormValues = {
  key: string
}
export type AdminData = {
  id: string
  name: string
  isBlocked: boolean
  dateCreated: Date
  role: UserRole
  userName: string
}

export type AdminFormValues = {
  id?: string
  name: string
  userName: string
  role: UserRole
  password: string
}

export type ProfileData = {
  id: string
  name: string
  isBlocked: boolean
  dateCreated: Date
  role: UserRole
  userName: string
}

export type ProfileFormValues = {
  id?: string
  name: string
  userName: string
  oldPassword: string
  password: string
}
