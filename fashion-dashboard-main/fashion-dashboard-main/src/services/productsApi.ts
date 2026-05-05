import { CategoryData, ProductFormValues, TResponse } from '@/types'
import { baseApi } from './baseApi'
import apiRoutes from '@/api'

const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      TResponse<CategoryData, true>,
      { CatalogId?: string }
    >({
      query: ({ CatalogId }) => {
        return {
          url: `${apiRoutes.products.index}`,
          params: { CatalogId },
        }
      },
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.CatalogId !== previousArg?.CatalogId
      },
    }),
    addProduct: builder.mutation<any, ProductFormValues>({
      query: ({
        imageFile,
        nameAr,
        nameEn,
        nameTr,
        catalogId,
        descriptionAr,
        descriptionEn,
        descriptionTr,
        price,
      }) => {
        const formData = new FormData()
        formData.append('price', price.toString())
        formData.append('catalogId', catalogId)
        formData.append('imageFile', imageFile)
        formData.append('nameAr', nameAr)
        formData.append('nameEn', nameEn)
        formData.append('nameTr', nameTr)
        formData.append('descriptionAr', descriptionAr)
        formData.append('descriptionEn', descriptionEn)
        formData.append('descriptionTr', descriptionTr)
        return {
          url: apiRoutes.products.buttons.add,
          method: 'POST',
          body: formData,
        }
      },
    }),
    editProduct: builder.mutation<any, ProductFormValues>({
      query: ({
        id,
        imageFile,
        nameAr,
        nameEn,
        nameTr,
        catalogId,
        descriptionAr,
        descriptionEn,
        descriptionTr,
        price,
      }) => {
        const formData = new FormData()
        formData.append('id', id!)
        formData.append('price', price.toString())
        formData.append('catalogId', catalogId)
        formData.append('imageFile', imageFile)
        formData.append('nameAr', nameAr)
        formData.append('nameEn', nameEn)
        formData.append('nameTr', nameTr)
        formData.append('descriptionAr', descriptionAr)
        formData.append('descriptionEn', descriptionEn)
        formData.append('descriptionTr', descriptionTr)
        return {
          url: apiRoutes.products.buttons.modify,
          method: 'PUT',
          body: formData,
        }
      },
    }),
    deleteProduct: builder.mutation<any, string>({
      query: (id) => ({
        url: apiRoutes.products.buttons.delete + `?Id=${id}`,
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useDeleteProductMutation,
  useEditProductMutation,
  useGetProductsQuery,
  useAddProductMutation,
} = productsApi
