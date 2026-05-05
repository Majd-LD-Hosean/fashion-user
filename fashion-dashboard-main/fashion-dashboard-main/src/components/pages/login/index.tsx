'use client'
import { TextField } from '@/components/forms'
import { Button } from '@/components/ui/shared'
import { useAppDispatch } from '@/hooks/ReduxHooks'
import { updateUser } from '@/lib/features/auth/authSlice'
import { useLoginMutation } from '@/services/authApi'
import { LoginFormValues } from '@/types'
import validation from '@/utilities/custom_validation'
import { Form, Formik, FormikHelpers, FormikProps } from 'formik'
import { jwtDecode } from 'jwt-decode'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import * as Yup from 'yup'
function Login() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [login, {}] = useLoginMutation()
  const onSubmitHandler = async (
    values: LoginFormValues,
    {}: FormikHelpers<LoginFormValues>,
  ) => {
    const response = await login({ ...values })
    if ('data' in response) {
      localStorage.setItem('TOKEN', response.data.Response)

      toast.success('تم تسجيل الدخول')
      router.replace('/')
    } else if ('status' in response.error) {
      switch (response.error.status) {
        case 404:
          toast.error('الحساب غير موجود')
          break
        default:
          toast.error('عذراً حدث خطأ ما')
      }
    }
  }
  const onValidationHandler = () => {
    return Yup.object().shape({
      key: validation.string({
        min: 2,
        requiredLabel: 'رمز الدخول',
      }),
    })
  }
  return (
    <Formik
      initialValues={{ key: '' }}
      onSubmit={onSubmitHandler}
      validationSchema={onValidationHandler}
    >
      {({ isValid, isSubmitting }: FormikProps<LoginFormValues>) => (
        <Form className="flex flex-col gap-4">
          <TextField
            required={true}
            label="رمز الدخول"
            name="key"
            type="text"
          />

          <Button theme="primary" type="submit" isLoading={isSubmitting}>
            تسجيل الدخول
          </Button>
        </Form>
      )}
    </Formik>
  )
}

export default Login
