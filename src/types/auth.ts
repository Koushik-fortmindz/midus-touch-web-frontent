export type UserType = 'admin' | 'customer'

export type AuthUser = {
  username: string
  usertype: UserType
  token: string
}
