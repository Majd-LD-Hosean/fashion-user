'use client'
import { Button, ModalLayout } from '@/components/ui/shared'
import { useRaisedShadow } from '@/hooks'
import { useRaisedBorder, useRaisedText } from '@/hooks/useRaisedShadow'
import axios from '@/lib/axios'
import { ModalStates, TResponse } from '@/types'
import { AsyncThunkAction } from '@reduxjs/toolkit'
import { AxiosResponse } from 'axios'
import { Reorder, useMotionValue } from 'framer-motion'
import React, { useState } from 'react'
import { Modal } from 'rsuite'
import { HiOutlineMenu } from 'react-icons/hi'

type ReorderModalProps = {
  modalState: ModalStates
  setModalState: (val: ModalStates) => void
  data: { id: string; name: string }[]
  currentApiRoute: string
  keyName: string
  refetch: () => void
}
function ReorderModal({
  modalState,
  setModalState,
  data,
  currentApiRoute,
  keyName,
  refetch,
}: ReorderModalProps) {
  const [items, setItems] = useState(data)
  const [loading, setLoading] = useState(false)

  const onSubmitHandler = async () => {
    const ids = items.map((item) => item.id)
    setLoading(true)
    const body: any = {}
    body[keyName] = ids
    const response: AxiosResponse<TResponse<{ ids: string[] }>> =
      await axios.patch(currentApiRoute, body)
    if (response.status === 200) {
      await refetch()
      setModalState(null)
    }
    setLoading(false)
  }
  return (
    <ModalLayout
      open={modalState === 'reorder'}
      handleClose={() => {
        setModalState(null)
      }}
    >
      <Modal.Body>
        <Reorder.Group
          className="flex w-full flex-col gap-1 p-4"
          axis="y"
          onReorder={setItems}
          values={items}
        >
          {items.map((item, index) => (
            <Item key={item.id} data={item} />
          ))}
        </Reorder.Group>
      </Modal.Body>
      <Modal.Footer className="flex w-full justify-center">
        <Button theme="primary" onClick={onSubmitHandler} isLoading={loading}>
          حفظ
        </Button>
      </Modal.Footer>
    </ModalLayout>
  )
}
function Item({ data }: { data: { id: string; name: string } }) {
  const y = useMotionValue(0)
  const boxShadow = useRaisedShadow(y)
  const border = useRaisedBorder(y)
  const color = useRaisedText(y)
  return (
    <Reorder.Item
      className="flex items-center gap-4 rounded-md border bg-white p-2"
      value={data}
      id={data.id}
      style={{ boxShadow, y, border, color }}
    >
      <HiOutlineMenu />
      <p>{data.name}</p>
    </Reorder.Item>
  )
}
export default ReorderModal
