import { Button, ModalLayout } from '@/components/ui/shared'
import {
  CategoryData,
  CategoryFormValues,
  ModalStates
} from '@/types'
import { Form, Formik, FormikHelpers, FormikProps } from 'formik'
import * as Yup from 'yup'
import { Modal } from 'rsuite'
import {
  ImageFieldPro,
  TextField
} from '@/components/forms'
import {
  useAddCatalogMutation,
  useEditCatalogMutation,
} from '@/services/categoriesApi'
import toast from 'react-hot-toast'

type AddEditCatalogProps = {
  modalState: ModalStates
  setModalState: (val: ModalStates) => void
  title?: string
  data?: CategoryData | null
  refetch: () => void
}
function AddEditCatalog({
  modalState,
  setModalState,
  title,
  data = null,
  refetch,
}: AddEditCatalogProps) {
  const [addCatalog, {}] = useAddCatalogMutation()
  const [editCatalog, {}] = useEditCatalogMutation()
  const onSubmitHandler = async (
    values: CategoryFormValues,
    {}: FormikHelpers<CategoryFormValues>,
  ) => {
    const res =
      modalState === 'add'
        ? await addCatalog({ ...values })
        : await editCatalog({ ...values, id: data?.id ?? '' })
    if ('data' in res) {
      toast.success(
        modalState === 'add' ? 'تمت إضافة القسم' : 'تم حفظ التعديلات',
      )
      await refetch()
      setModalState(null)
    }
  }
 const validationSchema = Yup.object().shape({
   nameAr: Yup.string().required('اسم القسم بالعربي مطلوب'),
   nameEn: Yup.string().required('اسم القسم بالانكليزي مطلوب'),
   nameTr: Yup.string().required('اسم القسم بالتركي مطلوب'),
   imageFile: Yup.string().required('صورة القسم مطلوبة'),
 })

  return (
    <ModalLayout
      open={modalState === 'add' || modalState === 'edit'}
      title={title}
      handleClose={() => {
        setModalState(null)
      }}
    >
      <Formik
        initialValues={
          modalState === 'edit' && data
            ? {
                nameAr: data.nameAr,
                nameEn: data.nameEn,
                nameTr: data.nameTr,
                imageFile: data.imageUrl ?? '',
              }
            : {
                nameAr: '',
                nameEn: '',
                nameTr: '',
                imageFile: '',
              }
        }
        onSubmit={onSubmitHandler}
        validationSchema={validationSchema}
      >
        {({
          isValid,
          isSubmitting,
          values,
          setValues,
        }: FormikProps<CategoryFormValues>) => (
          <Form>
            <Modal.Body className="col-span-2 grid w-full gap-4">
              <TextField
                required={true}
                label="اسم القسم بالعربي"
                name="nameAr"
                type="text"
              />
              <TextField
                required={true}
                label="اسم القسم بالانكليزي"
                name="nameEn"
                type="text"
              />
              <TextField
                required={true}
                label="اسم القسم بالتركي"
                name="nameTr"
                type="text"
              />
              <ImageFieldPro
                name="imageFile"
                required={true}
                defaultImage={data?.imageUrl}
                label="صورة القسم"
              />
            </Modal.Body>
            <Modal.Footer className="flex w-full justify-center">
              <Button theme="primary" type="submit" isLoading={isSubmitting}>
                {modalState === 'add' ? 'إضافة' : 'تعديل'}
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Formik>
    </ModalLayout>
  )
}

export default AddEditCatalog
