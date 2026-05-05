'use client'
import { Button, ModalLayout } from '@/components/ui/shared'
import { ModalStates } from '@/types'
import { Form, Formik, FormikHelpers, FormikProps } from 'formik'
import { Modal } from 'rsuite'

type BlockModalProps = {
  modalState: ModalStates
  setModalState: (val: ModalStates) => void
  title: string
  id: string
  requestFun: (id: string) => void
  isBlock: boolean
}
function BlockModal({
  modalState,
  setModalState,
  title,
  id,
  requestFun,
  isBlock,
}: BlockModalProps) {
  const onSubmitHandler = async (
    values: { id: string },
    {}: FormikHelpers<{ id: string }>,
  ) => {
    requestFun(values.id)
  }

  return (
    <ModalLayout
      open={modalState === 'toggle'}
      title={title}
      handleClose={() => {
        setModalState(null)
      }}
    >
      <Formik initialValues={{ id: id }} onSubmit={onSubmitHandler}>
        {({ isValid, isSubmitting }: FormikProps<{ id: string }>) => (
          <Form>
            <Modal.Body className="w-full text-center">
            </Modal.Body>
            <Modal.Footer className="flex w-full justify-center">
              <Button
                theme={isBlock ? 'success' : 'danger'}
                type="submit"
                isLoading={isSubmitting}
              >
                {isBlock ? 'إلغاء الحظر' : 'حظر'}
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Formik>
    </ModalLayout>
  )
}

export default BlockModal
