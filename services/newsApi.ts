import {
  CategoryData,
  CategoryFormValues,
  NewsData,
  NewsFormValues,
  TResponse,
} from '@/types'
import { baseApi } from './baseApi'
import apiRoutes from '@/api'

const newsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNews: builder.query<TResponse<NewsData, true>, void>({
      query: () => {
        return {
          url: `${apiRoutes.news.index}`,
        }
      },
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg !== previousArg
      },
    }),

    addNews: builder.mutation<any, NewsFormValues>({
      query: ({
        imageFile,
        titleAr,
        titleEn,
        titleTr,
        contentAr,
        contentEn,
        contentTr,
      }) => {
        const formData = new FormData()
        // formData.append('id', id)
        formData.append('imageFile', imageFile)
        formData.append('titleAr', titleAr)
        formData.append('titleEn', titleEn)
        formData.append('titleTr', titleTr)
        formData.append('contentAr', contentAr)
        formData.append('contentEn', contentEn)
        formData.append('contentTr', contentTr)
        return {
          url: apiRoutes.news.buttons.add,
          method: 'POST',
          body: formData,
        }
      },
    }),
    editNews: builder.mutation<any, NewsFormValues>({
      query: ({
        id,
        imageFile,
        titleAr,
        titleEn,
        titleTr,
        contentAr,
        contentEn,
        contentTr,
      }) => {
        const formData = new FormData()
        formData.append('id', id!)
        formData.append('imageFile', imageFile)
        formData.append('titleAr', titleAr)
        formData.append('titleEn', titleEn)
        formData.append('titleTr', titleTr)
        formData.append('contentAr', contentAr)
        formData.append('contentEn', contentEn)
        formData.append('contentTr', contentTr)
        return {
          url: apiRoutes.news.buttons.modify,
          method: 'PUT',
          body: formData,
        }
      },
    }),
    deleteNews: builder.mutation<any, string>({
      query: (id) => ({
        url: apiRoutes.news.buttons.delete + `?Id=${id}`,
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useAddNewsMutation,
  useDeleteNewsMutation,
  useEditNewsMutation,
  useGetNewsQuery,
} = newsApi
