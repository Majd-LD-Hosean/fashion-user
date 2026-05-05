import { IDataTableProps, TableColumn } from 'react-data-table-component'
import { IconType } from 'react-icons'

export type ThemeColors =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'dark'
  | 'gradient'
  | 'semiDark'
  | 'transparent'

export type StyleTypes = 'fill' | 'outline'

export type ModalStates =
  | 'delete'
  | 'add'
  | 'edit'
  | 'view'
  | 'reorder'
  | 'toggle'
  | null

export type TableProps<T = any> = {
  setRefresh?: React.Dispatch<React.SetStateAction<boolean>>
  loading: boolean
  isFetching: boolean
  error: any
  data: T[]
  columns: TableColumn<T>[]
  setSortColumn?: React.Dispatch<React.SetStateAction<any>>
}

export type TestProps = {
  id: number
  name: string
  price: number
  date: Date
  numberOfParts: number
}

export type SelectedField = {
  id: string
  name: string
}

export type FileImage = {
  name: string
  type: string
  size: number
}

export type NavigationProps = {
  id: number
  titleLink?: string
  title?: string
  Icon?: any
  link?: string
  queryLink?: string
  pageTabs?: string[]
  list?: NavigationProps[]
  roles?: string[]
}

export enum UserRole {
  'SuperAdmin',
  'Teacher',
  'TeacherAssistant',
  'CodeGenerator',
}
