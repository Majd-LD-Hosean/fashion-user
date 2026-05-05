const AddPrefix = (url: string) => '/News' + url

const news = {
  index: AddPrefix(`/GetAll`),
  buttons: {
    add: AddPrefix('/Add'),
    delete: AddPrefix('/Delete'),
    modify: AddPrefix('/Modify'),
  },
}

export default news
