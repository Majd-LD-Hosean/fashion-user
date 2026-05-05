const AddPrefix = (url: string) => '/Users' + url

const auth = {
  login: AddPrefix(`/Login`),
  refreshToken: AddPrefix(`/RefreshToken`),
  blockDashboardUser: AddPrefix('/ChangeDashboardBlockState'),
  blockCodeGenerator: AddPrefix('/ChangeCodeGeneratorBlockState'),
  blockStudent: AddPrefix('/ChangeStudentBlockState'),
}

export default auth
