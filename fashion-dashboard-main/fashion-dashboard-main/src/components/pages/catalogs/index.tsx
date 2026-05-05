'use client'
import apiRoutes from '@/api'
import { PageContainer } from '@/components/containers'
import { ImageView } from '@/components/ui/shared'
import { IconCell } from '@/components/ui/table-cell'
import {
  useDeleteCatalogMutation,
  useGetCatalogsQuery,
} from '@/services/categoriesApi'
import { CategoryData, ModalStates } from '@/types'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import { TableColumn } from 'react-data-table-component'
import { TbEdit, TbIndentDecrease, TbTrash } from 'react-icons/tb'

const AddEditCatalog = dynamic(
  () => import('@/components/modals/catalog/AddEditCatalog'),
  { ssr: false },
)
const DeleteModal = dynamic(() => import('@/components/modals/shared/DeleteModal'), {
  ssr: false,
})
const ReorderModal = dynamic(
  () => import('@/components/modals/shared/ReorderModal'),
  { ssr: false },
)

function Catalogs() {
  const { data, isFetching, isLoading, error, refetch } = useGetCatalogsQuery({
    IncludeProducts: false,
  })

  const [selectedRow, setSelectedRow] = useState<CategoryData | null>(null)
  const [modalState, setModalState] = useState<ModalStates>(null)
  const [deleteCatalog, deleteEvents] = useDeleteCatalogMutation()

  const cols: TableColumn<CategoryData>[] = [
    {
      id: 'imageUrl',
      name: 'صورة القسم',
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
      id: 'createdBy',
      name: 'عدد المنتجات التابعة له',
      cell: (row) => (
        <p title={(row.products?.length ?? 0).toString()}>
          {row.products?.length ?? 0}
        </p>
      ),
    },
    {
      name: 'التفاصيل',
      width: '140px',
      cell: (row) => (
        <div className="flex justify-center gap-4">
          <IconCell
            theme="primary"
            title="تعديل"
            onClick={() => {
              setSelectedRow(row)
              setModalState('edit')
            }}
            icon={TbEdit}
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
            theme="semiDark"
            title="التفاصيل"
            href={`/products/${row.id}`}
            icon={TbIndentDecrease}
          />
        </div>
      ),
    },
  ]
  return (
    <>
      <PageContainer
        addFunction={{
          children: 'إضافة قسم جديد',
          click: () => {
            setModalState((prev) => 'add')
          },
          loading: isLoading,
        }}
        reorderFunction={{
          click: () => {
            setModalState('reorder')
          },
        }}
        table={{
          columns: cols,
          data: data?.Response ?? [],
          isFetching: isFetching,
          loading: isLoading,
          error: error,
        }}
        breadcrumb={[{ title: 'الأقسام' }]}
      >
        {modalState === 'delete' && (
          <DeleteModal
            modalState={modalState}
            title={'هل أنت متأكد من الحذف؟'}
            id={selectedRow!.id}
            deleteEvents={deleteEvents}
            deleteFun={async (id) => {
              const res = await deleteCatalog(id)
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
        {(modalState === 'add' || modalState === 'edit') && (
          <AddEditCatalog
            modalState={modalState}
            refetch={refetch}
            setModalState={setModalState}
            data={modalState === 'edit' ? selectedRow : null}
          />
        )}
        {modalState === 'reorder' && (
          <ReorderModal
            modalState={modalState}
            keyName="ids"
            refetch={refetch}
            setModalState={setModalState}
            data={
              data?.Response.map((item) => {
                return { name: item.nameAr, id: item.id }
              }) ?? []
            }
            currentApiRoute={apiRoutes.catalogs.buttons.reorder}
          />
        )}
      </PageContainer>
    </>
  )
}

export default Catalogs
