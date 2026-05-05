const AddPrefix = (url: string) => '/Catalogs' + url

const catalogs = {
  index: AddPrefix(`/GetAll`),
  buttons: {
    add: AddPrefix('/Add'),
    delete: AddPrefix('/Delete'),
    modify: AddPrefix('/Modify'),
    reorder: AddPrefix('/Reorder'),
  },
}

export default catalogs
