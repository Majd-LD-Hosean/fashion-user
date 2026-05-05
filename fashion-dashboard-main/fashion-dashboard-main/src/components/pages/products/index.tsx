'use client'
import { PageContainer } from '@/components/containers'
import AddEditCatalog from '@/components/modals/catalog/AddEditCatalog'
import AddEditShowProduct from '@/components/modals/product/AddEditShowProduct'
import { DeleteModal } from '@/components/modals/shared'
import { ImageView } from '@/components/ui/shared'
import { IconCell } from '@/components/ui/table-cell'
import {
  useDeleteProductMutation,
  useGetProductsQuery,
} from '@/services/productsApi'
import { ProductData, ModalStates } from '@/types'
import { useState } from 'react'
import { TableColumn } from 'react-data-table-component'
import { TbEdit, TbEye, TbIndentDecrease, TbTrash } from 'react-icons/tb'

function Products({ catalogId }: { catalogId: string }) {
  const { data, isFetching, isLoading, error, refetch } = useGetProductsQuery({
    CatalogId: catalogId,
  })

  const [selectedRow, setSelectedRow] = useState<ProductData | null>(null)
  const [modalState, setModalState] = useState<ModalStates>(null)
  const [deleteProduct, deleteEvents] = useDeleteProductMutation()

  const cols: TableColumn<ProductData>[] = [
    {
      id: 'imageUrl',
      name: 'صورة المنتج',
      cell: (row) => <ImageView className={'w-20 py-1'} image={row.imageUrl} />,
    },
    {
      id: 'nameAr',
      name: 'الاسم بالعربي',
      cell: (row) => <p title={row.nameAr}>{row.nameAr}</p>,
    },
    {
      id: 'nameEn',
      name: 'الاسم بالانكليزي',
      cell: (row) => <p title={row.nameEn}>{row.nameEn}</p>,
    },
    {
      id: 'nameTr',
      name: 'الاسم بالتركي',
      cell: (row) => <p title={row.nameTr}>{row.nameTr}</p>,
    },

    {
      id: 'price',
      name: 'سعر المنتج',
      cell: (row) => <p title={row.price.toString()}>{row.price}</p>,
    },
    {
      name: 'التفاصيل',
      width: '140px',
      cell: (row) => (
        <div className="flex justify-center gap-4">
          <IconCell
            theme="primary"
            title="عرض"
            onClick={() => {
              setSelectedRow(() => row)
              setModalState('view')
            }}
            icon={TbEye}
          />
          <IconCell
            theme="danger"
            title="حذف"
            onClick={() => {
              setSelectedRow(row)
              setModalState('delete')
            }}
            icon={TbTrash}
          />
          <IconCell
            theme="primary"
            title="التفاصيل"
            onClick={() => {
              setSelectedRow(() => row)
              setModalState('edit')
            }}
            icon={TbEdit}
          />
        </div>
      ),
    },
  ]
  return (
    <>
      <PageContainer
        addFunction={{
          children: 'إضافة منتج جديد',
          click: () => {
            setModalState((prev) => 'add')
          },
          loading: isLoading,
        }}
        table={{
          columns: cols,
          data: data?.Response ?? [],
          isFetching: isFetching,
          loading: isLoading,
          error: error,
        }}
        breadcrumb={[{ title: 'المنتجات' }]}
      >
        {modalState === 'delete' && (
          <DeleteModal
            modalState={modalState}
            title={'هل أنت متأكد من الحذف؟'}
            id={selectedRow!.id}
            deleteEvents={deleteEvents}
            deleteFun={async (id) => {
              const res = await deleteProduct(id)
              if ('data' in res) {
                if (res.data.IsSuccess) {
                  await refetch()
                  setModalState(null)
                }
              }
            }}
            setModalState={setModalState}
          ></DeleteModal>
        )}
        {(modalState === 'add' ||
          modalState === 'edit' ||
          modalState === 'view') && (
          <AddEditShowProduct
            modalState={modalState}
            refetch={refetch}
            catalogId={catalogId}
            setModalState={setModalState}
            data={
              modalState === 'edit' || modalState === 'view'
                ? selectedRow
                : null
            }
          />
        )}
      </PageContainer>
    </>
  )
}

export default Products
