export type ProductData = {
  id: string
  imageUrl: string
  nameAr: string
  nameEn: string
  nameTr: string
  descriptionAr: string
  descriptionEn: string
  descriptionTr: string
  price: number
}

export type ProductFormValues = {
  id?: string
  catalogId: string
  imageFile:
    | {
        name: string
        type: string
        size: number
      }
    | string
    | File
    | any
  nameAr: string
  nameEn: string
  nameTr: string
  descriptionAr: string
  descriptionEn: string
  descriptionTr: string
  price: number
}
