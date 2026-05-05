export type NewsData = {
  id: string
  imageUrl: string
  titleAr: string
  titleEn: string
  titleTr: string
  contentAr: string
  contentEn: string
  contentTr: string
  dateCreated: Date
}

export type NewsFormValues = {
  id?: string
  imageFile:
    | {
        name: string
        type: string
        size: number
      }
    | string
    | File
    | any
  titleAr: string
  titleEn: string
  titleTr: string
  contentAr: string
  contentEn: string
  contentTr: string
}
