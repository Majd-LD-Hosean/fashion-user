const AddPrefix = (url: string) => '/Products' + url

const products = {
  index: AddPrefix(`/GetAll`),
  buttons: {
    add: AddPrefix('/Add'),
    delete: AddPrefix('/Delete'),
    modify: AddPrefix('/Modify'),
  },
}

export default products
