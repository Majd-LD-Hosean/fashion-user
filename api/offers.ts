const AddPrefix = (url: string) => '/Offers' + url

const offers = {
  index: AddPrefix(`/GetAll`),
  active: AddPrefix('/GetAllActive'),
  buttons: {
    add: AddPrefix('/Add'),
    delete: AddPrefix('/Delete'),
    modify: AddPrefix('/Modify'),
  },
}

export default offers
