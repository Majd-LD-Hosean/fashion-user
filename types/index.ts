export type TResponse<
  DataType,
  isArray extends boolean | undefined = undefined,
> = {
  IsSuccess: boolean;
  Message: string;
  Response: isArray extends boolean ? DataType[] : DataType;
};
import {
  ThemeColors,
  StyleTypes,
  TestProps,
  ModalStates,
  FileImage,
  NavigationProps,
  SelectedField,
  languages,
} from "./shared";
import {
  LoginFormValues,
  AdminData,
  AdminFormValues,
  ProfileData,
  ProfileFormValues,
} from "./auth";
import { CategoryData, CategoryFormValues } from "./category";
import { ProductData, ProductFormValues } from "./product";
import { NewsData, NewsFormValues } from "./news";
import { OfferData } from "./offers";
export type {
  ThemeColors,
  StyleTypes,
  LoginFormValues,
  TestProps,
  languages,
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
  NewsData,
  NewsFormValues,
  OfferData,
};
