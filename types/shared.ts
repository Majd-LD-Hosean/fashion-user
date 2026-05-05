export type ThemeColors =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "dark"
  | "gradient"
  | "semiDark"
  | "transparent";

export type StyleTypes = "fill" | "outline";

export type ModalStates =
  | "delete"
  | "add"
  | "edit"
  | "view"
  | "reorder"
  | "toggle"
  | null;

export type TestProps = {
  id: number;
  name: string;
  price: number;
  date: Date;
  numberOfParts: number;
};

export type SelectedField = {
  id: string;
  name: string;
};

export type FileImage = {
  name: string;
  type: string;
  size: number;
};

export type NavigationProps = {
  id: number;
  titleLink?: string;
  title?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Icon?: any;
  link?: string;
  queryLink?: string;
  pageTabs?: string[];
  list?: NavigationProps[];
  roles?: string[];
};
export type languages = "ar" | "en" | "tr";
export enum UserRole {
  "SuperAdmin",
  "Teacher",
  "TeacherAssistant",
  "CodeGenerator",
}
