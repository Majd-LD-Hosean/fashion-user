import {
  LoginFormValues, TResponse
} from '@/types'
import { baseApi } from './baseApi'
import apiRoutes from '@/api'

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<TResponse<string>, LoginFormValues>({
      query: ({ key }) => ({
        url: apiRoutes.auth.login,
        method: 'POST',
        params: { key },
        headers: { 'Content-Type': 'application/json' },
      }),
    }),
  }),
  overrideExisting: false,
})

export const { useLoginMutation } = authApi
