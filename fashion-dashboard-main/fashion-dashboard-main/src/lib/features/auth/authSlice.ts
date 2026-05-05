import { PayloadAction, Slice, createSlice } from '@reduxjs/toolkit'

type TInitialState = {
  userId: string
  userRole: string
}

const sliceName: string = 'auth'

const AuthSlice: Slice<TInitialState> = createSlice({
  name: sliceName,
  initialState: {
    userId: '',
    userRole: '',
  },
  reducers: {
    updateUser: (state, action: PayloadAction<TInitialState>) => {
      state.userId = action.payload.userId
      state.userRole = action.payload.userRole
    },
  },
})

export const { updateUser } = AuthSlice.actions

export default AuthSlice.reducer
