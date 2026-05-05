import { Button, ModalLayout } from '@/components/ui/shared'
import { ProductData, ProductFormValues, ModalStates } from '@/types'
import { Form, Formik, FormikHelpers, FormikProps } from 'formik'
import * as Yup from 'yup'
import { Modal } from 'rsuite'
import { ImageFieldPro, TextField } from '@/components/forms'
import {
  useAddProductMutation,
  useEditProductMutation,
} from '@/services/productsApi'
import toast from 'react-hot-toast'
import Image from 'next/image'
import { ProjectConfig } from '@/config'

type AddEditShowProductProps = {
  modalState: ModalStates
  setModalState: (val: ModalStates) => void
  title?: string
  data?: ProductData | null
  refetch: () => void
  catalogId: string
}

function AddEditShowProduct({
  modalState,
  setModalState,
  title,
  data = null,
  refetch,
  catalogId,
}: AddEditShowProductProps) {
  const [addProduct] = useAddProductMutation()
  const [editProduct] = useEditProductMutation()

  const validationSchema = Yup.object().shape({
    nameAr: Yup.string().required('اسم المنتج بالعربي مطلوب'),
    nameEn: Yup.string().required('اسم المنتج بالإنجليزي مطلوب'),
    nameTr: Yup.string().required('اسم المنتج بالتركي مطلوب'),
    price: Yup.number()
      .required('السعر مطلوب')
      .min(0, 'السعر لا يمكن أن يكون سالبًا'),
    descriptionAr: Yup.string().required('وصف المنتج بالعربي مطلوب'),
    descriptionEn: Yup.string().required('وصف المنتج بالإنجليزي مطلوب'),
    descriptionTr: Yup.string().required('وصف المنتج بالتركي مطلوب'),
    imageFile: Yup.string().required('صورة المنتج مطلوبة'),
  })

  const onSubmitHandler = async (
    values: ProductFormValues,
    { setSubmitting }: FormikHelpers<ProductFormValues>,
  ) => {
    try {
      const res =
        modalState === 'add'
          ? await addProduct(values).unwrap()
          : await editProduct({ ...values, id: data?.id ?? '' }).unwrap()

      toast.success(
        modalState === 'add' ? 'تمت إضافة المنتج' : 'تم حفظ التعديلات',
      )
      await refetch()
      setModalState(null)
    } catch (error) {
      toast.error('حدث خطأ أثناء العملية')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <ModalLayout
      open={
        modalState === 'add' || modalState === 'edit' || modalState === 'view'
      }
      title={title}
      handleClose={() => setModalState(null)}
    >
      <Formik
        initialValues={{
          nameAr: data?.nameAr ?? '',
          nameEn: data?.nameEn ?? '',
          nameTr: data?.nameTr ?? '',
          catalogId: catalogId,
          descriptionAr: data?.descriptionAr ?? '',
          descriptionEn: data?.descriptionEn ?? '',
          descriptionTr: data?.descriptionTr ?? '',
          price: data?.price ?? 0,
          imageFile: data?.imageUrl ?? '',
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmitHandler}
      >
        {({ isSubmitting }: FormikProps<ProductFormValues>) => (
          <Form>
            <Modal.Body className="grid w-full grid-cols-2 gap-4">
              <TextField
                required
                label="اسم المنتج بالعربي"
                name="nameAr"
                readOnly={modalState === 'view'}
                type="text"
              />
              <TextField
                required
                label="اسم المنتج بالإنجليزي"
                name="nameEn"
                readOnly={modalState === 'view'}
                type="text"
              />
              <TextField
                required
                label="اسم المنتج بالتركي"
                name="nameTr"
                readOnly={modalState === 'view'}
                type="text"
              />
              <TextField
                required
                label="سعر المنتج"
                name="price"
                readOnly={modalState === 'view'}
                type="number"
              />

              <div className="col-span-2">
                <TextField
                  required
                  as="textarea"
                  label="وصف المنتج بالعربي"
                  name="descriptionAr"
                  readOnly={modalState === 'view'}
                />
              </div>
              <div className="col-span-2">
                <TextField
                  required
                  as="textarea"
                  label="وصف المنتج بالإنجليزي"
                  name="descriptionEn"
                  readOnly={modalState === 'view'}
                />
              </div>
              <div className="col-span-2">
                <TextField
                  required
                  as="textarea"
                  label="وصف المنتج بالتركي"
                  name="descriptionTr"
                  readOnly={modalState === 'view'}
                />
              </div>

              {modalState === 'view' && data?.imageUrl ? (
                <Image
                  width={1000}
                  height={1000}
                  src={ProjectConfig.baseImageUrl + data.imageUrl}
                  alt={data.nameAr ?? ''}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <ImageFieldPro
                  name="imageFile"
                  required
                  defaultImage={data?.imageUrl}
                  label="صورة المنتج"
                />
              )}
            </Modal.Body>

            {modalState !== 'view' && (
              <Modal.Footer className="flex w-full justify-center">
                <Button theme="primary" type="submit" isLoading={isSubmitting}>
                  {modalState === 'add' ? 'إضافة' : 'تعديل'}
                </Button>
              </Modal.Footer>
            )}
          </Form>
        )}
      </Formik>
    </ModalLayout>
  )
}

export default AddEditShowProduct
