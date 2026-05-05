import { ProductData } from './product'

export type CategoryData = {
  id: string
  nameAr: string
  nameEn: string
  nameTr: string
  imageUrl: string
  products?: ProductData[]
}

export type CategoryFormValues = {
  id?: string
  nameAr: string
  nameEn: string
  nameTr: string
  imageFile:
    | {
        name: string
        type: string
        size: number
      }
    | string
    | File
    | any
}
