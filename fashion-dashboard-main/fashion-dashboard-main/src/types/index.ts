export type TResponse<
  DataType,
  isArray extends boolean | undefined = undefined,
> = {
  IsSuccess: boolean
  Message: string
  Response: isArray extends boolean ? DataType[] : DataType
}
import {
  ThemeColors,
  StyleTypes,
  TableProps,
  TestProps,
  ModalStates,
  FileImage,
  NavigationProps,
  SelectedField,
} from './shared'
import {
  LoginFormValues,
  AdminData,
  AdminFormValues,
  ProfileData,
  ProfileFormValues,
} from './auth'
import { CategoryData, CategoryFormValues } from './category'
import { ProductData, ProductFormValues } from './product'
export type {
  ThemeColors,
  StyleTypes,
  LoginFormValues,
  TableProps,
  TestProps,
  ModalStates,
  FileImage,
  NavigationProps,
  SelectedField,
  AdminData,
  AdminFormValues,
  ProfileData,
  ProfileFormValues,
  CategoryData,
  CategoryFormValues,
  ProductData,
  ProductFormValues,
}
