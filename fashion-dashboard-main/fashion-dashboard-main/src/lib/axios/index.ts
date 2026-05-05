import apiRoutes from '@/api'
import { TResponse } from '@/types'
import Axios, {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import { RedirectType, notFound, redirect } from 'next/navigation'
import { toast } from 'react-hot-toast'

const axios: AxiosInstance = Axios.create({
  baseURL: process.env.HOST_API,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

axios.interceptors.request.use(
  (request: InternalAxiosRequestConfig) => {
    const TOKEN: string | null = localStorage?.getItem('TOKEN') || null
    // const TOKEN = 'MTExNjYyMjM6NjAtZGF5ZnJlZXRyaWFs'
    request.headers['Authorization'] = `Bearer ${TOKEN}`
    return request
  },
  (error) => {
    Promise.reject(error)
  },
)

axios.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    if (error.message === 'Network Error') {
      toast.error('Check your internet connection')
    } else if (+error?.response?.status === 404) {
      //404
      toast.error("The requested data hasn't been found")
      // notFound();
    } else if (+error?.response?.status === 401) {
      //401
      // const currentApiRoute = apiRoutes.dashboardUser.refreshToken
      // const response: AxiosResponse<
      //   TResponse<{ token: string; refreshToken: string; awsToken: string }>
      // > = await axios.post(currentApiRoute)
      // if (response.status === 200) {
      //   localStorage.setItem('TOKEN', response.data.Response.token)
      //   localStorage.setItem(
      //     'REFRESH_TOKEN',
      //     response.data.Response.refreshToken,
      //   )
      // }
      // toast.error('You have no permission to access this data')

      // localStorage.setItem('token', '')
      // if (typeof window !== 'undefined') window.location.replace('/login') //redirect("/login");
    } else if (+error?.response?.status === 403) {
      //403
      toast.error('Accessing this data is forbidden')
      localStorage.setItem('token', '')
      if (typeof window !== 'undefined') window.location.replace('/home')
    } else if (+error?.response?.status === 500) {
      //500
      toast.error(error?.response?.data?.message)
    } else if (+error?.response?.status === 422) {
      //422
      toast.error(error?.response?.data?.message)
    } else toast.error('Unknown error occurred')
    return Promise.reject(error)
  },
)

export default axios
