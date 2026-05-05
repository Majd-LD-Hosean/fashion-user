import { CategoryData, CategoryFormValues, TResponse } from '@/types'
import { baseApi } from './baseApi'
import apiRoutes from '@/api'

const categoriesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCatalogs: builder.query<
      TResponse<CategoryData, true>,
      { IncludeProducts: boolean }
    >({
      query: ({ IncludeProducts }) => {
        return {
          url: `${apiRoutes.catalogs.index}`,
          params: { IncludeProducts },
        }
      },
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.IncludeProducts !== previousArg?.IncludeProducts
      },
    }),
    reorderCatalog: builder.mutation<any, { ids: string[] }>({
      query: ({ ids }) => ({
        url: apiRoutes.catalogs.buttons.reorder,
        method: 'PATCH',
        body: { ids },
        headers: { 'Content-Type': 'application/json' },
      }),
    }),
    addCatalog: builder.mutation<any, CategoryFormValues>({
      query: ({ imageFile, nameAr, nameEn, nameTr }) => {
        const formData = new FormData()
        // formData.append('id', id)
        formData.append('imageFile', imageFile)
        formData.append('nameAr', nameAr)
        formData.append('nameEn', nameEn)
        formData.append('nameTr', nameTr)
        return {
          url: apiRoutes.catalogs.buttons.add,
          method: 'POST',
          body: formData,
        }
      },
    }),
    editCatalog: builder.mutation<any, CategoryFormValues>({
      query: ({ id, imageFile, nameAr, nameEn, nameTr }) => {
        const formData = new FormData()
        formData.append('id', id!)
        formData.append('imageFile', imageFile)
        formData.append('nameAr', nameAr)
        formData.append('nameEn', nameEn)
        formData.append('nameTr', nameTr)
        return {
          url: apiRoutes.catalogs.buttons.modify,
          method: 'PUT',
          body: formData,
        }
      },
    }),
    deleteCatalog: builder.mutation<any, string>({
      query: (id) => ({
        url: apiRoutes.catalogs.buttons.delete + `?Id=${id}`,
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useDeleteCatalogMutation,
  useEditCatalogMutation,
  useAddCatalogMutation,
  useGetCatalogsQuery,
  useReorderCatalogMutation,
} = categoriesApi
